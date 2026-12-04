import { z } from 'zod';
import { toInputSchema } from '../common/inputSchema.js';
import * as types from '../common/types.js';
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS, DESTRUCTIVE_ANNOTATIONS } from '../common/toolAnnotations.js';

export const getProjectManagementTools = () => [
  // Project Operations
  {
    name: "get_project",
    description: "[Project Management] Get information about a Yunxiao project",
    inputSchema: toInputSchema(types.GetProjectSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "search_projects",
    description: "[Project Management] Search for Yunxiao Project List. A Project is a project management unit that includes work items and sprints, and it is different from a code repository (Repository).\n\nUse Cases:\n\nQuery projects I am involved in\nQuery projects I have created",
    inputSchema: toInputSchema(types.SearchProjectsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "search_programs",
    description: "[Project Management] Search for Yunxiao Program (Project Set) List. A Program is a collection of multiple related projects, used for unified management and coordination of large projects.\n\nUse Cases:\n\nQuery programs by name\nQuery programs by status\nQuery programs by creator",
    inputSchema: toInputSchema(types.SearchProgramsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },

  // Version Operations
  {
    name: "list_program_versions",
    description: "[Project Management] List versions for a Yunxiao Program (Project Set). Versions are used to manage release plans and track delivery progress.\n\nUse Cases:\n\nList all versions in a program\nFilter versions by status (TODO, DOING, ARCHIVED)\nSearch versions by name",
    inputSchema: toInputSchema(types.ListProgramVersionsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_versions",
    description: "[Project Management] List versions for a Yunxiao Project or Program. Versions are used to manage release plans and track delivery progress.\n\nUse Cases:\n\nList all versions in a project\nFilter versions by status (TODO, DOING, ARCHIVED)\nSearch versions by name",
    inputSchema: toInputSchema(types.ListVersionsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "create_version",
    description: "[Project Management] Create a new version in a Yunxiao Project. Versions are used to manage release plans and track delivery progress.\n\nUse Cases:\n\nCreate a new release version\nPlan project milestones\nSet version owners and dates",
    inputSchema: toInputSchema(types.CreateVersionSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "update_version",
    description: "[Project Management] Update an existing version in a Yunxiao Project. Can update version name, owners, start date, and publish date.\n\nUse Cases:\n\nUpdate version name\nChange version owners\nModify version dates",
    inputSchema: toInputSchema(types.UpdateVersionSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "delete_version",
    description: "[Project Management] Delete a version from a Yunxiao Project.\n\nUse Cases:\n\nRemove obsolete versions\nClean up project versions",
    inputSchema: toInputSchema(types.DeleteVersionSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },

  // Sprint Operations
  {
    name: "get_sprint",
    description: "[Project Management] Get information about a sprint",
    inputSchema: toInputSchema(types.GetSprintSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_sprints",
    description: "[Project Management] List sprints in a project",
    inputSchema: toInputSchema(types.ListSprintsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "create_sprint",
    description: "[Project Management] Create a new sprint",
    inputSchema: toInputSchema(types.CreateSprintSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "update_sprint",
    description: "[Project Management] Update an existing sprint",
    inputSchema: toInputSchema(types.UpdateSprintSchema),
    annotations: WRITE_ANNOTATIONS,
  },

  // Work Item Operations
  {
    name: "get_work_item",
    description: "[Project Management] Get information about a work item",
    inputSchema: toInputSchema(types.GetWorkItemSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "create_work_item",
    description: "[Project Management] Create a work item. \n描述字段使用提示：\n- description 支持 Markdown / 富文本，需配合 formatType（\"MARKDOWN\" 或 \"RICHTEXT\"）。\n- 描述中插入图片三步法：① 先建工作项（本工具， description 可先为空或占位）；② 调 create_workitem_attachment 上传图片拿到返回值中的 embedMarkdown 或 embedHtml；③ 调 update_work_item 把拼好的 description 写回。✅ 报错点：不要使用 create_workitem_attachment 返回的 url 字段，那是 30 秒过期的 OSS 临时签名。\n- 实际工时（fieldId 101587）与预计工时（fieldId 101586）为云效受控系统字段，不能通过本工具的 customFieldValues 修改；请改用 `create_effort_record` / `create_estimated_effort` 。",
    inputSchema: toInputSchema(types.CreateWorkItemSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "search_workitems",
    description: "[Project Management] Search work items with various filter conditions. Paging is capped: page * perPage must not exceed 10000, otherwise the API returns 400 — narrow the filters to reach more results",
    inputSchema: toInputSchema(types.SearchWorkitemsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_work_item_types",
    description: "[Project Management] Get the list of work item types for a project",
    inputSchema: toInputSchema(z.object({
      organizationId: z.string().describe("Organization ID"),
      id: z.string().describe("Project unique identifier"),
      category: z.string().describe("Work item type category, optional values: Req, Bug, Task, etc.")
    })),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "delete_work_item",
    description: "[Project Management] Delete a work item. This operation is irreversible.",
    inputSchema: toInputSchema(types.DeleteWorkItemSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: "update_work_item",
    description: "[Project Management] Update a work item. \n调用参数结构：除 organizationId / workItemId 外，所有要更新的字段必须放在 updateWorkItemFields 对象中（包括 subject / description / formatType / status / assignedTo / priority / labels / sprint / trackers / verifier / participants / versions / customFieldValues）。\n描述中插入图片：先调 create_workitem_attachment 拿到返回值的 embedMarkdown（formatType=\"MARKDOWN\"）或 embedHtml（formatType=\"RICHTEXT\"），拼进 updateWorkItemFields.description，同时 updateWorkItemFields.formatType 设为对应值。⚠️ 不要把 create_workitem_attachment 返回的 url 嵌入 description，那是 30 秒过期的 OSS 临时签名。\n受控字段提醒：实际工时（fieldId 101587）与预计工时（fieldId 101586）为云效受控系统字段，不能通过 updateWorkItemFields.customFieldValues 修改；请改用 `create_effort_record`/`update_effort_record` 与 `create_estimated_effort`/`update_estimated_effort`。",
    inputSchema: toInputSchema(types.UpdateWorkItemSchema),
    annotations: WRITE_ANNOTATIONS,
  },

  // Work Item Type Operations
  {
    name: "list_all_work_item_types",
    description: "[Project Management] List all work item types in an organization",
    inputSchema: toInputSchema(types.ListAllWorkItemTypesSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_work_item_types",
    description: "[Project Management] List work item types in a project space",
    inputSchema: toInputSchema(types.ListWorkItemTypesSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_work_item_type",
    description: "[Project Management] Get details of a specific work item type",
    inputSchema: toInputSchema(types.GetWorkItemTypeSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_work_item_relation_work_item_types",
    description: "[Project Management] List work item types that can be related to a specific work item",
    inputSchema: toInputSchema(types.ListWorkItemRelationWorkItemTypesSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_workitem_relation_records",
    description: "[Project Management] List relation records of the requested relation type for a work item.",
    inputSchema: toInputSchema(types.ListWorkitemRelationRecordsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "create_workitem_relation_record",
    description: "[Project Management] Relate one work item to another. Use ASSOCIATED for a normal related item without a parent-child hierarchy.",
    inputSchema: toInputSchema(types.CreateWorkitemRelationRecordSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "delete_workitem_relation_record",
    description: "[Project Management] Delete a relation between two work items without deleting either work item.",
    inputSchema: toInputSchema(types.DeleteWorkitemRelationRecordSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: "get_work_item_type_field_config",
    description: "[Project Management] Get field configuration for a specific work item type",
    inputSchema: toInputSchema(types.GetWorkItemTypeFieldConfigSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_work_item_workflow",
    description: "[Project Management] Get workflow information for a specific work item type",
    inputSchema: toInputSchema(types.GetWorkItemWorkflowSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_work_item_comments",
    description: "[Project Management] List comments for a specific work item",
    inputSchema: toInputSchema(types.ListWorkItemCommentsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "create_work_item_comment",
    description: "[Project Management] Create a comment for a specific work item. Set formatType to MARKDOWN for Markdown content or RICHTEXT for rich text. When omitted, the API defaults to RICHTEXT.",
    inputSchema: toInputSchema(types.CreateWorkItemCommentSchema),
    annotations: WRITE_ANNOTATIONS,
  },

  // Work item related testcase Operations
  {
    name: "list_workitem_testcase_relations",
    description: "[Project Management] List test cases related to a work item. Returns relation records including relationRecordId (used for deletion), testcaseId, subject and owner.",
    inputSchema: toInputSchema(types.ListWorkitemTestcaseRelationsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "create_workitem_testcase_relation",
    description: "[Project Management] Relate a test case to a work item. Returns the created relation record id.",
    inputSchema: toInputSchema(types.CreateWorkitemTestcaseRelationSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "delete_workitem_testcase_relation",
    description: "[Project Management] Remove a test case relation from a work item by relationRecordId (obtained from list_workitem_testcase_relations).",
    inputSchema: toInputSchema(types.DeleteWorkitemTestcaseRelationSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },

  // Attachment Operations
  {
    name: "list_workitem_attachments",
    description: "[Project Management] List attachments for a specific work item. Returns attachment information including file name, size, suffix, download URL, and creator/modifier details.",
    inputSchema: toInputSchema(types.ListWorkitemAttachmentsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_workitem_file",
    description: "[Project Management] Get file information for a specific work item. Supports both file IDs (long hex for description-embedded images) and attachment IDs (numeric like 62487031). Returns file details including name, size, suffix, and a temporary download URL.",
    inputSchema: toInputSchema(types.GetWorkitemFileSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "create_workitem_attachment",
    description: "[Project Management] Upload a file as an attachment to a work item via multipart/form-data. Supports any file type (单文件 ≤ 10MB，云效不支持 svg/tiff)。\n文件来源二选一：\n- 远程（streamable HTTP）部署：传 fileContent（文件内容的 base64 编码）+ fileName（含扩展名）。此时 server 与调用方通常不同机，server 读不到调用方本地文件，必须走 base64 内联。\n- 同机 / stdio 本地运行：传 filePath（绝对路径），server 直接读该文件；fileName 可省略（默认取路径 basename）。⚠️ 远程部署下 filePath 已被禁用(指向服务器文件系统,存在任意文件读取风险),只能用 fileContent。\n返回 WorkitemFile 含以下关键字段：\n- `id`/`name`/`size`/`suffix`：文件基础信息\n- `url`：OSS 临时下载地址，约 30 秒过期。⚠️ 仅用于下载，不要嵌入工作项描述/评论\n- `embedUrl`：永久代理 URL，适用于在工作项描述/评论中嵌入图片\n- `embedMarkdown`：预拼好的 Markdown 图片标签，formatType=MARKDOWN 时拼接进 description 即可\n- `embedHtml`：预拼好的 HTML <img> 标签，formatType=RICHTEXT 时拼接进 description 即可\n在工作项描述中插入图片的标准三步法：① 创建工作项（如已有则跳过）；② 调本工具上传图片、读出 embedMarkdown / embedHtml；③ 调 update_work_item，在 updateWorkItemFields.description 中拼入该 embed* 字段，同时设置 updateWorkItemFields.formatType 为 \"MARKDOWN\" 或 \"RICHTEXT\"。\n应用 token 场景必传 operatorId，个人 token 必传可省略。",
    inputSchema: toInputSchema(types.CreateWorkitemAttachmentSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "list_workitem_activities",
    description: "[Project Management] List activity history for a specific work item. Returns changes including field updates, status transitions, association changes, and attachment changes, with operator and timestamp details.",
    inputSchema: toInputSchema(types.ListWorkitemActivitiesSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  }
];
