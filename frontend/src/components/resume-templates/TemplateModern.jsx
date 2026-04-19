import { getResumeParts } from './parts';
import { IconMail, IconMap, IconPhone } from './icons';

export function TemplateModern({ data }) {
  const { skills, education, experience, projects } = getResumeParts(data);

  return (
    <div
      id="resume-preview"
      className="resume-sheet mx-auto flex min-h-[1100px] w-full max-w-[210mm] overflow-hidden rounded-sm bg-white text-slate-900 shadow-xl ring-1 ring-slate-200/90 print:shadow-none"
    >
      <aside className="flex w-[34%] shrink-0 flex-col bg-gradient-to-b from-slate-800 via-slate-800 to-slate-900 px-7 py-10 text-white print:bg-slate-800">
        <div className="border-b border-white/15 pb-6">
          <h1 className="font-display text-2xl font-bold leading-tight tracking-tight">
            {data.fullName || 'Your Name'}
          </h1>
          <p className="mt-2 text-sm font-medium text-teal-300">{data.jobTitle || 'Professional Title'}</p>
        </div>

        <div className="mt-8 space-y-4 text-sm text-slate-300">
          {data.email ? (
            <div className="flex gap-2.5">
              <IconMail className="mt-0.5 shrink-0 text-teal-400" />
              <span className="break-all leading-snug">{data.email}</span>
            </div>
          ) : null}
          {data.phone ? (
            <div className="flex gap-2.5">
              <IconPhone className="mt-0.5 shrink-0 text-teal-400" />
              <span>{data.phone}</span>
            </div>
          ) : null}
          {data.location ? (
            <div className="flex gap-2.5">
              <IconMap className="mt-0.5 shrink-0 text-teal-400" />
              <span>{data.location}</span>
            </div>
          ) : null}
        </div>

        {skills.length > 0 ? (
          <div className="mt-10">
            <h3 className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-teal-400/90">
              Skills
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-200">
              {skills.map((s, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-400" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </aside>

      <main className="min-w-0 flex-1 px-9 py-10">
        {data.summary ? (
          <section>
            <h2 className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-slate-500">
              <span className="h-px flex-1 bg-gradient-to-r from-teal-500/60 to-transparent" />
              Summary
              <span className="h-px flex-1 bg-gradient-to-l from-teal-500/60 to-transparent" />
            </h2>
            <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate-700">{data.summary}</p>
          </section>
        ) : null}

        {education.length > 0 ? (
          <section className={data.summary ? 'mt-8' : ''}>
            <h2 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-slate-500">Education</h2>
            <ul className="mt-4 space-y-4 border-l-2 border-teal-200 pl-4">
              {education.map((ed, i) => (
                <li key={i} className="relative text-[0.8125rem]">
                  <span className="absolute -left-[calc(1rem+5px)] top-1.5 h-2 w-2 rounded-full bg-teal-500" />
                  <div className="flex flex-wrap justify-between gap-2 font-semibold text-slate-900">
                    <span>{ed.school || 'Institution'}</span>
                    {ed.dates ? (
                      <span className="font-normal text-slate-500">{ed.dates}</span>
                    ) : null}
                  </div>
                  {ed.degree ? <p className="mt-1 text-slate-700">{ed.degree}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {experience.length > 0 ? (
          <section
            className={data.summary || education.length ? 'mt-8' : ''}
          >
            <h2 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-slate-500">Experience</h2>
            <ul className="mt-4 space-y-5">
              {experience.map((ex, i) => (
                <li key={i} className="text-[0.8125rem]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-semibold text-slate-900">{ex.role || 'Role'}</span>
                      <span className="text-slate-600"> · {ex.company || 'Company'}</span>
                    </div>
                    {ex.dates ? (
                      <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                        {ex.dates}
                      </span>
                    ) : null}
                  </div>
                  {Array.isArray(ex.bullets) && ex.bullets.filter(Boolean).length > 0 ? (
                    <ul className="mt-2 space-y-1 pl-4 text-slate-700">
                      {ex.bullets.filter(Boolean).map((b, j) => (
                        <li key={j} className="relative pl-2 before:absolute before:left-0 before:top-2 before:h-1 before:w-1 before:rounded-full before:bg-teal-500">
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
              data.summary || education.length || experience.length ? 'mt-8' : ''
            }
          >
            <h2 className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-slate-500">Projects</h2>
            <ul className="mt-4 space-y-4">
              {projects.map((p, i) => (
                <li
                  key={i}
                  className="rounded-lg border border-slate-100 bg-slate-50/80 p-4 text-[0.8125rem]"
                >
                  <div className="font-semibold text-slate-900">{p.name || 'Project'}</div>
                  {p.tech ? (
                    <p className="mt-1 text-xs font-medium text-teal-800">{p.tech}</p>
                  ) : null}
                  {p.description ? (
                    <p className="mt-2 leading-relaxed text-slate-700">{p.description}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </div>
  );
}
