const {test} = require('node:test');
const assert = require('node:assert/strict');
const server = require('./server');
test('health and homepage', async () => {
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  try {
    const url = `http://127.0.0.1:${server.address().port}`;
    const health = await fetch(url+'/health');
    assert.equal(health.status,200);
    assert.equal((await health.json()).status,'ok');
    assert.match(await (await fetch(url)).text(), /Deployment successful/);
    assert.equal((await fetch(url+'/missing')).status,404);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
