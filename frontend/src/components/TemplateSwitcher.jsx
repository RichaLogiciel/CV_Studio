import { RESUME_TEMPLATES, normalizeTemplateId } from '../constants/resumeTemplates';

export function TemplateSwitcher({ value, onChange, disabled }) {
  const current = normalizeTemplateId(value);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white/90 to-indigo-50/20 p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-800/60">Resume template</p>
      <p className="mt-1 text-sm text-slate-600">Switch layout — your content stays the same.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {RESUME_TEMPLATES.map((t) => {
          const active = current === t.id;
          return (
            <button
              key={t.id}
              type="button"
              disabled={disabled}
              onClick={() => onChange(t.id)}
              className={`rounded-xl border p-3 text-left transition ${
                active
                  ? 'border-indigo-300/80 bg-indigo-50/90 ring-2 ring-indigo-200/50'
                  : 'border-slate-200/90 bg-white/90 hover:border-slate-300 hover:bg-slate-50/90'
              } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
            >
              <div
                className={`mb-2 h-10 rounded-md bg-gradient-to-br ${t.previewBg} shadow-inner ring-1 ${t.accent}`}
              />
              <span className="font-display text-sm font-semibold text-slate-800">{t.name}</span>
              <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-500">{t.tagline}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
