import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { ResumePreview } from '../components/ResumePreview';
import { ResumeWizardProgress } from '../components/ResumeWizardProgress';
import { TemplateSwitcher } from '../components/TemplateSwitcher';
import { GlassCard, PageShell } from '../components/PageShell';
import { normalizeTemplateId, TEMPLATE_IDS } from '../constants/resumeTemplates';
import {
  emptyEducation,
  emptyExperience,
  emptyProject,
  emptyResume,
} from '../utils/resumeDefaults';
import {
  RESUME_STEPS,
  createSkipFlags,
  getProgressPercent,
  getStepDoneFlags,
  validateStep,
} from '../utils/resumeSteps';
import { downloadResumePdf } from '../utils/pdf';

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100';
const labelClass = 'mb-1 block text-xs font-medium uppercase tracking-wider text-slate-600';
const subCardClass =
  'rounded-xl border border-slate-200/90 bg-slate-50/80 p-4 shadow-sm';

function getMaxUnlockedStep(data, skipFlags) {
  for (let i = 0; i < RESUME_STEPS.length; i++) {
    if (validateStep(i, data, skipFlags) !== null) {
      return i;
    }
  }
  return RESUME_STEPS.length - 1;
}

export function ResumeBuilder() {
  const { logout } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(emptyResume);
  const [skillInput, setSkillInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasSavedResume, setHasSavedResume] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [skipFlags, setSkipFlags] = useState(createSkipFlags);

  const stepDoneFlags = useMemo(() => getStepDoneFlags(data, skipFlags), [data, skipFlags]);
  const progress = useMemo(() => getProgressPercent(data, skipFlags), [data, skipFlags]);
  const maxUnlocked = useMemo(
    () => getMaxUnlockedStep(data, skipFlags),
    [data, skipFlags]
  );

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data: res } = await api.get('/resume');
      if (res.resume?.resume_data) {
        const merged = { ...emptyResume(), ...res.resume.resume_data };
        merged.templateId = normalizeTemplateId(merged.templateId);
        setData(merged);
        setHasSavedResume(true);
      } else {
        setData(emptyResume());
        setHasSavedResume(false);
      }
      setSkipFlags(createSkipFlags());
      setCurrentStep(0);
    } catch (e) {
      toast.error(e.response?.data?.error || 'Could not load resume');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (loading) return;
    const t = searchParams.get('template');
    if (t && TEMPLATE_IDS.includes(t)) {
      setData((d) => ({ ...d, templateId: t }));
      setSearchParams({}, { replace: true });
    }
  }, [loading, searchParams, setSearchParams]);

  function updateField(key, value) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function addSkill() {
    const s = skillInput.trim();
    if (!s) return;
    setData((d) => ({ ...d, skills: [...d.skills, s] }));
    setSkillInput('');
  }

  function removeSkill(i) {
    setData((d) => ({ ...d, skills: d.skills.filter((_, j) => j !== i) }));
  }

  function addEducation() {
    setSkipFlags((f) => ({ ...f, education: false }));
    setData((d) => ({ ...d, education: [...d.education, emptyEducation()] }));
  }

  function updateEducation(i, field, value) {
    setData((d) => {
      const next = [...d.education];
      next[i] = { ...next[i], [field]: value };
      return { ...d, education: next };
    });
  }

  function removeEducation(i) {
    setData((d) => ({ ...d, education: d.education.filter((_, j) => j !== i) }));
  }

  function addExperience() {
    setSkipFlags((f) => ({ ...f, experience: false }));
    setData((d) => ({ ...d, experience: [...d.experience, emptyExperience()] }));
  }

  function updateExperience(i, field, value) {
    setData((d) => {
      const next = [...d.experience];
      next[i] = { ...next[i], [field]: value };
      return { ...d, experience: next };
    });
  }

  function updateExperienceBullet(expIdx, bulletIdx, value) {
    setData((d) => {
      const next = [...d.experience];
      const bullets = [...(next[expIdx].bullets || [])];
      bullets[bulletIdx] = value;
      next[expIdx] = { ...next[expIdx], bullets };
      return { ...d, experience: next };
    });
  }

  function addExperienceBullet(expIdx) {
    setData((d) => {
      const next = [...d.experience];
      const bullets = [...(next[expIdx].bullets || []), ''];
      next[expIdx] = { ...next[expIdx], bullets };
      return { ...d, experience: next };
    });
  }

  function removeExperienceBullet(expIdx, bulletIdx) {
    setData((d) => {
      const next = [...d.experience];
      const bullets = (next[expIdx].bullets || []).filter((_, j) => j !== bulletIdx);
      next[expIdx] = { ...next[expIdx], bullets };
      return { ...d, experience: next };
    });
  }

  function removeExperience(i) {
    setData((d) => ({ ...d, experience: d.experience.filter((_, j) => j !== i) }));
  }

  function addProject() {
    setSkipFlags((f) => ({ ...f, projects: false }));
    setData((d) => ({ ...d, projects: [...d.projects, emptyProject()] }));
  }

  function updateProject(i, field, value) {
    setData((d) => {
      const next = [...d.projects];
      next[i] = { ...next[i], [field]: value };
      return { ...d, projects: next };
    });
  }

  function removeProject(i) {
    setData((d) => ({ ...d, projects: d.projects.filter((_, j) => j !== i) }));
  }

  function goToStep(targetIdx) {
    if (targetIdx < 0 || targetIdx >= RESUME_STEPS.length) return;
    if (targetIdx <= maxUnlocked) {
      setCurrentStep(targetIdx);
      return;
    }
    toast.error('Complete this step (or use Continue) to unlock the next sections.');
  }

  function handleContinue() {
    const err = validateStep(currentStep, data, skipFlags);
    if (err) {
      toast.error(err);
      return;
    }
    if (currentStep < RESUME_STEPS.length - 1) {
      const label = RESUME_STEPS[currentStep].title;
      setCurrentStep((s) => s + 1);
      toast.success(`${label} complete — next section`);
    } else {
      toast.success('All sections validated. Save or download your resume.');
    }
  }

  function handleBack() {
    setCurrentStep((s) => Math.max(0, s - 1));
  }

  function handleSkipSection(section) {
    setSkipFlags((f) => ({ ...f, [section]: true }));
    toast(`${section.charAt(0).toUpperCase() + section.slice(1)} marked as skipped`, {
      icon: '⏭️',
    });
  }

  async function handleSave() {
    setSaving(true);
    try {
      await api.post('/resume', { resume_data: data });
      toast.success('Resume saved');
      setHasSavedResume(true);
    } catch (e) {
      const msg = e.response?.data?.error || 'Could not save';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate() {
    setSaving(true);
    try {
      await api.put('/resume', { resume_data: data });
      toast.success('Resume updated');
    } catch (e) {
      const msg = e.response?.data?.error || 'Could not update';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  async function handleDownloadPdf() {
    const el = document.getElementById('resume-preview');
    if (!el) {
      toast.error('Preview not ready');
      return;
    }
    const t = toast.loading('Generating PDF…');
    try {
      await downloadResumePdf(el);
      toast.success('PDF downloaded', { id: t });
    } catch {
      toast.error('PDF export failed', { id: t });
    }
  }

  const stepMeta = RESUME_STEPS[currentStep];

  const formPanel = (
    <GlassCard className="min-h-[420px]">
      <div className="mb-6 flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-800/75">
            Step {currentStep + 1} of {RESUME_STEPS.length}
          </p>
          <h2 className="font-display text-xl font-semibold text-slate-800">{stepMeta.title}</h2>
          <p className="text-sm text-slate-600">{stepMeta.description}</p>
        </div>
      </div>

      {currentStep === 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass}>Full name</label>
            <input
              className={inputClass}
              value={data.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              placeholder="Alex Morgan"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Job title</label>
            <input
              className={inputClass}
              value={data.jobTitle}
              onChange={(e) => updateField('jobTitle', e.target.value)}
              placeholder="Computer Science Student"
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              className={inputClass}
              value={data.email}
              onChange={(e) => updateField('email', e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input
              className={inputClass}
              value={data.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="+1 234 567 8900"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Location</label>
            <input
              className={inputClass}
              value={data.location}
              onChange={(e) => updateField('location', e.target.value)}
              placeholder="City, Country"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Professional summary</label>
            <textarea
              rows={5}
              className={`${inputClass} resize-y min-h-[120px]`}
              value={data.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              placeholder="A concise overview of your strengths and goals (at least 20 characters)."
            />
            <p className="mt-1 text-xs text-slate-500">
              {(data.summary || '').trim().length}/20+ characters
            </p>
          </div>
        </div>
      )}

      {currentStep === 1 && (
        <div>
          <p className="mb-3 text-sm text-slate-600">
            Add skills one at a time. They appear in your preview immediately.
          </p>
          <div className="flex gap-2">
            <input
              className={inputClass}
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addSkill();
                }
              }}
              placeholder="e.g. React, Python, Communication"
            />
            <button
              type="button"
              onClick={addSkill}
              className="shrink-0 rounded-xl bg-slate-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
            >
              Add
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {data.skills.map((s, i) => (
              <span
                key={`${s}-${i}`}
                className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs text-teal-900 ring-1 ring-teal-200/80"
              >
                {s}
                <button
                  type="button"
                  className="ml-1 rounded-full p-0.5 hover:bg-teal-100"
                  aria-label="Remove skill"
                  onClick={() => removeSkill(i)}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          {data.skills.length === 0 ? (
            <p className="mt-4 text-sm text-amber-800/90">Add at least one skill to continue.</p>
          ) : null}
        </div>
      )}

      {currentStep === 2 && (
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleSkipSection('education')}
              className="text-sm text-slate-500 underline decoration-dotted underline-offset-4 hover:text-indigo-800"
            >
              Skip this section (optional)
            </button>
            <button
              type="button"
              onClick={addEducation}
              className="text-sm font-medium text-indigo-800 hover:text-indigo-950"
            >
              + Add education
            </button>
          </div>
          {skipFlags.education ? (
            <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900/90">
              Education skipped. Click &quot;+ Add education&quot; anytime to fill this section.
            </p>
          ) : null}
          <div className="mt-4 space-y-4">
            {data.education.map((ed, i) => (
              <div key={i} className={subCardClass}>
                <div className="mb-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeEducation(i)}
                    className="text-xs text-slate-500 hover:text-rose-600"
                  >
                    Remove
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>School</label>
                    <input
                      className={inputClass}
                      value={ed.school}
                      onChange={(e) => updateEducation(i, 'school', e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Degree / program</label>
                    <input
                      className={inputClass}
                      value={ed.degree}
                      onChange={(e) => updateEducation(i, 'degree', e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Dates</label>
                    <input
                      className={inputClass}
                      value={ed.dates}
                      onChange={(e) => updateEducation(i, 'dates', e.target.value)}
                      placeholder="2022 — Present"
                    />
                  </div>
                </div>
              </div>
            ))}
            {!skipFlags.education && data.education.length === 0 ? (
              <p className="text-sm text-slate-500">No entries yet — add one or skip the section.</p>
            ) : null}
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleSkipSection('experience')}
              className="text-sm text-slate-500 underline decoration-dotted underline-offset-4 hover:text-indigo-800"
            >
              Skip this section (optional)
            </button>
            <button
              type="button"
              onClick={addExperience}
              className="text-sm font-medium text-indigo-800 hover:text-indigo-950"
            >
              + Add role
            </button>
          </div>
          {skipFlags.experience ? (
            <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900/90">
              Experience skipped. Add roles below anytime to include them on your resume.
            </p>
          ) : null}
          <div className="mt-4 space-y-4">
            {data.experience.map((ex, i) => (
              <div key={i} className={subCardClass}>
                <div className="mb-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeExperience(i)}
                    className="text-xs text-slate-500 hover:text-rose-600"
                  >
                    Remove
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Company</label>
                    <input
                      className={inputClass}
                      value={ex.company}
                      onChange={(e) => updateExperience(i, 'company', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Role</label>
                    <input
                      className={inputClass}
                      value={ex.role}
                      onChange={(e) => updateExperience(i, 'role', e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Dates</label>
                    <input
                      className={inputClass}
                      value={ex.dates}
                      onChange={(e) => updateExperience(i, 'dates', e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Bullets</label>
                    <div className="space-y-2">
                      {(ex.bullets || ['']).map((b, j) => (
                        <div key={j} className="flex gap-2">
                          <input
                            className={inputClass}
                            value={b}
                            onChange={(e) => updateExperienceBullet(i, j, e.target.value)}
                            placeholder="Impact or responsibility"
                          />
                          <button
                            type="button"
                            className="shrink-0 text-slate-500 hover:text-rose-600"
                            onClick={() => removeExperienceBullet(i, j)}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addExperienceBullet(i)}
                        className="text-xs font-medium text-indigo-800 hover:text-indigo-950"
                      >
                        + Add bullet
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {!skipFlags.experience && data.experience.length === 0 ? (
              <p className="text-sm text-slate-500">No roles yet — add one or skip.</p>
            ) : null}
          </div>
        </div>
      )}

      {currentStep === 4 && (
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleSkipSection('projects')}
              className="text-sm text-slate-500 underline decoration-dotted underline-offset-4 hover:text-indigo-800"
            >
              Skip this section (optional)
            </button>
            <button
              type="button"
              onClick={addProject}
              className="text-sm font-medium text-indigo-800 hover:text-indigo-950"
            >
              + Add project
            </button>
          </div>
          {skipFlags.projects ? (
            <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900/90">
              Projects skipped. You can add projects below whenever you like.
            </p>
          ) : null}
          <div className="mt-4 space-y-4">
            {data.projects.map((p, i) => (
              <div key={i} className={subCardClass}>
                <div className="mb-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeProject(i)}
                    className="text-xs text-slate-500 hover:text-rose-600"
                  >
                    Remove
                  </button>
                </div>
                <div className="grid gap-3">
                  <div>
                    <label className={labelClass}>Name</label>
                    <input
                      className={inputClass}
                      value={p.name}
                      onChange={(e) => updateProject(i, 'name', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tech / stack</label>
                    <input
                      className={inputClass}
                      value={p.tech}
                      onChange={(e) => updateProject(i, 'tech', e.target.value)}
                      placeholder="React, Node.js, PostgreSQL"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Description</label>
                    <textarea
                      rows={3}
                      className={`${inputClass} resize-y`}
                      value={p.description}
                      onChange={(e) => updateProject(i, 'description', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            {!skipFlags.projects && data.projects.length === 0 ? (
              <p className="text-sm text-slate-500">No projects yet — add one or skip.</p>
            ) : null}
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={handleBack}
          disabled={currentStep === 0}
          className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleContinue}
          className="rounded-xl bg-gradient-to-r from-slate-700 to-indigo-900 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition hover:from-slate-800 hover:to-indigo-950"
        >
          {currentStep === RESUME_STEPS.length - 1 ? 'Finish & review' : 'Continue'}
        </button>
      </div>
    </GlassCard>
  );

  if (loading) {
    return (
      <PageShell>
        <div className="flex min-h-screen items-center justify-center">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-6 py-4 text-slate-700 shadow-md backdrop-blur-sm">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-800" />
            Loading your resume…
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-indigo-900/75">
              CV_Studio
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-800">Resume builder</h1>
            <p className="text-sm text-slate-600">Complete each step — your preview updates live.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/dashboard"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              Dashboard
            </Link>
            <button
              type="button"
              disabled={saving || hasSavedResume}
              onClick={handleSave}
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-900 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Save resume
            </button>
            <button
              type="button"
              disabled={saving || !hasSavedResume}
              onClick={handleUpdate}
              className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-medium text-sky-900 transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Update resume
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-900 transition hover:bg-indigo-100"
            >
              Download PDF
            </button>
            <button
              type="button"
              onClick={logout}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              Log out
            </button>
          </div>
        </div>

        <div className="mt-6">
          <ResumeWizardProgress
            currentStep={currentStep}
            onStepClick={goToStep}
            stepDoneFlags={stepDoneFlags}
            progressPercent={progress.percent}
            doneCount={progress.done}
            totalSteps={progress.total}
            pendingCount={progress.pending}
          />
        </div>

        <div className="mt-8 grid gap-8 xl:grid-cols-2">
          <div className="space-y-6">
            <TemplateSwitcher
              value={data.templateId}
              onChange={(id) => setData((d) => ({ ...d, templateId: id }))}
              disabled={saving}
            />
            {formPanel}
          </div>

          <div className="xl:sticky xl:top-6 xl:h-[calc(100vh-3rem)]">
            <div className="max-h-[calc(100vh-4rem)] overflow-y-auto rounded-2xl border border-slate-200/90 bg-white/70 p-4 shadow-sm shadow-slate-200/40 backdrop-blur-sm lg:p-6">
              <p className="mb-3 text-center text-xs font-medium uppercase tracking-widest text-slate-500">
                Live preview
              </p>
              <ResumePreview data={data} />
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
