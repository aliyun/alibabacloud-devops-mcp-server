import { z } from 'zod';
import { idParam } from '../../common/zodHelpers.js';
import { yunxiaoRequest, isRegionEdition } from '../../common/utils.js';
import { resolveOrganizationId } from '../organization/organization.js';

// Schema for TestcaseDirectoryDTO
export const TestcaseDirectoryDTOSchema = z.object({
  id: z.string().describe("目录id"),
  name: z.string().describe("目录名称"),
  parentId: z.string().nullable().optional().describe("父目录id"),
});

// Schema for CreateTestcaseDirectoryRequest
export const CreateTestcaseDirectoryRequestSchema = z.object({
  organizationId: z.string().describe("组织ID"),
  testRepoId: z.string().describe("用例库唯一标识"),
  name: z.string().describe("目录名称"),
  parentIdentifier: z.string().optional().describe("父目录ID"),
});

export const CreateTestcaseDirectoryResponseSchema = TestcaseDirectoryDTOSchema;

// Schema for ListDirectories
export const ListDirectoriesRequestSchema = z.object({
  organizationId: z.string().describe("组织ID"),
  testRepoId: z.string().describe("用例库唯一标识"),
});

export const ListDirectoriesResponseSchema = z.array(TestcaseDirectoryDTOSchema);

// Schema for WorkitemSimpleFiled
export const WorkitemSimpleFiledSchema = z.object({
  id: z.string().describe("字段id"),
  name: z.string().describe("名称"),
  type: z.string().describe("字段类型"),
  format: z.string().nullable().optional().describe("字段格式"),
  required: z.boolean().optional().describe("是否必填"),
  showWhenCreate: z.boolean().optional().describe("创建时是否展示"),
  description: z.string().nullable().optional().describe("描述"),
  defaultValue: z.string().nullable().optional().describe("默认值"),
  options: z.array(z.object({
    id: z.string().optional(),
    value: z.string().optional(),
    displayValue: z.string().optional(),
    valueEn: z.string().optional(),
  })).optional().describe("可选值"),
  cascadingOptions: z.any().nullable().optional().describe("层级字段的待选择"),
});

// Schema for GetTestcaseFieldConfig
export const GetTestcaseFieldConfigRequestSchema = z.object({
  organizationId: z.string().describe("组织ID"),
  testRepoId: z.string().describe("用例库唯一标识"),
});

export const GetTestcaseFieldConfigResponseSchema = z.array(WorkitemSimpleFiledSchema);

// Schema for TestStep
export const TestStepSchema = z.object({
  step: z.string().nullable().describe("测试步骤"),
  expected: z.string().nullable().describe("期望结果"),
});

// Schema for TestStepsDTO
export const TestStepsDTOSchema = z.object({
  contentType: z.enum(["TABLE", "TEXT"]).describe("步骤结构：TABLE为表格步骤，TEXT为文本步骤；TEXT的内容格式由stepContentFormat和expectedResultFormat分别指定"),
  stepContent: z.string().nullable().optional().describe("TEXT步骤内容，默认按纯文本处理，stepContentFormat=RICHTEXT时按HTML处理；与content同时传入时优先使用本字段"),
  stepContentFormat: z.enum(["TEXT", "RICHTEXT"]).optional().describe("仅用于TEXT步骤。请求省略时按TEXT处理：转义HTML并将换行转为段落；RICHTEXT保留HTML，必要时补充article容器。不支持MARKDOWN。响应返回实际存储格式，保存后为RICHTEXT，历史纯文本可为TEXT"),
  expectedResult: z.string().nullable().optional().describe("TEXT步骤的期望结果，默认按纯文本处理，expectedResultFormat=RICHTEXT时按HTML处理"),
  expectedResultFormat: z.enum(["TEXT", "RICHTEXT"]).optional().describe("仅用于TEXT步骤的期望结果。请求省略时按TEXT处理：转义HTML并将换行转为段落；RICHTEXT保留HTML，必要时补充article容器。不支持MARKDOWN。响应返回实际存储格式，保存后为RICHTEXT，历史纯文本可为TEXT"),
  content: z.array(TestStepSchema).nullable().optional().describe("当contentType为TABLE时，该字段描述了测试步骤的内容；当contentType为TEXT时，该字段为null"),
});

// Responses may contain null for legacy step types and for formats on TABLE steps.
// Keep these response allowances out of the create request's explicit field values.
export const TestStepsResponseSchema = TestStepsDTOSchema.extend({
  contentType: TestStepsDTOSchema.shape.contentType.nullable(),
  stepContentFormat: TestStepsDTOSchema.shape.stepContentFormat.nullable(),
  expectedResultFormat: TestStepsDTOSchema.shape.expectedResultFormat.nullable(),
});

// Schema for CreateTestcaseRequest
export const CreateTestcaseRequestSchema = z.object({
  organizationId: z.string().describe("组织ID"),
  testRepoId: z.string().describe("用例库唯一标识"),
  subject: z.string().min(0).max(256).optional().describe("标题"),
  assignedTo: z.string().optional().describe("负责人userId"),
  directoryId: z.string().optional().describe("目录id"),
  // 接受 null:响应侧 preCondition 本就是 nullable,调用方「先 get 再回传」时会原样带上 null。
  // 拒掉它会让整个创建失败(线上 schema 校验失败的头号来源),而语义上 null 与不传等价。
  preCondition: z.string().nullable().optional().describe("前置条件"),
  labels: z.array(z.string()).optional().describe("标签ids"),
  customFieldValues: z.record(z.any()).optional().describe("自定义字段值"),
  testSteps: TestStepsDTOSchema.nullable().optional().describe("测试步骤；null按未传处理。显式传入步骤时contentType必填，内容格式仅支持TEXT或RICHTEXT"),
});

export const CreateTestcaseResponseSchema = z.object({
  id: z.string().describe("id"),
});

// Schema for SearchTestcasesRequest
export const SearchTestcasesRequestSchema = z.object({
  organizationId: z.string().describe("组织ID"),
  testRepoId: z.string().describe("用例库唯一标识"),
  page: z.number().int().optional().default(1).describe("分页参数，第几页。受搜索引擎深翻页限制，page * perPage 不能超过 10000，超出会返回 400；需要遍历更多用例时请用 directoryId 或 conditions 缩小范围"),
  perPage: z.number().int().min(0).max(200).optional().default(20).describe("分页参数，每页大小。page * perPage 不能超过 10000，遍历大量用例时建议取 200 以减少翻页次数"),
  orderBy: z.enum(["gmtCreate", "name"]).optional().default("gmtCreate").describe("排序字段"),
  sort: z.enum(["desc", "asc"]).optional().default("desc").describe("排序方式"),
  directoryId: z.string().optional().describe("目录id"),
  conditions: z.string().optional().describe("过滤条件，是一个json串"),
});

// Schema for MiniUser
export const MiniUserSchema = z.object({
  id: z.string().describe("用户id"),
  name: z.string().describe("名称"),
});

// Schema for MiniLabel
export const MiniLabelSchema = z.object({
  id: z.string().describe("id"),
  name: z.string().describe("名称"),
  color: z.string().optional().describe("颜色"),
});

// Schema for MiniItemDTO
// 用例的 directory 等引用对象会返回 name: null,原先声明为必填 z.string()
// 导致 search_testcases 抛 ZodError(N.directory.name expected string,
// received null) —— 线上 7 天 48 次。
export const MiniItemDTOSchema = z.object({
  id: z.string().nullable().optional().describe("id"),
  name: z.string().nullable().optional().describe("名称"),
}).passthrough();

// Schema for FieldValue
export const FieldValueSchema = z.object({
  fieldId: z.string().describe("字段id"),
  fieldName: z.string().describe("字段名称"),
  fieldFormat: z.string().describe("字段类型"),
  values: z.array(z.object({
    identifier: z.string().describe("值的唯一标识"),
    displayValue: z.string().describe("显示的名称"),
  })).nullable().optional().describe("字段值"),
});

// Schema for TestcaseDTO
export const TestcaseDTOSchema = z.object({
  id: z.string().describe("id"),
  subject: z.string().describe("标题"),
  customCode: z.string().nullable().optional().describe("编号"),
  assignedTo: MiniUserSchema.nullable().optional().describe("负责人"),
  creator: MiniUserSchema.nullable().optional().describe("创建人"),
  modifier: MiniUserSchema.nullable().optional().describe("修改人"),
  directory: MiniItemDTOSchema.nullable().optional().describe("目录"),
  preCondition: z.string().nullable().optional().describe("前置条件内容"),
  preConditionFormat: z.enum(["RICHTEXT", "TEXT"]).nullable().optional().describe("前置条件内容格式"),
  labels: z.array(MiniLabelSchema).nullable().optional().describe("标签"),
  customFieldValues: z.array(FieldValueSchema).nullable().optional().describe("自定义字段值"),
  testSteps: TestStepsResponseSchema.nullable().optional().describe("测试步骤"),
  gmtCreate: z.union([z.string(), z.number()]).nullable().optional().describe("创建时间（时间戳或ISO字符串）"),
  gmtModified: z.union([z.string(), z.number()]).nullable().optional().describe("修改时间（时间戳或ISO字符串）"),
  testRepo: z.object({
    id: z.string().describe("id"),
    name: z.string().describe("名称"),
  }).nullable().optional().describe("测试用例库"),
});

export const SearchTestcasesResponseSchema = z.array(TestcaseDTOSchema);

// Schema for GetTestcase
export const GetTestcaseRequestSchema = z.object({
  organizationId: z.string().describe("组织ID"),
  testRepoId: z.string().describe("用例库唯一标识"),
  testcaseId: z.string().describe("用例唯一标识"),
});

export const GetTestcaseResponseSchema = TestcaseDTOSchema;

// UpdateTestCase accepts a flat partial update. Keep custom fields grouped
// at the MCP boundary to distinguish field IDs from tool parameters.
const updateFields = z.object({
  organizationId: idParam("组织ID，Region版可省略").optional(),
  testRepoId: idParam("用例库唯一标识").refine(id => id.trim().length > 0),
  testcaseId: idParam("用例唯一标识").refine(id => id.trim().length > 0),
  subject: z.string().refine(value => value.trim().length > 0).optional().describe("标题，不可为空"),
  assignedTo: idParam("负责人用户ID").optional(),
  labels: z.union([z.array(idParam("标签ID")), z.string()]).optional().describe("整体替换标签，传空数组可清空"),
  preCondition: z.string().optional().describe("前置条件，传空字符串可清空"),
  preConditionFormat: z.enum(["TEXT", "RICHTEXT"]).optional().describe("前置条件格式，需同时传入preCondition"),
  testSteps: TestStepsDTOSchema.strict().optional().describe("整体替换步骤，未传时保留原步骤"),
  customFieldValues: z.record(z.unknown()).optional().describe("以get_testcase_field_config返回的自定义字段ID为键"),
}).strict();

const reservedKeys = new Set([...Object.keys(updateFields.shape), "id", "directoryId"]);

export const UpdateTestcaseRequestSchema = updateFields.superRefine((params, ctx) => {
  const { organizationId, testRepoId, testcaseId, customFieldValues, ...fields } = params;
  const keys = Object.keys(customFieldValues ?? {});
  if (!Object.keys(fields).length && !keys.length) {
    ctx.addIssue({ code: "custom", message: "请至少指定一个需要更新的字段" });
  }
  if (params.preConditionFormat !== undefined && params.preCondition === undefined) {
    ctx.addIssue({ code: "custom", path: ["preConditionFormat"], message: "请同时指定前置条件" });
  }
  for (const key of keys) {
    if (!key.trim() || reservedKeys.has(key)) {
      ctx.addIssue({ code: "custom", path: ["customFieldValues", key], message: "请使用自定义字段ID" });
    }
  }
});

// Schema for DeleteTestcase
export const DeleteTestcaseRequestSchema = z.object({
  organizationId: z.string().describe("组织ID"),
  testRepoId: z.string().describe("用例库唯一标识"),
  testcaseId: z.string().describe("用例唯一标识"),
});

// DELETE 请求可能返回空响应（空字符串、空对象或 undefined）
export const DeleteTestcaseResponseSchema = z.union([
  z.object({}),
  z.string(),
  z.undefined(),
]).transform(() => ({}));

// Type exports
export type ListDirectoriesRequest = z.infer<typeof ListDirectoriesRequestSchema>;
export type ListDirectoriesResponse = z.infer<typeof ListDirectoriesResponseSchema>;
export type CreateTestcaseDirectoryRequest = z.infer<typeof CreateTestcaseDirectoryRequestSchema>;
export type CreateTestcaseDirectoryResponse = z.infer<typeof CreateTestcaseDirectoryResponseSchema>;
export type GetTestcaseFieldConfigRequest = z.infer<typeof GetTestcaseFieldConfigRequestSchema>;
export type GetTestcaseFieldConfigResponse = z.infer<typeof GetTestcaseFieldConfigResponseSchema>;
export type CreateTestcaseRequest = z.infer<typeof CreateTestcaseRequestSchema>;
export type CreateTestcaseResponse = z.infer<typeof CreateTestcaseResponseSchema>;
export type SearchTestcasesRequest = z.infer<typeof SearchTestcasesRequestSchema>;
export type SearchTestcasesResponse = z.infer<typeof SearchTestcasesResponseSchema>;
export type GetTestcaseRequest = z.infer<typeof GetTestcaseRequestSchema>;
export type GetTestcaseResponse = z.infer<typeof GetTestcaseResponseSchema>;
export type UpdateTestcaseRequest = z.infer<typeof UpdateTestcaseRequestSchema>;
export type DeleteTestcaseRequest = z.infer<typeof DeleteTestcaseRequestSchema>;
export type DeleteTestcaseResponse = z.infer<typeof DeleteTestcaseResponseSchema>;

/**
 * 获取测试用例目录列表
 */
export async function listDirectories(params: ListDirectoriesRequest): Promise<ListDirectoriesResponse> {
  const { organizationId, testRepoId } = params;
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/directories`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/directories`;
  const response = await yunxiaoRequest(url, { method: 'GET' });
  return ListDirectoriesResponseSchema.parse(response);
}

/**
 * 创建测试用例目录
 */
export async function createTestcaseDirectory(params: CreateTestcaseDirectoryRequest): Promise<CreateTestcaseDirectoryResponse> {
  const { organizationId, testRepoId, name, parentIdentifier } = params;
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/directories`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/directories`;
  const body: any = { name };
  if (parentIdentifier) {
    body.parentIdentifier = parentIdentifier;
  }
  const response = await yunxiaoRequest(url, { method: 'POST', body });
  return CreateTestcaseDirectoryResponseSchema.parse(response);
}

/**
 * 获取测试用例字段配置
 */
export async function getTestcaseFieldConfig(params: GetTestcaseFieldConfigRequest): Promise<GetTestcaseFieldConfigResponse> {
  const { organizationId, testRepoId } = params;
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/testcases/fields`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/testcases/fields`;
  const response = await yunxiaoRequest(url, { method: 'GET' });
  return GetTestcaseFieldConfigResponseSchema.parse(response);
}

/**
 * 创建测试用例
 */
export async function createTestcase(params: CreateTestcaseRequest): Promise<CreateTestcaseResponse> {
  const { organizationId, testRepoId, ...rest } = params;
  // 顶层 null 一律剔除而不是透传:入参允许 null(见 CreateTestcaseRequestSchema),
  // 但云效对 null 的容忍度不一,当作「没传」最稳。
  const body = Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== null));
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/testcases`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/testcases`;
  const response = await yunxiaoRequest(url, { method: 'POST', body });
  return CreateTestcaseResponseSchema.parse(response);
}

/**
 * 搜索测试用例
 */
export async function searchTestcases(params: SearchTestcasesRequest): Promise<SearchTestcasesResponse> {
  const { organizationId, testRepoId, ...body } = params;
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/testcases:search`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/testcases:search`;
  const response = await yunxiaoRequest(url, { method: 'POST', body });
  return SearchTestcasesResponseSchema.parse(response);
}

/**
 * 获取测试用例信息
 */
export async function getTestcase(params: GetTestcaseRequest): Promise<GetTestcaseResponse> {
  const { organizationId, testRepoId, testcaseId } = params;
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/testcases/${testcaseId}`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/testcases/${testcaseId}`;
  const response = await yunxiaoRequest(url, { method: 'GET' });
  return GetTestcaseResponseSchema.parse(response);
}

/**
 * 更新测试用例。仅发送显式指定的字段，保留空字符串和空数组的清空语义。
 */
export async function updateTestcase(params: UpdateTestcaseRequest): Promise<{ success: true }> {
  const { organizationId, testRepoId, testcaseId, customFieldValues, ...fields } = params;
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/testcases/${testcaseId}`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/testcases/${testcaseId}`;
  // The API returns no body on success. yunxiaoRequest throws for non-2xx responses.
  await yunxiaoRequest(url, { method: 'PUT', body: { ...customFieldValues, ...fields } });
  return { success: true };
}

/**
 * 删除测试用例
 */
export async function deleteTestcase(params: DeleteTestcaseRequest): Promise<DeleteTestcaseResponse> {
  const { organizationId, testRepoId, testcaseId } = params;
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/testcases/${testcaseId}`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/testcases/${testcaseId}`;
  const response = await yunxiaoRequest(url, { method: 'DELETE' });
  return DeleteTestcaseResponseSchema.parse(response);
}

// ============ Testcase Comments ============

export const CommentDTOSchema = z.object({
  id: z.string().optional().describe("评论id"),
  content: z.string().optional().describe("评论内容"),
  contentFormat: z.string().optional().describe("内容格式，RICHTEXT 或 MARKDOWN"),
  parentId: z.string().nullable().optional().describe("父评论id"),
  top: z.boolean().optional().describe("是否置顶"),
  topTime: z.string().nullable().optional().describe("置顶时间"),
  gmtCreate: z.union([z.string(), z.number()]).nullable().optional().describe("创建时间"),
  gmtModified: z.union([z.string(), z.number()]).nullable().optional().describe("修改时间"),
  user: MiniUserSchema.optional().describe("评论人"),
});

export const ListTestcaseCommentsRequestSchema = z.object({
  organizationId: z.string().describe("组织ID"),
  testRepoId: z.string().describe("用例库唯一标识"),
  id: z.string().describe("用例唯一标识"),
});

export const CreateTestcaseCommentRequestSchema = z.object({
  organizationId: z.string().describe("组织ID"),
  testRepoId: z.string().describe("用例库唯一标识"),
  id: z.string().describe("用例唯一标识"),
  content: z.string().describe("评论内容"),
  parentId: z.string().optional().describe("父评论的ID，用于回复评论"),
  operatorId: z.string().optional().describe("操作者的userId"),
});

export type ListTestcaseCommentsRequest = z.infer<typeof ListTestcaseCommentsRequestSchema>;
export type CreateTestcaseCommentRequest = z.infer<typeof CreateTestcaseCommentRequestSchema>;

export async function listTestcaseComments(params: ListTestcaseCommentsRequest) {
  const { organizationId, testRepoId, id } = params;
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/testcases/${id}/comments`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/testcases/${id}/comments`;
  const response = await yunxiaoRequest(url, { method: 'GET' });
  return z.array(CommentDTOSchema).parse(response);
}

export async function createTestcaseComment(params: CreateTestcaseCommentRequest) {
  const { organizationId, testRepoId, id, content, parentId, operatorId } = params;
  const finalOrgId = await resolveOrganizationId(organizationId);
  const url = isRegionEdition()
    ? `/oapi/v1/testhub/testRepos/${testRepoId}/testcases/${id}/comments`
    : `/oapi/v1/testhub/organizations/${finalOrgId}/testRepos/${testRepoId}/testcases/${id}/comments`;
  const body: Record<string, any> = { content };
  if (parentId) body.parentId = parentId;
  if (operatorId) body.operatorId = operatorId;
  const response = await yunxiaoRequest(url, { method: 'POST', body });
  return z.object({ id: z.string().describe("评论id") }).parse(response);
}

