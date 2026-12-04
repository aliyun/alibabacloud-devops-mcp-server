import { toInputSchema } from '../common/inputSchema.js';
import { 
  CreateChangeRequestRequestSchema,
  GetChangeRequestAuditItemsRequestSchema,
  ListChangeRequestExecutionsRequestSchema,
  ListChangeRequestWorkItemsRequestSchema,
  CancelChangeRequestRequestSchema,
  CloseChangeRequestRequestSchema,
  ListAppChangeRequestsRequestSchema,
  ListAttachedChangeRequestsRequestSchema
} from '../operations/appstack/changeRequests.js';
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS, DESTRUCTIVE_ANNOTATIONS } from '../common/toolAnnotations.js';

// Export all appstack change requests tools
export const getAppStackChangeRequestTools = () => [
  {
    name: 'create_appstack_change_request',
    description: '[application delivery] Create a change request',
    inputSchema: toInputSchema(CreateChangeRequestRequestSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: 'get_appstack_change_request_audit_items',
    description: '[application delivery] Get audit items for a change request',
    inputSchema: toInputSchema(GetChangeRequestAuditItemsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'list_appstack_change_request_executions',
    description: '[application delivery] List change request executions',
    inputSchema: toInputSchema(ListChangeRequestExecutionsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'list_appstack_change_request_work_items',
    description: '[application delivery] List work items for a change request',
    inputSchema: toInputSchema(ListChangeRequestWorkItemsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'cancel_appstack_change_request',
    description: '[application delivery] Cancel a change request',
    inputSchema: toInputSchema(CancelChangeRequestRequestSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: 'close_appstack_change_request',
    description: '[application delivery] Close a change request',
    inputSchema: toInputSchema(CloseChangeRequestRequestSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: 'list_appstack_change_requests',
    description: '[application delivery] Search change requests in an application with pagination and filtering',
    inputSchema: toInputSchema(ListAppChangeRequestsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'list_attached_change_requests',
    description: '[application delivery] List change requests attached to a release',
    inputSchema: toInputSchema(ListAttachedChangeRequestsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  }
];