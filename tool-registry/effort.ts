import { toInputSchema } from '../common/inputSchema.js';
import {
  ListCurrentUserEffortRecordsSchema,
  ListEffortRecordsSchema,
  CreateEffortRecordSchema,
  ListEstimatedEffortsSchema,
  CreateEstimatedEffortSchema,
  UpdateEffortRecordSchema,
  UpdateEstimatedEffortSchema
} from "../common/types.js";
import { READ_ONLY_ANNOTATIONS, WRITE_ANNOTATIONS } from '../common/toolAnnotations.js';

export const getEffortTools = () => [
  {
    name: "list_current_user_effort_records",
    description: "[Project Management] 获取用户的实际工时明细，结束时间和开始时间的间隔不能大于6个月",
    inputSchema: toInputSchema(ListCurrentUserEffortRecordsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_effort_records",
    description: "[Project Management] 获取实际工时明细",
    inputSchema: toInputSchema(ListEffortRecordsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "create_effort_record",
    description: "[Project Management] 登记实际工时。云效中实际工时（fieldId 101587）为受控字段，不能通过 update_work_item 的 customFieldValues 修改，必须调用本工具。",
    inputSchema: toInputSchema(CreateEffortRecordSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "list_estimated_efforts",
    description: "[Project Management] 获取预计工时明细",
    inputSchema: toInputSchema(ListEstimatedEffortsSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "create_estimated_effort",
    description: "[Project Management] 登记预计工时。云效中预计工时（fieldId 101586）为受控字段，不能通过 update_work_item 的 customFieldValues 修改，必须调用本工具。",
    inputSchema: toInputSchema(CreateEstimatedEffortSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "update_effort_record",
    description: "[Project Management] 更新已登记的实际工时（云效实际工时受控字段，不能走 update_work_item.customFieldValues）。",
    inputSchema: toInputSchema(UpdateEffortRecordSchema),
    annotations: WRITE_ANNOTATIONS,
  },
  {
    name: "update_estimated_effort",
    description: "[Project Management] 更新已登记的预计工时（云效预计工时受控字段，不能走 update_work_item.customFieldValues）。",
    inputSchema: toInputSchema(UpdateEstimatedEffortSchema),
    annotations: WRITE_ANNOTATIONS,
  }
];