import { RESUME_STEPS } from '../utils/resumeSteps';

export function ResumeWizardProgress({
  currentStep,
  onStepClick,
  stepDoneFlags,
  progressPercent,
  doneCount,
  totalSteps,
  pendingCount,
}) {
  const labels = ['personal', 'skills', 'education', 'experience', 'projects'];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white/90 to-indigo-50/25 p-4 shadow-sm shadow-slate-200/40 backdrop-blur-sm sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-800/65">
            Progress
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-slate-800">
            {doneCount} of {totalSteps} sections complete
          </p>
          <p className="text-sm text-slate-500">
            {pendingCount === 0
              ? 'All sections done — you can save or export your resume.'
              : `${pendingCount} section${pendingCount === 1 ? '' : 's'} still pending`}
          </p>
        </div>
        <div className="text-right">
          <span className="font-display text-3xl font-bold tabular-nums text-indigo-950/90">
            {progressPercent}%
          </span>
          <p className="text-xs text-slate-400">overall</p>
        </div>
      </div>

      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-200/90">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500/75 via-slate-500/45 to-teal-600/50 transition-[width] duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <ol className="mt-5 flex flex-wrap gap-2 sm:gap-1 md:flex-nowrap md:justify-between">
        {RESUME_STEPS.map((step, i) => {
          const key = labels[i];
          const done = stepDoneFlags[key];
          const active = i === currentStep;
          return (
            <li key={step.id} className="flex min-w-0 flex-1 flex-col items-center sm:flex-1">
              <button
                type="button"
                onClick={() => onStepClick?.(i)}
                className={`group flex w-full flex-col items-center gap-1 rounded-xl px-1 py-2 text-center transition sm:px-2 ${
                  active
                    ? 'bg-indigo-50/90 ring-1 ring-indigo-200/70'
                    : 'hover:bg-slate-50/80'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                    done
                      ? 'bg-emerald-100/90 text-emerald-900 ring-1 ring-emerald-300/60'
                      : active
                        ? 'bg-indigo-100 text-indigo-950 ring-1 ring-indigo-200/80'
                        : 'bg-slate-100 text-slate-500 ring-1 ring-slate-200'
                  }`}
                >
                  {done ? '✓' : i + 1}
                </span>
                <span
                  className={`hidden w-full truncate text-[10px] font-medium uppercase leading-tight tracking-wide sm:block ${
                    active ? 'text-indigo-950/85' : 'text-slate-500 group-hover:text-slate-600'
                  }`}
                >
                  {step.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
