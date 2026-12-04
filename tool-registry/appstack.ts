import { z } from 'zod';
import { toInputSchema } from '../common/inputSchema.js';
import { 
  ListApplicationsRequestSchema,
  GetApplicationRequestSchema,
  CreateApplicationRequestSchema,
  UpdateApplicationRequestSchema,
  ListApplicationSourcesRequestSchema
} from '../operations/appstack/applications.js';
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS } from '../common/toolAnnotations.js';

// Export all appstack tools
export const getAppStackTools = () => [
  {
    name: 'list_applications',
    description: '[application delivery] List applications in an organization with pagination',
    inputSchema: toInputSchema(ListApplicationsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'get_application',
    description: '[application delivery] Get application details by name',
    inputSchema: toInputSchema(GetApplicationRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'create_application',
    description: '[application delivery] Create a new application',
    inputSchema: toInputSchema(CreateApplicationRequestSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: 'update_application',
    description: '[application delivery] Update an existing application',
    inputSchema: toInputSchema(UpdateApplicationRequestSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: 'list_application_sources',
    description: '[application delivery] List application sources with pagination',
    inputSchema: toInputSchema(ListApplicationSourcesRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  }
];