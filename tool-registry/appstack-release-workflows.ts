import { toInputSchema } from '../common/inputSchema.js';
import { 
  ListSystemAllReleaseWorkflowsRequestSchema,
  CreateSystemReleaseWorkflowsRequestSchema,
  UpdateSystemReleaseStageRequestSchema,
  ExecuteReleaseStageRequestSchema
} from '../operations/appstack/releaseWorkflows.js';
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS, DESTRUCTIVE_ANNOTATIONS } from '../common/toolAnnotations.js';

// Export all appstack release workflow tools (system level)
export const getAppStackReleaseWorkflowTools = () => [
  {
    name: 'list_system_release_workflows',
    description: '[application delivery] 查询系统下所有发布流程',
    inputSchema: toInputSchema(ListSystemAllReleaseWorkflowsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'create_system_release_workflow',
    description: '[application delivery] 创建系统发布流程',
    inputSchema: toInputSchema(CreateSystemReleaseWorkflowsRequestSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: 'update_system_release_stage',
    description: '[application delivery] 更新系统发布流程阶段',
    inputSchema: toInputSchema(UpdateSystemReleaseStageRequestSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: 'execute_system_release_stage',
    description: '[application delivery] 执行系统发布流程阶段',
    inputSchema: toInputSchema(ExecuteReleaseStageRequestSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  }
];

