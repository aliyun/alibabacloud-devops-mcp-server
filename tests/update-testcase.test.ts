import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, it } from 'node:test';
import { runWithAuth } from '../common/utils.js';
import { handleTestManagementTools } from '../tool-handlers/test-management.js';
import { getTestManagementTools } from '../tool-registry/test-management.js';

let server: http.Server;
let apiBaseUrl: string;
const requests: { method?: string; url?: string; body: unknown }[] = [];

before(async () => {
  server = http.createServer((req, res) => {
    let text = '';
    req.setEncoding('utf8');
    req.on('data', chunk => { text += chunk; });
    req.on('end', () => {
      requests.push({ method: req.method, url: req.url, body: JSON.parse(text) });
      res.writeHead(req.url?.endsWith('/missing') ? 404 : 204);
      res.end();
    });
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  apiBaseUrl = `http://127.0.0.1:${address.port}`;
});
after(() => new Promise<void>((resolve, reject) => server.close(err => err ? reject(err) : resolve())));

function update(fields: Record<string, unknown>) {
  return runWithAuth({ token: 'test-token', apiBaseUrl }, () =>
    handleTestManagementTools({ params: {
      name: 'update_testcase', arguments: { testRepoId: 12, testcaseId: 34, ...fields },
    } }),
  );
}

it('advertises update_testcase in test management', () => {
  const tool = getTestManagementTools().find(t => t.name === 'update_testcase');
  assert.ok(tool);
  assert.deepEqual(tool.inputSchema.required, ['testRepoId', 'testcaseId']);
});

for (const edition of ['central', 'region']) {
  it(`${edition}: sends partial updates without replacing unrelated fields`, async t => {
    const previous = process.env.YUNXIAO_EDITION;
    process.env.YUNXIAO_EDITION = edition;
    t.after(() => {
      if (previous === undefined) delete process.env.YUNXIAO_EDITION;
      else process.env.YUNXIAO_EDITION = previous;
    });
    const org = edition === 'central' ? { organizationId: 8 } : {};
    const url = `/oapi/v1/testhub${edition === 'central' ? '/organizations/8' : ''}/testRepos/12/testcases/34`;
    const result = await update({ ...org, preCondition: '', labels: [], customFieldValues: { priorityId: 'P1' } });
    assert.ok(result);
    assert.deepEqual(JSON.parse(result.content[0].text), { success: true });
    assert.deepEqual(requests.at(-1), { method: 'PUT', url, body: { preCondition: '', labels: [], priorityId: 'P1' } });
    for (const testSteps of [
      { contentType: 'TEXT', stepContent: '<p>登录</p>', stepContentFormat: 'RICHTEXT' },
      { contentType: 'TABLE', content: [{ step: '登录', expected: '首页' }] },
    ]) {
      await update({ ...org, testSteps });
      assert.deepEqual(requests.at(-1), { method: 'PUT', url, body: { testSteps } });
    }
    await assert.rejects(update({ ...org, testcaseId: 'missing', subject: '更新' }));
  });
}

it('rejects invalid or empty edits before making a request', async () => {
  const before = requests.length;
  for (const fields of [
    {}, { subject: ' ' }, { directoryId: 'x' }, { preConditionFormat: 'TEXT' },
    { testcaseId: '', subject: '标题' }, { testRepoId: ' ', subject: '标题' },
    { customFieldValues: {} }, { customFieldValues: { directoryId: 'x' } },
    { customFieldValues: { subject: 'duplicate' } }, { testSteps: { contentType: 'MARKDOWN' } },
  ]) {
    await assert.rejects(update({ organizationId: 'org', ...fields }));
  }
  assert.equal(requests.length, before);
});
