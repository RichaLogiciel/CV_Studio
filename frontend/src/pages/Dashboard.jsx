import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GlassCard, PageShell, SurfaceCard } from '../components/PageShell';
import { RESUME_TEMPLATES } from '../constants/resumeTemplates';

/** Per-template muted accents for dashboard cards (not bright) */
const TEMPLATE_CARD_STYLE = {
  modern: {
    bar: 'bg-indigo-600/85',
    body: 'from-indigo-50/50 to-white',
    border: 'border-indigo-200/50',
    btn: 'border-indigo-200/80 bg-indigo-50/90 text-indigo-900 hover:bg-indigo-100/90',
  },
  executive: {
    bar: 'bg-slate-600/90',
    body: 'from-slate-100/60 to-white',
    border: 'border-slate-300/45',
    btn: 'border-slate-300/80 bg-slate-100/80 text-slate-800 hover:bg-slate-200/70',
  },
  serene: {
    bar: 'bg-teal-700/75',
    body: 'from-teal-50/40 to-emerald-50/25',
    border: 'border-teal-200/40',
    btn: 'border-teal-200/70 bg-teal-50/90 text-teal-900 hover:bg-teal-100/80',
  },
};

export function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Hero: stone + indigo + sage in one band */}
        <SurfaceCard className="relative overflow-hidden p-6 sm:p-8">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-200/25 blur-2xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-8 left-1/2 h-32 w-64 -translate-x-1/2 rounded-full bg-teal-200/20 blur-2xl"
            aria-hidden
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-800/80">
                CV_Studio
              </div>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Dashboard
              </h1>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                <span className="text-slate-500">Signed in as</span>{' '}
                <span className="font-medium text-indigo-950/90">{user?.email}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/resume-builder"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-slate-700 to-indigo-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:from-slate-800 hover:to-indigo-950"
              >
                Open resume builder
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-2xl border border-slate-300/80 bg-white/80 px-6 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-stone-50"
              >
                Log out
              </button>
            </div>
          </div>
        </SurfaceCard>

        {/* Templates region: framed panel */}
        <section className="mt-10">
          <div className="rounded-3xl border border-slate-200/70 bg-white/45 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.7)] backdrop-blur-md sm:p-8">
            <div className="flex flex-col gap-2 border-l-4 border-indigo-400/50 pl-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  Choose a resume template
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                  Three layouts — same data. Switch anytime in the builder.
                </p>
              </div>
              <span className="hidden shrink-0 rounded-full bg-teal-100/70 px-3 py-1 text-xs font-medium text-teal-900/90 sm:inline-block">
                Step 1 · Design
              </span>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {RESUME_TEMPLATES.map((t) => {
                const style = TEMPLATE_CARD_STYLE[t.id] || TEMPLATE_CARD_STYLE.modern;
                return (
                  <div
                    key={t.id}
                    className={`group flex flex-col overflow-hidden rounded-2xl border bg-gradient-to-b ${style.body} shadow-sm transition hover:shadow-md ${style.border}`}
                  >
                    <div className={`relative h-28 ${style.bar}`} aria-hidden>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                      <div className="absolute inset-4 rounded-lg bg-white/15 shadow-inner backdrop-blur-[1px]" />
                      <div className="absolute bottom-3 left-4 right-4 flex gap-1">
                        <span className="h-1 flex-1 rounded-full bg-white/25" />
                        <span className="h-1 w-8 rounded-full bg-white/35" />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-base font-semibold text-slate-900">{t.name}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{t.tagline}</p>
                      <Link
                        to={`/resume-builder?template=${t.id}`}
                        className={`mt-5 inline-flex w-full items-center justify-center rounded-xl border py-2.5 text-sm font-semibold transition ${style.btn}`}
                      >
                        Use this template
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <GlassCard className="relative overflow-hidden border-indigo-100/80 bg-gradient-to-br from-white/90 to-indigo-50/20">
            <div
              className="pointer-events-none absolute -right-8 top-0 h-24 w-24 rounded-full bg-indigo-200/20 blur-2xl"
              aria-hidden
            />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-800/70">
                Builder
              </p>
              <h2 className="mt-2 font-display text-lg font-semibold text-slate-900">Resume builder</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Edit step by step with live preview. Save to the cloud and export PDF when you are
                ready.
              </p>
              <Link
                to="/resume-builder"
                className="group mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-900 hover:text-indigo-950"
              >
                Continue
                <span aria-hidden className="transition group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          </GlassCard>

          <GlassCard className="border-teal-100/70 bg-gradient-to-br from-white/90 to-teal-50/15">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-800/70">Tips</p>
            <h2 className="mt-2 font-display text-lg font-semibold text-slate-900">Stronger resumes</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600/60" />
                Keep your summary to 3–4 clear, outcome-focused lines.
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/50" />
                Use action verbs and numbers in experience bullets.
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400/70" />
                Match skills and projects to the roles you want.
              </li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </PageShell>
  );
}
