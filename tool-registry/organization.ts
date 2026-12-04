import { z } from 'zod';
import { toInputSchema } from '../common/inputSchema.js';
import * as types from '../common/types.js';
import { READ_ONLY_ANNOTATIONS } from '../common/toolAnnotations.js';

export const getOrganizationTools = () => [
  {
    name: "get_current_organization_info",
    description: "Get information about the current user and organization based on the token. In the absence of an explicitly specified organization ID, this result will take precedence.",
    inputSchema: toInputSchema(z.object({})),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_user_organizations",
    description: "Get the list of organizations the current user belongs to",
    inputSchema: toInputSchema(z.object({})),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_current_user",
    description: "Get information about the current user based on the token. In the absence of an explicitly specified user ID, this result will take precedence.",
    inputSchema: toInputSchema(z.object({})),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_organization_departments",
    description: "Get the list of departments in an organization",
    inputSchema: toInputSchema(types.GetOrganizationDepartmentsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_organization_department_info",
    description: "Get information about a department in an organization",
    inputSchema: toInputSchema(types.GetOrganizationDepartmentInfoSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_organization_department_ancestors",
    description: "Get the ancestors of a department in an organization",
    inputSchema: toInputSchema(types.GetOrganizationDepartmentAncestorsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_organization_members",
    description: "list user members in an organization",
    inputSchema: toInputSchema(types.GetOrganizationMembersSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_organization_member_info",
    description: "Get information about a member in an organization",
    inputSchema: toInputSchema(types.GetOrganizationMemberInfoSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_organization_member_info_by_user_id",
    description: "Get information about a member in an organization by user ID",
    inputSchema: toInputSchema(types.GetOrganizationMemberByUserIdInfoSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "search_organization_members",
    description: "[Organization Management] Search for organization members",
    inputSchema: toInputSchema(types.SearchOrganizationMembersSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_organization_roles",
    description: "[Organization Management] List organization roles",
    inputSchema: toInputSchema(types.ListOrganizationRolesSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_organization_role",
    description: "[Organization Management] Get information about an organization role",
    inputSchema: toInputSchema(types.GetOrganizationRoleSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
];