import { toInputSchema } from '../common/inputSchema.js';
import * as types from '../common/types.js';
import { READ_ONLY_ANNOTATIONS } from '../common/toolAnnotations.js';

export const getPackageManagementTools = () => [
  // Package Repository Operations
  {
    name: "list_package_repositories",
    description: "[Packages Management] List package repositories in an organization with filtering options",
    inputSchema: toInputSchema(types.ListPackageRepositoriesSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  
  // Package Artifact Operations
  {
    name: "list_artifacts",
    description: "[Packages Management] List artifacts in a package repository with filtering options",
    inputSchema: toInputSchema(types.ListArtifactsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_artifact",
    description: "[Packages Management] Get information about a single artifact in a package repository",
    inputSchema: toInputSchema(types.GetArtifactSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
];