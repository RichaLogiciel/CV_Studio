/** Wizard steps for the resume builder (order matters). */
export const RESUME_STEPS = [
  { id: 'personal', title: 'Personal info', description: 'Name, title, contact & summary' },
  { id: 'skills', title: 'Skills', description: 'Technical and soft skills' },
  { id: 'education', title: 'Education', description: 'Schools and degrees' },
  { id: 'experience', title: 'Experience', description: 'Work and internships' },
  { id: 'projects', title: 'Projects', description: 'Portfolio highlights' },
];

const SUMMARY_MIN_LEN = 20;

export function createSkipFlags() {
  return { education: false, experience: false, projects: false };
}

/** Returns null if OK, otherwise an error message for the user. */
export function validateStep(stepIndex, data, skipFlags) {
  switch (stepIndex) {
    case 0: {
      if (!data.fullName?.trim()) return 'Enter your full name.';
      if (!data.jobTitle?.trim()) return 'Enter your job title.';
      if (!data.email?.trim()) return 'Enter your email.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
        return 'Enter a valid email address.';
      }
      if (!data.summary?.trim() || data.summary.trim().length < SUMMARY_MIN_LEN) {
        return `Add a professional summary (at least ${SUMMARY_MIN_LEN} characters).`;
      }
      return null;
    }
    case 1: {
      if (!data.skills?.length) return 'Add at least one skill, or go back to edit profile.';
      return null;
    }
    case 2: {
      if (skipFlags.education) return null;
      if (!data.education?.length) {
        return 'Add an education entry, or use “Skip this section”.';
      }
      const ok = data.education.some((e) => e.school?.trim() && e.degree?.trim());
      if (!ok) return 'Fill school and degree for at least one education entry.';
      return null;
    }
    case 3: {
      if (skipFlags.experience) return null;
      if (!data.experience?.length) {
        return 'Add a role, or use “Skip this section”.';
      }
      const ok = data.experience.some(
        (x) => x.company?.trim() && x.role?.trim() && x.dates?.trim()
      );
      if (!ok) return 'Fill company, role, and dates for at least one experience.';
      return null;
    }
    case 4: {
      if (skipFlags.projects) return null;
      if (!data.projects?.length) {
        return 'Add a project, or use “Skip this section”.';
      }
      const ok = data.projects.some((p) => p.name?.trim() && p.description?.trim());
      if (!ok) return 'Fill name and description for at least one project.';
      return null;
    }
    default:
      return null;
  }
}

/** Per-step done state for progress (used for bar + checklist). */
export function getStepDoneFlags(data, skipFlags) {
  const personal =
    Boolean(data.fullName?.trim()) &&
    Boolean(data.jobTitle?.trim()) &&
    Boolean(data.email?.trim()) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) &&
    Boolean(data.summary?.trim() && data.summary.trim().length >= SUMMARY_MIN_LEN);

  const skills = Array.isArray(data.skills) && data.skills.length > 0;

  const education =
    skipFlags.education ||
    (Array.isArray(data.education) &&
      data.education.some((e) => e.school?.trim() && e.degree?.trim()));

  const experience =
    skipFlags.experience ||
    (Array.isArray(data.experience) &&
      data.experience.some(
        (x) => x.company?.trim() && x.role?.trim() && x.dates?.trim()
      ));

  const projects =
    skipFlags.projects ||
    (Array.isArray(data.projects) &&
      data.projects.some((p) => p.name?.trim() && p.description?.trim()));

  return { personal, skills, education, experience, projects };
}

export function getProgressPercent(data, skipFlags) {
  const f = getStepDoneFlags(data, skipFlags);
  const list = [f.personal, f.skills, f.education, f.experience, f.projects];
  const done = list.filter(Boolean).length;
  return {
    done,
    total: RESUME_STEPS.length,
    pending: RESUME_STEPS.length - done,
    percent: Math.round((done / RESUME_STEPS.length) * 100),
  };
}
