import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ExternalLink,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Square,
  Volume2,
} from 'lucide-react';
import type { LocalizedContent } from '../i18n/translations.ts';
import type { AnalysisResult, SupportedLanguage } from '../types.ts';

interface ResultCardProps {
  result: AnalysisResult;
  content: LocalizedContent;
  language: SupportedLanguage;
  speechLang: string;
}

export function ResultCard({ result, content, language, speechLang }: ResultCardProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsNotice, setTtsNotice] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [result, language]);

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setTtsNotice(content.ttsUnsupported);
      return;
    }

    stopSpeaking();
    setTtsNotice(null);

    const localizedClassification = content.classificationLabels[result.classification];
    const parts = [
      `${localizedClassification}. ${content.riskLevelPrefix} ${result.riskLevel}.`,
      ...result.reasons,
      ...result.recommendedNextSteps,
    ];

    const utterance = new SpeechSynthesisUtterance(parts.join(' '));
    utterance.lang = speechLang;
    utterance.rate = 0.95;

    const voices = window.speechSynthesis.getVoices();
    const prefix = speechLang.split('-')[0].toLowerCase();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === speechLang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    } else if (language !== 'en') {
      setTtsNotice(content.ttsNoVoice);
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const verdictStyles =
    result.riskCode === 'HIGH'
      ? {
          container: 'bg-red-50 border-red-300 text-red-950',
          iconWrap: 'bg-red-100 text-red-800',
          Icon: ShieldAlert,
        }
      : result.riskCode === 'MEDIUM'
        ? {
            container: 'bg-amber-50 border-amber-300 text-amber-950',
            iconWrap: 'bg-amber-100 text-amber-800',
            Icon: AlertTriangle,
          }
        : {
            container: 'bg-emerald-50 border-emerald-300 text-emerald-950',
            iconWrap: 'bg-emerald-100 text-emerald-800',
            Icon: ShieldCheck,
          };

  const VerdictIcon = verdictStyles.Icon;

  return (
    <section
      aria-live="polite"
      aria-labelledby="result-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
    >
      {result.isDemo && (
        <div className="mb-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-900">
          {content.demoBanner}
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {result.analysisMode === 'ai' ? content.modeAiLabel : content.modeRuleLabel}
            <span aria-hidden="true"> · </span>
            <span>{result.providerUsed}</span>
          </p>
          <h2 id="result-heading" className="mt-1 text-2xl font-bold text-[#0f2942]">
            {content.resultHeading}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSpeak}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-base font-semibold text-[#0f2942] transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <Volume2 className="h-5 w-5 text-[#0f766e]" aria-hidden="true" />
            <span>{content.listenBtn}</span>
          </button>

          {isSpeaking && (
            <button
              type="button"
              onClick={stopSpeaking}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2 text-base font-semibold text-red-900 transition-colors hover:bg-red-100 whitespace-nowrap shrink-0"
            >
              <Square className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{content.stopListenBtn}</span>
            </button>
          )}
        </div>
      </div>

      {ttsNotice && (
        <p role="status" className="mt-3 text-sm font-medium text-slate-600">
          {ttsNotice}
        </p>
      )}

      {/* Verdict Summary */}
      <div className={`mt-5 rounded-2xl border p-5 ${verdictStyles.container}`}>
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${verdictStyles.iconWrap}`}
          >
            <VerdictIcon className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xl font-extrabold tracking-tight sm:text-2xl">
              {content.classificationLabels[result.classification]}
            </p>
            <p className="mt-1 text-base font-semibold">
              {content.riskLevelPrefix} {result.riskLevel}
            </p>
          </div>
        </div>
      </div>

      {/* Warning Signs Detected */}
      <div className="mt-6">
        <h3 className="text-lg font-bold text-[#0f2942]">{content.warningsHeading}</h3>
        {result.warningSignsDetected.length > 0 ? (
          <ul className="mt-3 space-y-2.5">
            {result.warningSignsDetected.map((sign, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-base font-medium text-slate-800"
              >
                <AlertTriangle
                  className="mt-1 h-5 w-5 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-base text-slate-600">{content.noWarningsText}</p>
        )}
      </div>

      {/* Reasons */}
      <div className="mt-6 border-t border-slate-100 pt-5">
        <h3 className="text-lg font-bold text-[#0f2942]">{content.reasonsHeading}</h3>
        <ul className="mt-3 list-disc space-y-2 ps-6 text-base text-slate-800">
          {result.reasons.map((reason, index) => (
            <li key={index}>{reason}</li>
          ))}
        </ul>
      </div>

      {/* Recommended Next Steps */}
      <div className="mt-6 border-t border-slate-100 pt-5">
        <h3 className="text-lg font-bold text-[#0f2942]">{content.stepsHeading}</h3>
        <ol className="mt-3 list-decimal space-y-2.5 ps-6 text-base font-medium text-slate-900">
          {result.recommendedNextSteps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>

      {/* Indian Cybercrime Helpline Box */}
      <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-4 text-slate-900">
        <p className="font-bold text-[#0f2942]">{content.helplineTitle}</p>
        <p className="mt-1 text-base leading-relaxed">
          {content.helplineBodyPrefix}{' '}
          <a
            href="tel:1930"
            className="inline-flex items-center gap-1 font-bold text-[#0f766e] underline underline-offset-4 hover:text-[#0d5e58]"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>1930</span>
          </a>{' '}
          {content.helplineBodyMiddle}{' '}
          <a
            href="https://www.cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-[#0f766e] underline underline-offset-4 hover:text-[#0d5e58]"
          >
            <span>https://www.cybercrime.gov.in/</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </p>
      </div>

      {/* Non-guarantee disclaimer */}
      <p className="mt-5 border-t border-slate-200 pt-4 text-sm text-slate-600">
        {content.disclaimer}
      </p>
    </section>
  );
}
