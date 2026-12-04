import { toInputSchema } from '../common/inputSchema.js';
import { 
  ListCommitsRequestSchema,
  GetCommitRequestSchema,
  CreateCommitCommentRequestSchema
} from '../common/types.js';
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS } from '../common/toolAnnotations.js';

// Export all commit tools
export const getCommitTools = () => [
  {
    name: 'list_commits',
    description: '[Code Management] List commits in a Codeup repository',
    inputSchema: toInputSchema(ListCommitsRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'get_commit',
    description: '[Code Management] Get information about a commit',
    inputSchema: toInputSchema(GetCommitRequestSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'create_commit_comment',
    description: '[Code Management] Create a comment on a commit',
    inputSchema: toInputSchema(CreateCommitCommentRequestSchema),
    annotations: WRITE_ANNOTATIONS,
  }
];