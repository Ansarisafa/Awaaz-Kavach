import { Lock } from 'lucide-react';
import type { LocalizedContent } from '../i18n/translations.ts';

interface PrivacySectionProps {
  content: LocalizedContent;
}

export function PrivacySection({ content }: PrivacySectionProps) {
  return (
    <section
      id="privacy-safety"
      aria-labelledby="privacy-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <Lock className="h-6 w-6 shrink-0 text-[#0f766e]" aria-hidden="true" />
        <h2 id="privacy-heading" className="text-xl font-bold text-[#0f2942]">
          {content.privacyHeading}
        </h2>
      </div>

      <ul className="mt-4 space-y-3 text-base text-slate-700">
        {content.privacyPoints.map((point, index) => (
          <li key={index} className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
            <strong className="font-bold text-[#0f2942]">{point.title}: </strong>
            <span>{point.body}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
