import { toInputSchema } from '../common/inputSchema.js';
import * as types from '../common/types.js';
import { READ_ONLY_ANNOTATIONS } from '../common/toolAnnotations.js';

export const getServiceConnectionTools = () => [
  // Service Connection Operations
  {
    name: "list_service_connections",
    description: "[Service Connection Management] List service connections in an organization with filtering options",
    inputSchema: toInputSchema(types.ListServiceConnectionsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
];