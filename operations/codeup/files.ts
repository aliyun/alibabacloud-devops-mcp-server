import { z } from "zod";
import { yunxiaoRequest, buildUrl, handleRepositoryIdEncoding, isRegionEdition } from "../../common/utils.js";
import { resolveOrganizationId } from "../organization/organization.js";
import { 
  FileContentSchema, 
  CreateFileResponseSchema, 
  DeleteFileResponseSchema,
  FileInfoSchema
} from "./types.js";

// Accept either a repository-relative path or the entire path encoded once,
// as documented by the MCP tools. Paths with literal separators are raw.
function relativeFilePath(filePath: string): string {
  let path = filePath;
  if (!path.includes("/") && path.includes("%")) {
    try {
      path = decodeURIComponent(path);
    } catch (error) {
      // A raw filename such as "100%.txt" contains no valid URI escape.
      if (!(error instanceof URIError)) throw error;
    }
  }
  return path.replace(/^\/+/, "");
}

/**
 * 查询文件内容
 * @param organizationId
 * @param repositoryId
 * @param filePath
 * @param ref
 */
export async function getFileBlobsFunc(
  organizationId: string | undefined,
  repositoryId: string,
  filePath: string,
  ref: string
): Promise<z.infer<typeof FileContentSchema>> {
  const finalOrgId = await resolveOrganizationId(organizationId);
  const encodedRepoId = handleRepositoryIdEncoding(repositoryId);
  const encodedFilePath = encodeURIComponent(relativeFilePath(filePath));
  const baseUrl = isRegionEdition()
    ? `/oapi/v1/codeup/repositories/${encodedRepoId}/files/${encodedFilePath}`
    : `/oapi/v1/codeup/organizations/${finalOrgId}/repositories/${encodedRepoId}/files/${encodedFilePath}`;
  
  // 构建查询参数
  const queryParams: Record<string, string | number | undefined> = {
    ref: ref
  };

  // 使用buildUrl函数构建包含查询参数的URL
  const url = buildUrl(baseUrl, queryParams);

  const response = await yunxiaoRequest(url, {
    method: "GET",
  });

  return FileContentSchema.parse(response);
}

/**
 * 创建文件
 * @param organizationId
 * @param repositoryId
 * @param filePath
 * @param content
 * @param commitMessage
 * @param branch
 * @param encoding
 */
export async function createFileFunc(
  organizationId: string | undefined,
  repositoryId: string,
  filePath: string,
  content: string,
  commitMessage: string,
  branch: string,
  encoding?: string
): Promise<z.infer<typeof CreateFileResponseSchema>> {
  const finalOrgId = await resolveOrganizationId(organizationId);
  const encodedRepoId = handleRepositoryIdEncoding(repositoryId);
  const url = isRegionEdition()
    ? `/oapi/v1/codeup/repositories/${encodedRepoId}/files`
    : `/oapi/v1/codeup/organizations/${finalOrgId}/repositories/${encodedRepoId}/files`;

  const body = {
    branch: branch,
    filePath: relativeFilePath(filePath),
    content: content,
    commitMessage: commitMessage,
    encoding: encoding || "text"  // 默认使用text编码
  };

  const response = await yunxiaoRequest(url, {
    method: "POST",
    body: body
  });

  return CreateFileResponseSchema.parse(response);
}

/**
 * 更新文件内容
 * @param organizationId
 * @param repositoryId
 * @param filePath
 * @param content
 * @param commitMessage
 * @param branch
 * @param encoding
 */
export async function updateFileFunc(
  organizationId: string | undefined,
  repositoryId: string,
  filePath: string,
  content: string,
  commitMessage: string,
  branch: string,
  encoding?: string
): Promise<z.infer<typeof CreateFileResponseSchema>> {
  const finalOrgId = await resolveOrganizationId(organizationId);
  const encodedRepoId = handleRepositoryIdEncoding(repositoryId);
  const encodedFilePath = encodeURIComponent(relativeFilePath(filePath));
  const url = isRegionEdition()
    ? `/oapi/v1/codeup/repositories/${encodedRepoId}/files/${encodedFilePath}`
    : `/oapi/v1/codeup/organizations/${finalOrgId}/repositories/${encodedRepoId}/files/${encodedFilePath}`;

  const body = {
    branch: branch,
    commitMessage: commitMessage,
    content: content,
    encoding: encoding || "text"  // 默认使用text编码
  };

  const response = await yunxiaoRequest(url, {
    method: "PUT",
    body: body
  });

  return CreateFileResponseSchema.parse(response);
}

/**
 * 删除文件
 * @param organizationId
 * @param repositoryId
 * @param filePath
 * @param commitMessage
 * @param branch
 */
export async function deleteFileFunc(
  organizationId: string | undefined,
  repositoryId: string,
  filePath: string,
  commitMessage: string,
  branch: string
): Promise<z.infer<typeof DeleteFileResponseSchema>> {
  const finalOrgId = await resolveOrganizationId(organizationId);
  const encodedRepoId = handleRepositoryIdEncoding(repositoryId);
  const encodedFilePath = encodeURIComponent(relativeFilePath(filePath));
  const baseUrl = isRegionEdition()
    ? `/oapi/v1/codeup/repositories/${encodedRepoId}/files/${encodedFilePath}`
    : `/oapi/v1/codeup/organizations/${finalOrgId}/repositories/${encodedRepoId}/files/${encodedFilePath}`;
  
  // 构建查询参数
  const queryParams: Record<string, string | number | undefined> = {
    branch: branch,
    commitMessage: commitMessage
  };

  // 使用buildUrl函数构建包含查询参数的URL
  const url = buildUrl(baseUrl, queryParams);

  const response = await yunxiaoRequest(url, {
    method: "DELETE",
  });

  return DeleteFileResponseSchema.parse(response);
}

/**
 * 查询文件树
 * @param organizationId
 * @param repositoryId
 * @param path
 * @param ref
 * @param type
 */
export async function listFilesFunc(
  organizationId: string | undefined,
  repositoryId: string,
  path?: string,
  ref?: string,
  type?: string // Possible values: DIRECT, RECURSIVE, FLATTEN
): Promise<z.infer<typeof FileInfoSchema>[]> {
  const finalOrgId = await resolveOrganizationId(organizationId);
  const encodedRepoId = handleRepositoryIdEncoding(repositoryId);
  const baseUrl = isRegionEdition()
    ? `/oapi/v1/codeup/repositories/${encodedRepoId}/files/tree`
    : `/oapi/v1/codeup/organizations/${finalOrgId}/repositories/${encodedRepoId}/files/tree`;
  
  // 构建查询参数
  const queryParams: Record<string, string | number | undefined> = {};
  
  if (path) {
    queryParams.path = path;
  }
  
  if (ref) {
    queryParams.ref = ref;
  }
  
  if (type) {
    queryParams.type = type;
  }

  // 使用buildUrl函数构建包含查询参数的URL
  const url = buildUrl(baseUrl, queryParams);

  const response = await yunxiaoRequest(url, {
    method: "GET",
  });

  // 确保响应是数组
  if (!Array.isArray(response)) {
    return [];
  }

  // 解析每个文件信息对象
  return response.map(fileInfo => FileInfoSchema.parse(fileInfo));
} 
