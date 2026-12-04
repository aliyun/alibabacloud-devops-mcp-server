import { toInputSchema } from '../common/inputSchema.js';
import { 
  GetEnvVariableGroupsRequestSchema,
  CreateVariableGroupRequestSchema,
  DeleteVariableGroupRequestSchema,
  GetVariableGroupRequestSchema,
  UpdateVariableGroupRequestSchema,
  GetAppVariableGroupsRequestSchema,
  GetAppVariableGroupsRevisionRequestSchema
} from '../operations/appstack/variableGroups.js';
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS, DESTRUCTIVE_ANNOTATIONS } from '../common/toolAnnotations.js';

// Export all appstack variable groups tools
export const getAppStackVariableGroupTools = () => [
  {
    name: 'get_env_variable_groups',
    description: '[application delivery] Get variable groups for an environment',
    inputSchema: toInputSchema(GetEnvVariableGroupsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'create_variable_group',
    description: '[application delivery] Create a variable group',
    inputSchema: toInputSchema(CreateVariableGroupRequestSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: 'delete_variable_group',
    description: '[application delivery] Delete a variable group',
    inputSchema: toInputSchema(DeleteVariableGroupRequestSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: 'get_variable_group',
    description: '[application delivery] Get a variable group',
    inputSchema: toInputSchema(GetVariableGroupRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'update_variable_group',
    description: '[application delivery] Update a variable group',
    inputSchema: toInputSchema(UpdateVariableGroupRequestSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: 'get_app_variable_groups',
    description: '[application delivery] Get variable groups for an application',
    inputSchema: toInputSchema(GetAppVariableGroupsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'get_app_variable_groups_revision',
    description: '[application delivery] Get the revision of variable groups for an application',
    inputSchema: toInputSchema(GetAppVariableGroupsRevisionRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  }
];