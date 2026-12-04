import { z } from 'zod';
import { toInputSchema } from '../common/inputSchema.js';
import * as types from '../common/types.js';
import { READ_ONLY_ANNOTATIONS, DESTRUCTIVE_ANNOTATIONS } from '../common/toolAnnotations.js';

export const getVMDeployOrderTools = () => [
  {
    name: "stop_vm_deploy_order",
    description: "[VM Deploy Order Management] Stop VM deploy order",
    inputSchema: toInputSchema(types.StopVMDeployOrderSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: "skip_vm_deploy_machine",
    description: "[VM Deploy Order Management] Skip VM deploy machine",
    inputSchema: toInputSchema(types.SkipVMDeployMachineSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: "retry_vm_deploy_machine",
    description: "[VM Deploy Order Management] Retry VM deploy machine",
    inputSchema: toInputSchema(types.RetryVMDeployMachineSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: "resume_vm_deploy_order",
    description: "[VM Deploy Order Management] Resume VM deploy order",
    inputSchema: toInputSchema(types.ResumeVMDeployOrderSchema),
    annotations: DESTRUCTIVE_ANNOTATIONS,
  },
  {
    name: "get_vm_deploy_order",
    description: "[VM Deploy Order Management] Get VM deploy order details",
    inputSchema: toInputSchema(types.GetVMDeployOrderSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_vm_deploy_machine_log",
    description: "[VM Deploy Order Management] Get VM deploy machine log",
    inputSchema: toInputSchema(types.GetVMDeployMachineLogSchema),
    annotations: READ_ONLY_ANNOTATIONS,
  },
];