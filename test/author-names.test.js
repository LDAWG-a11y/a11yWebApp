const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const { fromJS } = require('immutable');

function createControl(hits = []) {
  const listeners = new Set();
  let widget;
  const CMS = {
    getWidget: () => ({ control: class {} }),
    registerWidget: config => { widget = config; },
    registerEventListener: ({ handler }) => listeners.add(handler),
    removeEventListener: ({ handler }) => listeners.delete(handler),
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/admin/author-names.js'), 'utf8'), { CMS });
  const control = new widget.controlComponent();
  let queries = 0;
  let cleared = false;
  control.props = {
    forID: 'name-field',
    clearSearch: () => { cleared = true; },
    query: async (...args) => {
      assert.ok(cleared, 'clear cached results before querying');
      assert.deepEqual(JSON.parse(JSON.stringify(args)), ['name-field', 'authors', ['key'], '']);
      queries++;
      return { payload: { hits } };
    },
  };
  const entry = (data = {}, metadata = {}) => fromJS({
    collection: 'authors',
    newRecord: true,
    data: { name: { first: 'John', last: 'Smith' }, ...data },
    ...metadata,
  });
  return { control, entry, listeners, queries: () => queries };
}

test('new authors receive the first available case-insensitive numbered username', async () => {
  const { control, entry } = createControl([
    { data: { key: 'JSmith' }, slug: 'jsmith' },
    { data: { key: 'jsmith1' }, slug: 'john-smith' },
    { data: { key: 'jsmith3' }, slug: 'john-smith-3' },
  ]);
  assert.equal((await control.assignUsername({ entry: entry() })).get('key'), 'jsmith2');
  assert.equal((await control.assignUsername({ entry: entry({ key: 'copied-key' }) })).get('key'), 'jsmith2');
  const available = createControl();
  assert.equal((await available.control.assignUsername({ entry: available.entry() })).get('key'), 'jsmith');
});

test('names normalize accents, punctuation and spacing without excluding non-Latin names', async () => {
  const { control, entry } = createControl();
  for (const [first, last, expected] of [
    [' Jos\u00e9 ', " O'Neill-Smith ", 'joneillsmith'],
    ['Jane', 'van Dyke', 'jvandyke'],
    ['\u674e', '\u738b', '\u674e\u738b'],
  ]) {
    const data = await control.assignUsername({ entry: entry({ name: { first, last } }) });
    assert.equal(data.get('key'), expected);
  }
  await assert.rejects(control.assignUsername({ entry: entry({ name: { first: '---', last: 'Smith' } }) }), /Enter a first and last name/);
});

test('existing usernames and unrelated collections are untouched', async () => {
  const { control, entry, queries } = createControl();
  assert.equal(await control.assignUsername({ entry: entry({ key: 'existing-id' }, { newRecord: false }) }), undefined);
  assert.equal(await control.assignUsername({ entry: entry({}, { collection: 'guides' }) }), undefined);
  assert.equal(queries(), 0);
  await assert.rejects(control.assignUsername({ entry: entry({}, { newRecord: false }) }), /missing a username/);
});

test('username checks reserve published file slugs and fail explicitly if lookup fails', async () => {
  const { control, entry } = createControl([{ data: { key: 'legacy-id' }, slug: 'jsmith' }]);
  assert.equal((await control.assignUsername({ entry: entry() })).get('key'), 'jsmith1');
  control.props.query = async () => ({ payload: new Error('Network failed') });
  await assert.rejects(control.assignUsername({ entry: entry() }), /Could not check/);
  control.props.query = async () => { throw new Error('Network failed'); };
  await assert.rejects(control.assignUsername({ entry: entry() }), /Network failed/);
  control.props.query = async () => ({ payload: { hits: [{ data: {} }] } });
  await assert.rejects(control.assignUsername({ entry: entry() }), /missing a valid username/);
});

test('only the mounted name widget handles author saves', () => {
  const { control, listeners } = createControl();
  control.componentDidMount();
  assert.deepEqual([...listeners], [control.assignUsername]);
  control.componentWillUnmount();
  assert.equal(listeners.size, 0);
});
