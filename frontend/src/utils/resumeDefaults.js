import { DEFAULT_TEMPLATE_ID } from '../constants/resumeTemplates';

export function emptyResume() {
  return {
    templateId: DEFAULT_TEMPLATE_ID,
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    skills: [],
    education: [],
    experience: [],
    projects: [],
  };
}

export function emptyEducation() {
  return { school: '', degree: '', dates: '' };
}

export function emptyExperience() {
  return { company: '', role: '', dates: '', bullets: [''] };
}

export function emptyProject() {
  return { name: '', description: '', tech: '' };
}
