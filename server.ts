import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import {
  analyzeSituation,
  isGeminiConfigured,
  SUPPORTED_LANGUAGES,
} from './server/analyzer.ts';
import type { SupportedLanguage } from './src/types.ts';

const PORT = 3000;
const app = express();

app.disable('x-powered-by');
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  next();
});

app.use(express.json({ limit: '16kb' }));

// Lightweight in-memory rate limiter (30 requests/minute per IP; stores no user text)
const rateBuckets = new Map<string, { start: number; count: number }>();

function rateLimit(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 30;

  const entry = rateBuckets.get(ip);
  if (!entry || now - entry.start > windowMs) {
    rateBuckets.set(ip, { start: now, count: 1 });
    next();
    return;
  }

  if (entry.count >= maxRequests) {
    res.status(429).json({
      error: 'Too many requests right now. Please wait a minute and try again.',
    });
    return;
  }

  entry.count += 1;
  next();
}

app.get('/api/health', (_req: Request, res: Response) => {
  const aiConfigured = isGeminiConfigured();
  res.json({
    status: 'ok',
    aiConfigured,
    provider: aiConfigured ? 'Gemini (gemini-4-hydrogen)' : 'Rule-Based Demo Mode',
  });
});

app.post('/api/analyze', rateLimit, async (req: Request, res: Response) => {
  const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  const requestedLang = req.body?.language;
  const language: SupportedLanguage = SUPPORTED_LANGUAGES.includes(requestedLang)
    ? requestedLang
    : 'en';
  const isDemo = Boolean(req.body?.isDemo);
  const forceDemoMode = Boolean(req.body?.forceDemoMode);

  if (!rawText) {
    res.status(400).json({
      error: 'Please speak or type what happened before checking.',
    });
    return;
  }

  if (rawText.length > 2000) {
    res.status(400).json({
      error: 'Please keep your description under 2,000 characters.',
    });
    return;
  }

  try {
    // Privacy: User descriptions are never logged or persisted.
    const result = await analyzeSituation(rawText, language, isDemo, forceDemoMode);
    res.json(result);
  } catch (err: unknown) {
    const errObj = err as { status?: number; message?: string };
    const message = errObj?.message || 'Analysis failed';
    const rawStatus = typeof errObj?.status === 'number' ? errObj.status : 500;

    let statusCode = 500;
    let userMessage =
      'Could not reach the AI service right now. Please try again or use the Rule-Based Demo Check.';

    if (rawStatus === 429 || message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
      statusCode = 429;
      userMessage =
        'The AI service quota is temporarily full. Please try again shortly or use the Rule-Based Demo Check.';
    } else if (
      rawStatus === 401 ||
      rawStatus === 403 ||
      rawStatus === 400 ||
      message.includes('401') ||
      message.includes('403') ||
      message.includes('UNAUTHENTICATED') ||
      message.includes('PERMISSION_DENIED') ||
      message.includes('API_KEY_INVALID')
    ) {
      statusCode = 502;
      userMessage =
        'The configured Gemini API key could not be verified (check Settings > Secrets). You can still run the Rule-Based Demo Check below.';
    } else if (rawStatus === 404 || message.includes('NOT_FOUND')) {
      statusCode = 502;
      userMessage =
        'The requested AI model was not found. You can still run the Rule-Based Demo Check below.';
    }

    console.error('Analyze error status:', rawStatus, message.slice(0, 160));

    res.status(statusCode).json({
      error: userMessage,
      canFallbackToDemo: true,
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(process.cwd(), 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    const aiConfigured = isGeminiConfigured();
    console.log(`Awaaz Kavach listening on http://0.0.0.0:${PORT}`);
    console.log(
      aiConfigured
        ? 'Analysis Mode: Gemini AI Active'
        : 'Analysis Mode: Rule-Based Demonstration Mode (no GEMINI_API_KEY configured)'
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
