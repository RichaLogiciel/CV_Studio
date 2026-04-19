import { getResumeParts } from './parts';
import { IconMail, IconMap, IconPhone } from './icons';

export function TemplateSerene({ data }) {
  const { skills, education, experience, projects } = getResumeParts(data);

  return (
    <div
      id="resume-preview"
      className="resume-sheet mx-auto min-h-[1100px] w-full max-w-[210mm] bg-gradient-to-b from-white via-stone-50/30 to-teal-50/20 px-12 py-12 text-slate-900 shadow-xl ring-1 ring-stone-200/80 print:shadow-none"
    >
      <header className="relative text-center">
        <div className="absolute left-1/2 top-0 h-1 w-24 -translate-x-1/2 rounded-full bg-gradient-to-r from-teal-400 to-emerald-500" />
        <h1 className="mt-8 font-display text-[2rem] font-bold tracking-tight text-slate-900">
          {data.fullName || 'Your Name'}
        </h1>
        <p className="mt-2 text-lg font-medium text-emerald-800/90">{data.jobTitle || 'Professional Title'}</p>
        <div className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-slate-600">
          {data.email ? (
            <span className="inline-flex items-center gap-2">
              <span className="rounded-full bg-emerald-100 p-1.5 text-emerald-700">
                <IconMail className="h-3.5 w-3.5" />
              </span>
              {data.email}
            </span>
          ) : null}
          {data.phone ? (
            <span className="inline-flex items-center gap-2">
              <span className="rounded-full bg-emerald-100 p-1.5 text-emerald-700">
                <IconPhone className="h-3.5 w-3.5" />
              </span>
              {data.phone}
            </span>
          ) : null}
          {data.location ? (
            <span className="inline-flex items-center gap-2">
              <span className="rounded-full bg-emerald-100 p-1.5 text-emerald-700">
                <IconMap className="h-3.5 w-3.5" />
              </span>
              {data.location}
            </span>
          ) : null}
        </div>
      </header>

      {data.summary ? (
        <section className="mt-12">
          <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-500">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-300" />
            Summary
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-300" />
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-[0.9375rem] leading-[1.75] text-slate-700">
            {data.summary}
          </p>
        </section>
      ) : null}

      {skills.length > 0 ? (
        <section className={data.summary ? 'mt-12' : 'mt-12'}>
          <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-500">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-300" />
            Skills
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-300" />
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {skills.map((s, i) => (
              <span
                key={i}
                className="rounded-full border border-emerald-200/80 bg-white/80 px-4 py-1.5 text-sm font-medium text-emerald-900 shadow-sm"
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {education.length > 0 ? (
        <section className={data.summary || skills.length ? 'mt-12' : 'mt-12'}>
          <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-500">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-300" />
            Education
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-300" />
          </h2>
          <ul className="mt-8 space-y-6">
            {education.map((ed, i) => (
              <li
                key={i}
                className="relative rounded-2xl border border-stone-200/80 bg-white/60 p-5 shadow-sm backdrop-blur-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{ed.school || 'Institution'}</p>
                    {ed.degree ? <p className="mt-1 text-slate-600">{ed.degree}</p> : null}
                  </div>
                  {ed.dates ? (
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {ed.dates}
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {experience.length > 0 ? (
        <section className={data.summary || skills.length || education.length ? 'mt-12' : 'mt-12'}>
          <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-500">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-300" />
            Experience
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-300" />
          </h2>
          <ul className="mt-8 space-y-8">
            {experience.map((ex, i) => (
              <li key={i} className="relative pl-6 before:absolute before:left-0 before:top-0 before:h-full before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-teal-400 before:to-emerald-500">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-semibold text-slate-900">{ex.role || 'Role'}</span>
                    <span className="text-slate-600"> — {ex.company || 'Company'}</span>
                  </div>
                  {ex.dates ? (
                    <span className="text-sm text-slate-500">{ex.dates}</span>
                  ) : null}
                </div>
                {Array.isArray(ex.bullets) && ex.bullets.filter(Boolean).length > 0 ? (
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {ex.bullets.filter(Boolean).map((b, j) => (
                      <li key={j} className="flex gap-2">
                        <span className="text-teal-600">●</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {projects.length > 0 ? (
        <section
          className={
            data.summary || skills.length || education.length || experience.length ? 'mt-12' : 'mt-12'
          }
        >
          <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-500">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-300" />
            Projects
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-300" />
          </h2>
          <ul className="mt-8 space-y-6">
            {projects.map((p, i) => (
              <li
                key={i}
                className="overflow-hidden rounded-2xl border border-teal-100 bg-gradient-to-br from-white to-teal-50/40 p-5 shadow-sm"
              >
                <p className="font-semibold text-slate-900">{p.name || 'Project'}</p>
                {p.tech ? (
                  <p className="mt-2 text-xs font-medium tracking-wide text-emerald-800">{p.tech}</p>
                ) : null}
                {p.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{p.description}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
