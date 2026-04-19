import { normalizeTemplateId, RESUME_TEMPLATE_VIEWS } from './resume-templates';

export function ResumePreview({ data }) {
  const id = normalizeTemplateId(data?.templateId);
  const View = RESUME_TEMPLATE_VIEWS[id] || RESUME_TEMPLATE_VIEWS.modern;
  return <View data={data} />;
}
