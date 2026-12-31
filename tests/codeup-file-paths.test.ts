import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, it } from 'node:test';
import { runWithAuth } from '../common/utils.js';
import { handleCodeManagementTools } from '../tool-handlers/code-management.js';

const calls: { method: string; url: URL; body: any }[] = [];
let apiBaseUrl: string;
const server = http.createServer((req, res) => {
  let text = '';
  req.setEncoding('utf8');
  req.on('data', chunk => { text += chunk; });
  req.on('end', () => {
    const url = new URL(req.url!, apiBaseUrl);
    calls.push({ method: req.method!, url, body: text ? JSON.parse(text) : undefined });
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(url.pathname.endsWith('/files/tree') ? '[]' : '{}');
  });
});
before(async () => {
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  apiBaseUrl = `http://127.0.0.1:${address.port}`;
});
after(() => new Promise<void>((resolve, reject) => server.close(err => err ? reject(err) : resolve())));

for (const edition of ['central', 'region']) {
  it(`${edition}: create, read, update and delete address the same file`, async t => {
    const previous = process.env.YUNXIAO_EDITION;
    process.env.YUNXIAO_EDITION = edition;
    t.after(() => {
      if (previous === undefined) delete process.env.YUNXIAO_EDITION;
      else process.env.YUNXIAO_EDITION = previous;
    });
    await runWithAuth({ token: 'fixture', apiBaseUrl }, async () => {
      const api = '/oapi/v1/codeup' + (edition === 'central' ? '/organizations/o' : '');
      for (const [repo, input, relative] of [
        ['42', '文档/例 子.md', '文档/例 子.md'],
        ['o/group/repo', '/src/数据#.txt', 'src/数据#.txt'],
        ['o%2Fgroup%2Frepo', encodeURIComponent('一/二/三.md'), '一/二/三.md'],
        ['42', 'a+b #1?.txt', 'a+b #1?.txt'],
        ['42', '100%.txt', '100%.txt'],
        ['42', 'literal%252Fname', 'literal%2Fname'],
      ]) {
        const root = `${api}/repositories/${encodeURIComponent(decodeURIComponent(repo))}/files`;
        const args = { organizationId: 'o', repositoryId: repo, filePath: input,
          content: '文件内容', branch: 'dev', commitMessage: '更新文件', ref: 'dev' };
        for (const [name, method] of [
          ['create_file', 'POST'], ['get_file_blobs', 'GET'],
          ['update_file', 'PUT'], ['delete_file', 'DELETE'],
        ]) {
          const result = await handleCodeManagementTools({ params: { name, arguments: args } });
          assert.ok(result);
          const call = calls.at(-1)!;
          assert.equal(call.method, method);
          if (method === 'POST') {
            assert.equal(call.url.pathname, root);
            assert.equal(call.body.filePath, relative);
            assert.equal(call.body.content, args.content);
          } else {
            assert.equal(call.url.pathname, root + '/' + encodeURIComponent(relative));
          }
        }
        await handleCodeManagementTools({ params: {
          name: 'list_files', arguments: { ...args, path: '文档/例 子' },
        } });
        const listing = calls.at(-1)!;
        assert.equal(listing.url.pathname, root + '/tree');
        assert.equal(listing.url.searchParams.get('path'), '文档/例 子');
      }
    });
  });
}
