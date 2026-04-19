/** Built-in resume layouts. Stored in resume JSON as `templateId`. */
export const DEFAULT_TEMPLATE_ID = 'modern';

export const RESUME_TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern sidebar',
    tagline: 'Two-column layout with accent sidebar — great for tech & design.',
    previewBg: 'from-slate-800 to-slate-900',
    accent: 'ring-teal-400/40',
  },
  {
    id: 'executive',
    name: 'Executive',
    tagline: 'Bold header band — corporate, consulting, and leadership roles.',
    previewBg: 'from-slate-900 to-slate-800',
    accent: 'ring-amber-400/40',
  },
  {
    id: 'serene',
    name: 'Serene',
    tagline: 'Spacious single column with soft accents — academic & creative.',
    previewBg: 'from-stone-100 to-teal-50',
    accent: 'ring-emerald-400/40',
  },
];

export const TEMPLATE_IDS = RESUME_TEMPLATES.map((t) => t.id);

export function normalizeTemplateId(id) {
  if (id && TEMPLATE_IDS.includes(id)) return id;
  return DEFAULT_TEMPLATE_ID;
}
