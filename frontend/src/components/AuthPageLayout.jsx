import { PageShell } from './PageShell';

/**
 * Single-column auth screen — one unified background (via PageShell), no split panels.
 */
export function AuthPageLayout({ variant = 'login', title, subtitle, children }) {
  const eyebrow = variant === 'login' ? 'Sign in' : 'Create account';

  return (
    <PageShell>
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
        <div className="w-full max-w-[440px]">
          <div className="mb-8 text-center">
            <div className="mb-8 flex flex-col items-center gap-4">
              <img
                src="/favicon.svg"
                alt=""
                className="h-16 w-16 rounded-2xl shadow-[0_12px_40px_-8px_rgba(49,46,129,0.45)] ring-2 ring-indigo-400/50"
              />
              <div>
                <p className="font-display text-[1.65rem] font-bold tracking-tight text-indigo-950 sm:text-3xl">
                  <span className="bg-gradient-to-r from-indigo-900 via-indigo-700 to-teal-700 bg-clip-text text-transparent">
                    CV_Studio
                  </span>
                </p>
                <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-indigo-500 to-teal-500 shadow-sm shadow-indigo-500/30" />
                <p className="mt-3 text-sm font-medium text-slate-600">Resume builder</p>
              </div>
            </div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-slate-500">
              {eyebrow}
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h1>
            {subtitle ? <p className="mt-2 text-sm leading-relaxed text-slate-600">{subtitle}</p> : null}
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white/85 p-8 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.18)] ring-1 ring-white/60 backdrop-blur-md">
            {children}
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">
            Live preview · Templates · PDF export
          </p>
        </div>
      </div>
    </PageShell>
  );
}
