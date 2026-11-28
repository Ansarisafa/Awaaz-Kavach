import { useEffect, useState } from 'react';
import { Copy, MessageCircle, Share2, Users } from 'lucide-react';
import type { LocalizedContent } from '../i18n/translations.ts';
import type { AnalysisResult } from '../types.ts';

interface FamilySupportCardProps {
  content: LocalizedContent;
  situationText: string;
  result: AnalysisResult | null;
}

function buildDraftMessage(
  trustedName: string,
  situationText: string,
  result: AnalysisResult | null
): string {
  const namePart = trustedName.trim();
  const greeting = namePart ? `Hi ${namePart}, ` : 'Hi, ';
  const trimmedSituation = situationText.trim();
  const shortSituation =
    trimmedSituation.length > 220 ? `${trimmedSituation.slice(0, 220)}...` : trimmedSituation;

  const statusLine = result
    ? `Awaaz Kavach flagged this as: ${result.classification} (${result.riskLevel}). `
    : '';

  if (!shortSituation) {
    return `${greeting}I received a suspicious call or message and want your advice before taking any action.`;
  }

  return `${greeting}I received a suspicious call or message and want to check it with you before doing anything. ${statusLine}What happened: "${shortSituation}"`;
}

function formatWhatsAppPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function FamilySupportCard({
  content,
  situationText,
  result,
}: FamilySupportCardProps) {
  const [trustedName, setTrustedName] = useState('');
  const [trustedPhone, setTrustedPhone] = useState('');
  const [message, setMessage] = useState(() =>
    buildDraftMessage('', situationText, result)
  );
  const [hasCustomEdit, setHasCustomEdit] = useState(false);
  const [shareStatus, setShareStatus] = useState('');

  useEffect(() => {
    if (!hasCustomEdit) {
      setMessage(buildDraftMessage(trustedName, situationText, result));
    }
  }, [trustedName, situationText, result, hasCustomEdit]);

  const phoneDigits = formatWhatsAppPhone(trustedPhone);
  const encodedText = encodeURIComponent(message.trim());
  const whatsappHref = phoneDigits
    ? `https://wa.me/${phoneDigits}?text=${encodedText}`
    : `https://wa.me/?text=${encodedText}`;

  const handleNativeShare = async () => {
    const trimmed = message.trim();
    if (!trimmed) return;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: content.familyHeading,
          text: trimmed,
        });
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setShareStatus(content.nativeShareUnsupported);
        }
      }
    } else {
      setShareStatus(content.nativeShareUnsupported);
    }
  };

  const handleCopy = async () => {
    const trimmed = message.trim();
    if (!trimmed) return;

    try {
      await navigator.clipboard.writeText(trimmed);
      setShareStatus(content.copiedStatus);
    } catch {
      setShareStatus(content.nativeShareUnsupported);
    }
  };

  return (
    <section
      id="family-help"
      aria-labelledby="family-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <Users className="h-6 w-6 shrink-0 text-[#0f766e]" aria-hidden="true" />
        <h2 id="family-heading" className="text-xl font-bold text-[#0f2942]">
          {content.familyHeading}
        </h2>
      </div>

      <p className="mt-2 text-base text-slate-600">{content.familyIntro}</p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="trusted-name"
            className="block text-sm font-semibold text-[#0f2942]"
          >
            {content.trustedNameLabel}
          </label>
          <input
            id="trusted-name"
            type="text"
            autoComplete="off"
            value={trustedName}
            onChange={(e) => setTrustedName(e.target.value)}
            placeholder={content.trustedNamePlaceholder}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-base text-slate-900 placeholder:text-slate-400"
          />
        </div>

        <div>
          <label
            htmlFor="trusted-phone"
            className="block text-sm font-semibold text-[#0f2942]"
          >
            {content.trustedPhoneLabel}
          </label>
          <input
            id="trusted-phone"
            type="tel"
            autoComplete="off"
            value={trustedPhone}
            onChange={(e) => setTrustedPhone(e.target.value)}
            placeholder={content.trustedPhonePlaceholder}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-base text-slate-900 placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="family-message"
          className="block text-sm font-semibold text-[#0f2942]"
        >
          {content.familyMessageLabel}
        </label>
        <textarea
          id="family-message"
          rows={3}
          autoComplete="off"
          value={message}
          onChange={(e) => {
            setHasCustomEdit(true);
            setMessage(e.target.value);
          }}
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-base text-slate-900"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setShareStatus(content.whatsappOpenedStatus)}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-base font-bold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>{content.whatsappBtn}</span>
        </a>

        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-base font-semibold text-[#0f2942] transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
        >
          <Share2 className="h-5 w-5" aria-hidden="true" />
          <span>{content.nativeShareBtn}</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-base font-semibold text-[#0f2942] transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
        >
          <Copy className="h-5 w-5" aria-hidden="true" />
          <span>{content.copyBtn}</span>
        </button>
      </div>

      {shareStatus && (
        <p role="status" aria-live="polite" className="mt-3 text-sm font-semibold text-[#0f766e]">
          {shareStatus}
        </p>
      )}
    </section>
  );
}
