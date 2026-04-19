export function PageShell({ children, className = '' }) {
  return (
    <div
      className={`relative min-h-screen overflow-x-hidden text-slate-800 ${className}`}
      style={{
        background:
          'linear-gradient(165deg, #f3f1ed 0%, #e8eef6 42%, #e9f2ef 100%)',
      }}
    >
      {/* Muted tri-color wash: stone · indigo · sage — low saturation */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-indigo-300/12 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-amber-200/14 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 h-56 w-56 rounded-full bg-slate-400/8 blur-3xl" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/** Frosted surface — default cards */
export function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-[0_2px_20px_-4px_rgba(51,65,85,0.12)] backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}

/** Stronger lift for featured blocks */
export function SurfaceCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-3xl border border-slate-200/70 bg-gradient-to-br from-white/90 to-slate-50/80 p-6 shadow-[0_8px_30px_-12px_rgba(30,41,59,0.15)] backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}
