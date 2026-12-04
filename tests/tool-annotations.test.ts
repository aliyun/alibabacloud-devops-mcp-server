import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { defaultToolsetManager } from '../common/toolsetManager.js';
import { getTagTools } from '../tool-registry/tag.js';
import { getAppStackReleaseWorkflowTools } from '../tool-registry/appstack-release-workflows.js';

describe('MCP tool annotations', () => {
  const activeTools = defaultToolsetManager.getAllTools();
  const dormantTools = [...getTagTools(), ...getAppStackReleaseWorkflowTools()];
  const allRegistryTools = [...activeTools, ...dormantTools];

  it('defines explicit boolean readOnlyHint and destructiveHint on every tool', () => {
    assert.equal(activeTools.length, 203);
    assert.equal(dormantTools.length, 12);

    for (const tool of allRegistryTools) {
      assert.ok(tool.annotations, `${tool.name} is missing annotations`);
      assert.equal(
        typeof tool.annotations.readOnlyHint,
        'boolean',
        `${tool.name}.annotations.readOnlyHint must be a boolean`,
      );
      assert.equal(
        typeof tool.annotations.destructiveHint,
        'boolean',
        `${tool.name}.annotations.destructiveHint must be a boolean`,
      );
    }
  });

  it('never marks a tool as both readOnlyHint: true and destructiveHint: true', () => {
    for (const tool of allRegistryTools) {
      assert.ok(
        !(tool.annotations?.readOnlyHint === true && tool.annotations?.destructiveHint === true),
        `${tool.name} cannot be both read-only and destructive`,
      );
    }
  });

  it('classifies representative read-only, write, and destructive tools accurately', () => {
    const byName = new Map(activeTools.map((t) => [t.name, t]));

    const expectedReadOnly = [
      'get_current_user',
      'list_branches',
      'compare',
      'search_workitems',
      'smart_list_pipelines',
      'generate_pipeline_yaml',
      'find_task_operation_log',
      'get_artifact',
      'search_testcases',
    ];
    for (const name of expectedReadOnly) {
      assert.deepEqual(
        byName.get(name)?.annotations,
        { readOnlyHint: true, destructiveHint: false },
        `${name} should be read-only`,
      );
    }

    const expectedWrite = [
      'create_branch',
      'create_file',
      'create_work_item',
      'update_work_item',
      'review_change_request',
      'create_pipeline_from_description',
      'create_testcase',
      'add_host_list_to_host_group',
    ];
    for (const name of expectedWrite) {
      assert.deepEqual(
        byName.get(name)?.annotations,
        { readOnlyHint: false, destructiveHint: false },
        `${name} should be non-destructive write`,
      );
    }

    const expectedDestructive = [
      'delete_branch',
      'delete_file',
      'update_file',
      'merge_change_request',
      'delete_work_item',
      'delete_workitem_relation_record',
      'delete_workitem_testcase_relation',
      'delete_version',
      'delete_testcase',
      'create_pipeline_run',
      'stop_pipeline_job_run',
      'pass_pipeline_validate',
      'refuse_pipeline_validate',
      'update_pipeline',
      'update_resource_owner',
      'delete_resource_member',
      'stop_vm_deploy_order',
      'create_change_order',
      'execute_job_action',
      'update_app_orchestration',
      'delete_app_orchestration',
      'update_app_tag_bind',
      'update_variable_group',
      'update_global_var',
      'update_flow_variable_group',
      'cancel_appstack_change_request',
      'close_appstack_change_request',
      'execute_app_release_stage',
      'cancel_app_release_stage_execution',
    ];
    for (const name of expectedDestructive) {
      assert.deepEqual(
        byName.get(name)?.annotations,
        { readOnlyHint: false, destructiveHint: true },
        `${name} should be destructive`,
      );
    }
  });

  it('keeps tools.json snapshot in sync with tool-registry annotations', () => {
    const toolsJsonUrl = new URL('../../tools.json', import.meta.url);
    const snapshot = JSON.parse(readFileSync(toolsJsonUrl, 'utf-8')) as {
      total: number;
      tools: Array<{ name: string; annotations?: Record<string, unknown> }>;
    };

    assert.equal(snapshot.total, activeTools.length);
    assert.equal(snapshot.tools.length, activeTools.length);

    const snapshotMap = new Map(snapshot.tools.map((t) => [t.name, t.annotations]));
    for (const tool of activeTools) {
      assert.deepEqual(
        snapshotMap.get(tool.name),
        tool.annotations,
        `tools.json annotations out of sync for ${tool.name}`,
      );
    }
  });
});
