const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const yaml = require('js-yaml');

const root = path.join(__dirname, '..');

test('the catalogue contains every existing guide tag', () => {
  const catalogue = require('../src/_data/guideTags.json').tags;
  const guides = path.join(root, 'src/guides');

  for (const file of fs.readdirSync(guides).filter(name => name.endsWith('.md'))) {
    const content = fs.readFileSync(path.join(guides, file), 'utf8');
    const frontMatter = content.match(/^---\s*\n([\s\S]*?)\n---/);
    assert.ok(frontMatter, `${file} must have front matter`);
    const tags = yaml.load(frontMatter[1]).tags || [];
    for (const tag of Array.isArray(tags) ? tags : [tags]) {
      assert.ok(catalogue.includes(tag), `${file}: missing tag ${tag}`);
    }
  }
});

function getWidgets() {
  const widgets = {};
  const listeners = {};
  const stored = [];
  const CMS = {
    getWidget: () => ({
      schema: {},
      control: class {
        constructor(props) {
          this.props = props;
          this.state = {};
        }
      },
    }),
    registerWidget: (name, control, preview) => { widgets[name] = { control, preview }; },
    registerEventListener: ({ name, handler }) => { listeners[name] = handler; },
  };
  const createClass = methods => methods;
  const h = (element, props, children) => children;
  const localStorage = { setItem: (key, value) => stored.push([key, value]) };
  const crypto = { randomUUID: () => 'published' };
  const window = { addEventListener() {}, removeEventListener() {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'src/admin/guide-tags.js'), 'utf8'), { CMS, createClass, h, localStorage, crypto, window, console });
  return { widgets, listeners, stored };
}

function createControl(values) {
  const list = items => ({
    toArray: () => items,
    some: callback => items.some(callback),
    push: value => list([...items, value]),
  });
  const control = Object.create(getWidgets().widgets['guide-tag-list'].control);
  control.state = control.getInitialState();
  control.setState = update => Object.assign(control.state, update);
  control.props = {
    value: list(values),
    onChange: value => { control.props.value = value; },
  };
  return control;
}

test('adding a tag preserves existing tags and rejects duplicates and empty names', () => {
  const control = createControl(['HTML', 'Screen reader']);
  control.state.newTag = ' html ';
  control.addTag();
  assert.equal(control.state.message, 'This tag already exists.');
  control.state.newTag = 'screen  reader';
  control.addTag();
  assert.equal(control.state.message, 'This tag already exists.');
  control.state.newTag = '  ';
  control.addTag();
  assert.equal(control.state.message, 'Enter a tag name.');
  assert.deepEqual(control.props.value.toArray(), ['HTML', 'Screen reader']);
  control.state.newTag = ' New   tag ';
  control.addTag();
  assert.deepEqual(control.props.value.toArray(), ['HTML', 'Screen reader', 'New tag']);
  assert.equal(control.state.newTag, '');
});

test('publishing rejects an unadded tag or a missing catalogue', () => {
  const control = createControl(['HTML']);
  assert.equal(control.isValid().error, false);
  control.state.newTag = 'CSS';
  assert.match(control.isValid().error.message, /Add the new tag/);
  control.props.value = null;
  assert.match(control.isValid().error.message, /could not be loaded/);
});

test('the guide tag preview separates selected tags', () => {
  const preview = getWidgets().widgets['guide-tag-relation'].preview;
  assert.equal(preview({ value: ['HTML', 'CSS', 'ARIA'] }), 'HTML, CSS, ARIA');
  assert.equal(preview({ value: [] }), '');
  assert.equal(preview({ value: null }), '');
});

test('only publishing the tag catalogue notifies other tabs', () => {
  const { listeners, stored } = getWidgets();
  const entry = data => ({ get: key => data[key] });
  listeners.postPublish({ entry: entry({ collection: 'guides', slug: 'catalogue' }) });
  listeners.postPublish({ entry: entry({ collection: 'guideTags', slug: 'catalogue' }) });
  assert.deepEqual(stored, [['guide-tags-published', 'published']]);
});

test('only a tag publication notification refreshes the dropdown', () => {
  const Control = getWidgets().widgets['guide-tag-relation'].control;
  const control = new Control({ value: null });
  let refreshes = 0;
  control.refreshCatalogue = () => { refreshes++; };
  control.onCataloguePublished({ key: 'other', newValue: 'published' });
  control.onCataloguePublished({ key: 'guide-tags-published', newValue: null });
  control.onCataloguePublished({ key: 'guide-tags-published', newValue: 'published' });
  assert.equal(refreshes, 1);
});

test('a catalogue refresh updates options without removing selected tags', async () => {
  const Control = getWidgets().widgets['guide-tag-relation'].control;
  const control = new Control({
    value: { toArray: () => ['HTML'] },
    field: { get: (name, fallback) => fallback },
    loadEntry: async () => ({ data: { tags: ['CSS', 'New tag'] } }),
  });
  control.setState = update => Object.assign(control.state, update);
  control.mounted = true;
  await control.refreshCatalogue();
  assert.deepEqual(Array.from(control.state.catalogueOptions, option => option.value), ['CSS', 'New tag', 'HTML']);
  let matches;
  control.loadCatalogueOptions('new', options => { matches = options; });
  assert.deepEqual(Array.from(matches, option => option.value), ['New tag']);
});

test('a slower catalogue request cannot overwrite a newer refresh', async () => {
  const Control = getWidgets().widgets['guide-tag-relation'].control;
  const requests = [];
  const control = new Control({
    value: null,
    loadEntry: () => new Promise(resolve => requests.push(resolve)),
  });
  control.setState = update => Object.assign(control.state, update);
  control.mounted = true;
  const first = control.refreshCatalogue();
  const second = control.refreshCatalogue();
  requests[1]({ data: { tags: ['New tag'] } });
  await second;
  requests[0]({ data: { tags: ['Old tag'] } });
  await first;
  assert.deepEqual(Array.from(control.state.catalogueOptions, option => option.value), ['New tag']);
});
