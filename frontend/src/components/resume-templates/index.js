import { DEFAULT_TEMPLATE_ID, normalizeTemplateId } from '../../constants/resumeTemplates';
import { TemplateExecutive } from './TemplateExecutive';
import { TemplateModern } from './TemplateModern';
import { TemplateSerene } from './TemplateSerene';

export const RESUME_TEMPLATE_VIEWS = {
  modern: TemplateModern,
  executive: TemplateExecutive,
  serene: TemplateSerene,
};

export { normalizeTemplateId, DEFAULT_TEMPLATE_ID };
