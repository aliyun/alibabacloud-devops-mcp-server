import { z } from 'zod';
import { toInputSchema } from '../common/inputSchema.js';
import { 
  SearchAppTemplatesRequestSchema
} from '../operations/appstack/appTemplates.js';
import { READ_ONLY_ANNOTATIONS } from '../common/toolAnnotations.js';

// Export all appstack template tools
export const getAppStackTemplateTools = () => [
  {
    name: 'search_app_templates',
    description: '[application delivery] Search application templates',
    inputSchema: toInputSchema(SearchAppTemplatesRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  }
];