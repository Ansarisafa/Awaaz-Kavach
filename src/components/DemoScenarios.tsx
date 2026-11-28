import { Play } from 'lucide-react';
import type { LocalizedContent } from '../i18n/translations.ts';
import type { DemoScenario } from '../types.ts';

interface DemoScenariosProps {
  content: LocalizedContent;
  onSelectDemo: (scenario: DemoScenario) => void;
  disabled?: boolean;
}

export function DemoScenarios({ content, onSelectDemo, disabled }: DemoScenariosProps) {
  return (
    <section
      id="demo-scenarios"
      aria-labelledby="demo-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 id="demo-heading" className="text-xl font-bold text-[#0f2942]">
        {content.demoHeading}
      </h2>
      <p className="mt-2 text-base text-slate-600">{content.demoIntro}</p>

      <div className="mt-4 space-y-3">
        {content.demos.map((scenario) => (
          <button
            key={scenario.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelectDemo(scenario)}
            className="group flex w-full min-h-[56px] items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-start transition-colors hover:border-[#0f766e] hover:bg-teal-50/40 disabled:opacity-60"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0f766e]">{content.demoItemTag}</p>
              <p className="mt-0.5 text-base font-bold text-[#0f2942]">{scenario.title}</p>
              <p className="mt-1 text-sm text-slate-600">{scenario.preview}</p>
            </div>
            <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0f766e] group-hover:border-[#0f766e] group-hover:bg-[#0f766e] group-hover:text-white">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
