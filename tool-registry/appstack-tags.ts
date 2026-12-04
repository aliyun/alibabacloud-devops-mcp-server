import { z } from 'zod';
import { toInputSchema } from '../common/inputSchema.js';
import { 
  CreateAppTagRequestSchema,
  UpdateAppTagRequestSchema,
  SearchAppTagRequestSchema,
  UpdateAppTagBindRequestSchema
} from '../operations/appstack/appTags.js';
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS, DESTRUCTIVE_ANNOTATIONS } from '../common/toolAnnotations.js';

// Export all appstack tag tools
export const getAppStackTagTools = () => [
  {
    name: 'create_app_tag',
    description: '[application delivery] Create an application tag',
    inputSchema: toInputSchema(CreateAppTagRequestSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: 'update_app_tag',
    description: '[application delivery] Update an application tag',
    inputSchema: toInputSchema(UpdateAppTagRequestSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: 'search_app_tags',
    description: '[application delivery] Search application tags',
    inputSchema: toInputSchema(SearchAppTagRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'update_app_tag_bind',
    description: '[application delivery] Update application tag bindings',
    inputSchema: toInputSchema(UpdateAppTagBindRequestSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  }
];