import { Language } from '../types/simulator';
import { COMPETENCY_KEYS, TRANSLATIONS } from '../data/translations';

interface MethodologyViewProps {
  lang: Language;
}

export function MethodologyView({ lang }: MethodologyViewProps) {
  const t = TRANSLATIONS[lang];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-[#0F2740] dark:text-white">{t.methodology.title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-[#4A5C6F] dark:text-slate-300">{t.methodology.subtitle}</p>
      </section>

      <section className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-[#0F2740] dark:text-white">{t.methodology.frameworkTitle}</h2>
        <div className="mt-5 divide-y divide-[#E5ECF2] dark:divide-slate-800">
          {t.methodology.frameworkSteps.map((item) => (
            <div key={item.step} className="grid gap-3 py-4 first:pt-0 last:pb-0 md:grid-cols-[90px_240px_1fr]">
              <div className="font-mono text-sm font-semibold text-[#164E7A] tabular-nums dark:text-amber-400">
                {item.step}.
              </div>
              <div className="text-sm font-bold text-[#0F2740] dark:text-white">{item.title}</div>
              <p className="text-sm leading-relaxed text-[#4A5C6F] dark:text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-[#0F2740] dark:text-white">{t.sidebar.evaluateTitle}</h2>
          <div className="mt-4 space-y-3.5">
            {COMPETENCY_KEYS.map((key) => (
              <div key={key} className="border-b border-[#EAEFF5] pb-3 last:border-b-0 last:pb-0 dark:border-slate-800">
                <div className="text-sm font-bold text-[#0F2740] dark:text-white">
                  {t.competencies[key].label}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#516275] dark:text-slate-300">
                  {t.competencies[key].desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-[#0F2740] dark:text-white">{t.methodology.ethicsTitle}</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#324559] dark:text-slate-200">
            {t.methodology.ethicsPoints.map((pt, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[#164E7A] pt-1 tabular-nums dark:text-amber-400">
                  0{idx + 1}.
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
