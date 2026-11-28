import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  Mic,
  MicOff,
  SearchCheck,
  Shield,
  Trash2,
} from 'lucide-react';
import { DemoScenarios } from './components/DemoScenarios.tsx';
import { FamilySupportCard } from './components/FamilySupportCard.tsx';
import { PrivacySection } from './components/PrivacySection.tsx';
import { ResultCard } from './components/ResultCard.tsx';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from './i18n/translations.ts';
import type {
  AnalysisResult,
  DemoScenario,
  HealthStatus,
  SupportedLanguage,
} from './types.ts';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function hasSensitiveDigits(value: string): boolean {
  return (
    /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/.test(value) ||
    /\b(my\s*)?(otp|pin|cvv)\s*(is|=|:)?\s*\d{4,6}\b/i.test(value)
  );
}

export default function App() {
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [situationText, setSituationText] = useState('');
  const [isDemoInput, setIsDemoInput] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [micStatus, setMicStatus] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [canFallbackToDemo, setCanFallbackToDemo] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [health, setHealth] = useState<HealthStatus | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const resultAnchorRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const content = TRANSLATIONS[language];
  const langMeta =
    LANGUAGE_OPTIONS.find((item) => item.code === language) ?? LANGUAGE_OPTIONS[0];
  const speechSupported = Boolean(getSpeechRecognitionConstructor());

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = langMeta.dir;
  }, [language, langMeta.dir]);

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: HealthStatus | null) => {
        if (active && data) {
          setHealth(data);
        }
      })
      .catch(() => {
        // Ignore transient startup checks
      });
    return () => {
      active = false;
    };
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already stopped
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, [stopListening]);

  const startListening = () => {
    const SpeechRec = getSpeechRecognitionConstructor();
    if (!SpeechRec) {
      setMicStatus(content.micUnsupported);
      return;
    }

    setErrorMsg(null);
    setCanFallbackToDemo(false);

    try {
      const recognition = new SpeechRec();
      recognition.lang = langMeta.speechLang;
      recognition.interimResults = true;
      recognition.continuous = true;

      let committed = situationText.trim();
      if (committed) committed += ' ';

      recognition.onstart = () => {
        setIsListening(true);
        setMicStatus(content.micReadyNote);
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let finalChunk = '';
        let interimChunk = '';

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalChunk += `${transcript} `;
          } else {
            interimChunk += transcript;
          }
        }

        if (finalChunk) {
          committed += finalChunk;
          setIsDemoInput(false);
        }
        setSituationText((committed + interimChunk).trim());
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicStatus(content.micPermissionDenied);
        } else if (event.error === 'language-not-supported') {
          setMicStatus(content.micLangUnsupported);
        } else if (event.error !== 'aborted') {
          setMicStatus(content.micGenericError);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setMicStatus(content.micUnsupported);
      setIsListening(false);
    }
  };

  const toggleMicrophone = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const runAnalysis = async (
    textToAnalyze: string,
    options: { isDemo?: boolean; forceDemoMode?: boolean; targetLang?: SupportedLanguage } = {}
  ) => {
    const trimmed = textToAnalyze.trim();
    const targetLang = options.targetLang ?? language;
    const targetContent = TRANSLATIONS[targetLang];

    setErrorMsg(null);
    setCanFallbackToDemo(false);

    if (!trimmed) {
      setErrorMsg(targetContent.emptyInputError);
      textareaRef.current?.focus();
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          language: targetLang,
          isDemo: Boolean(options.isDemo),
          forceDemoMode: Boolean(options.forceDemoMode),
        }),
      });

      const payload = (await response.json()) as AnalysisResult & {
        error?: string;
        canFallbackToDemo?: boolean;
      };

      if (!response.ok) {
        setCanFallbackToDemo(Boolean(payload.canFallbackToDemo));
        throw new Error(payload.error || 'Could not complete analysis.');
      }

      setResult(payload);
      window.requestAnimationFrame(() => {
        resultAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectDemo = (scenario: DemoScenario) => {
    stopListening();
    setSituationText(scenario.text);
    setIsDemoInput(true);
    setMicStatus('');
    void runAnalysis(scenario.text, { isDemo: true });
  };

  const handleLanguageChange = (nextLang: SupportedLanguage) => {
    stopListening();
    setLanguage(nextLang);
    setMicStatus('');
    if (result && situationText.trim()) {
      void runAnalysis(situationText, { isDemo: isDemoInput, targetLang: nextLang });
    }
  };

  const handleClear = () => {
    stopListening();
    setSituationText('');
    setIsDemoInput(false);
    setMicStatus('');
    setErrorMsg(null);
    setCanFallbackToDemo(false);
    setResult(null);
    textareaRef.current?.focus();
  };

  const showSensitiveAlert = hasSensitiveDigits(situationText);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col">
      <a
        href="#check-now"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-lg focus:bg-[#0f2942] focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        Skip to scam check
      </a>

      {/* Visible Emergency Safety Reminder */}
      <div
        role="region"
        aria-label="Emergency safety reminder"
        className="bg-[#991b1b] px-4 py-2.5 text-center text-sm font-bold text-white sm:text-base"
      >
        <span className="inline-flex items-center justify-center gap-2">
          <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{content.safetyBanner}</span>
        </span>
      </div>

      {/* Top Navigation Bar (Clean 3-Zone Contract) */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#check-now"
            className="text-xl font-extrabold tracking-tight text-[#0f2942] whitespace-nowrap shrink-0"
          >
            {content.brandTitle}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Section navigation"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            <a
              href="#check-now"
              className="hover:text-[#0f2942] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {content.navCheck}
            </a>
            <a
              href="#demo-scenarios"
              className="hover:text-[#0f2942] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {content.navDemos}
            </a>
            <a
              href="#family-help"
              className="hover:text-[#0f2942] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {content.navFamily}
            </a>
            <a
              href="#privacy-safety"
              className="hover:text-[#0f2942] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {content.navSafety}
            </a>
          </nav>

          {/* Zone 3: Language selector */}
          <div className="shrink-0">
            <label htmlFor="language-select" className="sr-only">
              Select language
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value as SupportedLanguage)}
              className="min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-[#0f2942] cursor-pointer whitespace-nowrap"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeLabel} ({opt.englishLabel})
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 lg:py-9">
        {/* Home Screen Hero Intro */}
        <div className="mb-7 max-w-2xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0f2942] sm:text-4xl [text-wrap:balance]">
            {content.brandTitle}
          </h1>
          <p className="mt-2 text-lg font-medium text-slate-700 sm:text-xl">
            {content.tagline}
          </p>
          {health && (
            <p className="mt-2 text-sm text-slate-500">
              <span>{health.aiConfigured ? content.modeAiLabel : content.modeRuleLabel}</span>
              <span aria-hidden="true"> · </span>
              <span>{health.provider}</span>
            </p>
          )}
        </div>

        {/* Responsive 2-column Desktop / 1-column Mobile Grid */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Primary Voice & Analysis Column */}
          <div className="space-y-7 lg:col-span-7">
            <section
              id="check-now"
              aria-labelledby="input-heading"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
            >
              <h2 id="input-heading" className="text-2xl font-bold text-[#0f2942]">
                {content.inputHeading}
              </h2>
              <p className="mt-2 text-base text-slate-600">{content.liveCallNote}</p>

              {/* Large Microphone CTA */}
              <div className="my-6 flex flex-col items-center">
                <button
                  type="button"
                  onClick={toggleMicrophone}
                  disabled={!speechSupported}
                  aria-pressed={isListening}
                  aria-label={isListening ? content.micListening : content.micIdle}
                  className={`flex min-h-[96px] w-full max-w-md items-center justify-center gap-4 rounded-2xl border-2 px-6 py-4 text-xl font-extrabold text-white transition-transform active:scale-[0.99] disabled:cursor-not-allowed disabled:border-slate-400 disabled:bg-slate-500 ${
                    isListening
                      ? 'border-red-900 bg-[#b91c1c] shadow-lg shadow-red-900/20'
                      : 'border-[#0f2942] bg-[#0f766e] shadow-md shadow-teal-900/15 hover:bg-[#0d5e58]'
                  }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20">
                    {isListening ? (
                      <MicOff className="h-7 w-7" aria-hidden="true" />
                    ) : (
                      <Mic className="h-7 w-7" aria-hidden="true" />
                    )}
                  </span>
                  <span>{isListening ? content.micListening : content.micIdle}</span>
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 min-h-[24px] text-center text-sm font-semibold text-slate-700"
                >
                  {!speechSupported ? content.micUnsupported : micStatus}
                </p>
              </div>

              {showSensitiveAlert && (
                <div
                  role="alert"
                  className="mb-4 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm font-semibold text-amber-950"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>{content.sensitiveWarning}</span>
                </div>
              )}

              {/* Editable Review Textarea */}
              <div>
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="situation-input"
                    className="text-base font-bold text-[#0f2942]"
                  >
                    {content.textareaLabel}
                  </label>
                  {situationText && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>{content.clearBtn}</span>
                    </button>
                  )}
                </div>

                <textarea
                  ref={textareaRef}
                  id="situation-input"
                  rows={4}
                  maxLength={2000}
                  autoComplete="off"
                  value={situationText}
                  onChange={(e) => {
                    setIsDemoInput(false);
                    setSituationText(e.target.value);
                  }}
                  placeholder={content.placeholder}
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-base text-slate-900 placeholder:text-slate-400"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-red-300 bg-red-50 p-4 text-base font-semibold text-red-900"
                >
                  <p>{errorMsg}</p>
                  {canFallbackToDemo && (
                    <button
                      type="button"
                      onClick={() =>
                        void runAnalysis(situationText, {
                          isDemo: isDemoInput,
                          forceDemoMode: true,
                        })
                      }
                      className="mt-3 inline-flex min-h-[44px] items-center rounded-xl border border-red-400 bg-white px-4 py-2 text-sm font-bold text-red-900 hover:bg-red-100"
                    >
                      {content.tryRuleDemoBtn}
                    </button>
                  )}
                </div>
              )}

              <div className="mt-5">
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => void runAnalysis(situationText, { isDemo: isDemoInput })}
                  className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0f2942] px-6 py-3.5 text-lg font-bold text-white transition-colors hover:bg-[#091b2d] disabled:cursor-wait disabled:opacity-70"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      <span>{content.analyzingBtn}</span>
                    </>
                  ) : (
                    <>
                      <SearchCheck className="h-5 w-5" aria-hidden="true" />
                      <span>{content.analyzeBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </section>

            {/* Loading State */}
            {isLoading && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <Loader2 className="h-6 w-6 animate-spin text-[#0f766e]" aria-hidden="true" />
                <p className="text-base font-bold text-[#0f2942]">{content.loadingText}</p>
              </div>
            )}

            {/* Result Panel */}
            <div ref={resultAnchorRef}>
              {result && !isLoading && (
                <ResultCard
                  result={result}
                  content={content}
                  language={language}
                  speechLang={langMeta.speechLang}
                />
              )}
            </div>
          </div>

          {/* Right Column: Demos, Trusted Family Support, and Privacy */}
          <div className="space-y-7 lg:col-span-5">
            <DemoScenarios
              content={content}
              disabled={isLoading}
              onSelectDemo={handleSelectDemo}
            />

            <FamilySupportCard
              content={content}
              situationText={situationText}
              result={result}
            />

            <PrivacySection content={content} />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm font-medium text-slate-600">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">{content.footerNote}</div>
      </footer>
    </div>
  );
}
