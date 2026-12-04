import { toInputSchema } from '../common/inputSchema.js';
import { 
  CreateGlobalVarRequestSchema,
  GetGlobalVarRequestSchema,
  UpdateGlobalVarRequestSchema,
  ListGlobalVarsRequestSchema
} from '../operations/appstack/globalVars.js';
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS, DESTRUCTIVE_ANNOTATIONS } from '../common/toolAnnotations.js';

// Export all appstack global variables tools
export const getAppStackGlobalVarTools = () => [
  {
    name: 'create_global_var',
    description: '[application delivery] Create a global variable group',
    inputSchema: toInputSchema(CreateGlobalVarRequestSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: 'get_global_var',
    description: '[application delivery] Get a global variable group',
    inputSchema: toInputSchema(GetGlobalVarRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'update_global_var',
    description: '[application delivery] Update a global variable group',
    inputSchema: toInputSchema(UpdateGlobalVarRequestSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: 'list_global_vars',
    description: '[application delivery] List global variable groups',
    inputSchema: toInputSchema(ListGlobalVarsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  }
];