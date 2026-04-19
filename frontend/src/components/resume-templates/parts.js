export function getResumeParts(data) {
  return {
    skills: Array.isArray(data.skills) ? data.skills.filter(Boolean) : [],
    education: Array.isArray(data.education) ? data.education : [],
    experience: Array.isArray(data.experience) ? data.experience : [],
    projects: Array.isArray(data.projects) ? data.projects : [],
  };
}
