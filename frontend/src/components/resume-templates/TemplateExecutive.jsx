import { getResumeParts } from './parts';
import { IconMail, IconMap, IconPhone } from './icons';

export function TemplateExecutive({ data }) {
  const { skills, education, experience, projects } = getResumeParts(data);

  return (
    <div
      id="resume-preview"
      className="resume-sheet mx-auto min-h-[1100px] w-full max-w-[210mm] overflow-hidden bg-white text-slate-900 shadow-xl ring-1 ring-slate-200/90 print:shadow-none"
    >
      <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-10 py-12 text-center text-white print:bg-slate-900">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-amber-200/90">
          Curriculum Vitae
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
          {data.fullName || 'Your Name'}
        </h1>
        <p className="mt-2 text-lg font-medium text-amber-100/95">{data.jobTitle || 'Professional Title'}</p>
        <div className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/20 pt-6 text-sm text-slate-300">
          {data.email ? (
            <span className="inline-flex items-center gap-1.5">
              <IconMail className="text-amber-400/90" />
              {data.email}
            </span>
          ) : null}
          {data.phone ? (
            <span className="inline-flex items-center gap-1.5">
              <IconPhone className="text-amber-400/90" />
              {data.phone}
            </span>
          ) : null}
          {data.location ? (
            <span className="inline-flex items-center gap-1.5">
              <IconMap className="text-amber-400/90" />
              {data.location}
            </span>
          ) : null}
        </div>
      </header>

      <div className="px-10 pb-12 pt-10">
        {data.summary ? (
          <section>
            <h2 className="border-b-2 border-slate-900 pb-2 text-center text-[0.7rem] font-bold uppercase tracking-[0.35em] text-slate-800">
              Professional summary
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-center text-[0.875rem] leading-relaxed text-slate-700">
              {data.summary}
            </p>
          </section>
        ) : null}

        {skills.length > 0 ? (
          <section className={data.summary ? 'mt-10' : ''}>
            <h2 className="border-b-2 border-slate-900 pb-2 text-center text-[0.7rem] font-bold uppercase tracking-[0.35em] text-slate-800">
              Core competencies
            </h2>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {skills.map((s, i) => (
                <span
                  key={i}
                  className="rounded border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-800"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        {education.length > 0 ? (
          <section className={data.summary || skills.length ? 'mt-10' : ''}>
            <h2 className="border-b-2 border-slate-900 pb-2 text-center text-[0.7rem] font-bold uppercase tracking-[0.35em] text-slate-800">
              Education
            </h2>
            <div className="mt-6 space-y-5">
              {education.map((ed, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-1 border-b border-dashed border-slate-200 pb-5 last:border-0 sm:flex-row sm:justify-between"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{ed.school || 'Institution'}</p>
                    {ed.degree ? <p className="text-sm text-slate-600">{ed.degree}</p> : null}
                  </div>
                  {ed.dates ? (
                    <span className="shrink-0 text-sm font-medium text-slate-500">{ed.dates}</span>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {experience.length > 0 ? (
          <section className={data.summary || skills.length || education.length ? 'mt-10' : ''}>
            <h2 className="border-b-2 border-slate-900 pb-2 text-center text-[0.7rem] font-bold uppercase tracking-[0.35em] text-slate-800">
              Professional experience
            </h2>
            <div className="mt-6 space-y-6">
              {experience.map((ex, i) => (
                <div key={i}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <p className="font-semibold text-slate-900">
                      {ex.role || 'Role'}
                      <span className="font-normal text-slate-600"> — {ex.company || 'Company'}</span>
                    </p>
                    {ex.dates ? (
                      <span className="text-sm font-medium text-slate-500">{ex.dates}</span>
                    ) : null}
                  </div>
                  {Array.isArray(ex.bullets) && ex.bullets.filter(Boolean).length > 0 ? (
                    <ul className="mt-2 list-none space-y-1.5 pl-0 text-sm text-slate-700">
                      {ex.bullets.filter(Boolean).map((b, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="text-amber-600">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {projects.length > 0 ? (
          <section
            className={
              data.summary || skills.length || education.length || experience.length ? 'mt-10' : ''
            }
          >
            <h2 className="border-b-2 border-slate-900 pb-2 text-center text-[0.7rem] font-bold uppercase tracking-[0.35em] text-slate-800">
              Selected projects
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {projects.map((p, i) => (
                <div key={i} className="rounded-lg border border-slate-200 p-4">
                  <p className="font-semibold text-slate-900">{p.name || 'Project'}</p>
                  {p.tech ? (
                    <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                      {p.tech}
                    </p>
                  ) : null}
                  {p.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{p.description}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
