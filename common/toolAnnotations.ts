import type { ToolAnnotations } from "./toolsets.js";

/**
 * MCP ToolAnnotations 预设，供所有 tool-registry/*.ts 统一引用。
 *
 * - READ_ONLY_ANNOTATIONS: 纯只读查询或本地 dry-run（如 generate_pipeline_yaml），
 *   不修改云效状态；同时显式标明 destructiveHint: false，避免未先检查 readOnlyHint 的
 *   客户端按 MCP 默认值（destructiveHint 默认为 true）误判为高危操作。
 * - WRITE_ANNOTATIONS: 新增资源或可逆的轻量修改（创建工作项/评论/分支/MR、修改标题等），
 *   不删除数据、不整份覆盖关键配置、不触发部署或终止执行。
 * - DESTRUCTIVE_ANNOTATIONS: 删除资源、不可逆合并/终止/取消/跳过/拒绝、权限转让、
 *   整份覆盖文件/流水线/编排/变量组/标签绑定，或触发/操控流水线与环境部署。
 */
export const READ_ONLY_ANNOTATIONS: ToolAnnotations = Object.freeze({
  readOnlyHint: true,
  destructiveHint: false,
});

export const WRITE_ANNOTATIONS: ToolAnnotations = Object.freeze({
  readOnlyHint: false,
  destructiveHint: false,
});

export const DESTRUCTIVE_ANNOTATIONS: ToolAnnotations = Object.freeze({
  readOnlyHint: false,
  destructiveHint: true,
});
