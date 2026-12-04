import { z } from 'zod';
import { toInputSchema } from '../common/inputSchema.js';
import * as types from '../common/types.js';
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS, DESTRUCTIVE_ANNOTATIONS } from '../common/toolAnnotations.js';

export const getTagTools = () => [
  {
    name: "create_tag",
    description: "[Tag Management] Create a tag",
    inputSchema: toInputSchema(types.CreateTagSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "create_tag_group",
    description: "[Tag Management] Create a tag group",
    inputSchema: toInputSchema(types.CreateTagGroupSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "list_tag_groups",
    description: "[Tag Management] Get a list of tag groups",
    inputSchema: toInputSchema(types.BaseTagSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "delete_tag_group",
    description: "[Tag Management] Delete a tag group",
    inputSchema: toInputSchema(types.DeleteTagGroupSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: "update_tag_group",
    description: "[Tag Management] Update a tag group",
    inputSchema: toInputSchema(types.UpdateTagGroupSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "get_tag_group",
    description: "[Tag Management] Get a tag group",
    inputSchema: toInputSchema(types.GetTagGroupSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "delete_tag",
    description: "[Tag Management] Delete a tag",
    inputSchema: toInputSchema(types.DeleteTagSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: "update_tag",
    description: "[Tag Management] Update a tag",
    inputSchema: toInputSchema(types.UpdateTagSchema),
    annotations: WRITE_ANNOTATIONS,
  },
];