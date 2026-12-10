const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const markdownIt = require('markdown-it');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'src/admin/index.html'), 'utf8');
const components = {};
const markdownPreview = () => {};
const h = (type, props, ...children) => ({ type, props, children });
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .find(([, source]) => source.includes('CMS.registerEditorComponent'));
vm.runInNewContext(script[1], {
  CMS: {
    registerEditorComponent: component => { components[component.id] = component; },
    getWidget: () => ({ preview: markdownPreview }),
  },
  h,
});

function parse(component, markdown) {
  const match = component.pattern.exec(markdown);
  assert.ok(match, `${component.id} should recognise its saved HTML`);
  return JSON.parse(JSON.stringify(component.fromBlock(match)));
}

for (const [id, field] of [
  ['tipComponent', 'tipCallout'],
  ['infoComponent', 'infoCallout'],
  ['warnComponent', 'warnCallout'],
]) {
  test(`${id} reopens current and legacy callouts without consuming following content`, () => {
    const component = components[id];
    const data = { [field]: 'First line with <a href="/guides/">a link</a>.\nSecond line.' };
    const block = component.toBlock(data);
    for (const saved of [block, block.replace(/<strong.*?<\/strong>/, '')]) {
      const markdown = `${saved}\n\n${block}\n\nFollowing paragraph.`;
      assert.deepEqual(parse(component, markdown), data);
      assert.equal(component.pattern.exec(markdown)[0], saved);
    }
  });
}

test('accordions reopen multiline Markdown, including old indented output', () => {
  const component = components.accordion;
  const data = {
    hLevel: 3,
    title: 'More information',
    content: 'First paragraph.\n\n## A heading\n\n* A list item\n* Another item\n\n[Link](/guides/)',
  };
  const saved = component.toBlock(data);
  assert.deepEqual(parse(component, saved), data);
  assert.deepEqual(parse(component, saved.replaceAll('\n', '\r\n')), {
    ...data, content: data.content.replaceAll('\n', '\r\n'),
  });
  const compact = `<h3 class="accordion">${data.title}</h3>\n<div class="accordion__panel"><div>${data.content}</div></div>`;
  assert.deepEqual(parse(component, compact), data);
  const legacy = `<h3 class="accordion">${data.title}</h3>
        <div class="accordion__panel">
          <div>
            ${data.content}
          </div>
        </div>`;
  assert.deepEqual(parse(component, legacy), data);
  const markdown = `${saved}\n\n${saved}\n\nFollowing paragraph.`;
  assert.equal(component.pattern.exec(markdown)[0], saved);
  assert.deepEqual(parse(component, markdown), data);
  const withCallout = {
    ...data,
    content: `${data.content}\n\n${components.tipComponent.toBlock({ tipCallout: 'A final tip.' })}`,
  };
  assert.deepEqual(parse(component, component.toBlock(withCallout)), withCallout);
});

test('saved accordions render their first heading, lists and links as HTML on the site', () => {
  const component = components.accordion;
  const data = {
    hLevel: 3,
    title: 'Image checks',
    content: '#### image lacks alt attribute\n\nA **formatted** paragraph.\n\n* First check\n* Second check\n\n[More information](/guides/)',
  };
  const saved = component.toBlock(data);
  const rendered = markdownIt({ html: true, breaks: true, linkify: true }).render(saved);
  assert.ok(rendered.includes('<h4>image lacks alt attribute</h4>'));
  assert.ok(rendered.includes('<p>A <strong>formatted</strong> paragraph.</p>'));
  assert.ok(rendered.includes('<li>First check</li>'));
  assert.ok(rendered.includes('<a href="/guides/">More information</a>'));
  assert.ok(!rendered.includes('#### image lacks alt attribute'));
  assert.deepEqual(parse(component, saved), data);
  const indented = { ...data, content: '    first line of code\n    second line\n\nA paragraph.  ' };
  assert.deepEqual(parse(component, component.toBlock(indented)), indented);
});

test('accordion previews render content through the Markdown preview with asset support', () => {
  const component = components.accordion;
  const data = { hLevel: 3, title: 'Image checks', content: '#### image lacks alt attribute' };
  const field = { get: () => 'content' };
  const getAsset = () => {};
  const rendered = component.toPreview(data, getAsset, [field]);
  assert.equal(rendered.children[0].type, 'h3');
  assert.equal(rendered.children[0].children[0], data.title);
  const contentPreview = rendered.children[1].children[0].children[0];
  assert.equal(contentPreview.type, markdownPreview);
  assert.equal(contentPreview.props.value, data.content);
  assert.equal(contentPreview.props.getAsset, getAsset);
  assert.equal(contentPreview.props.field, field);
});

test('the existing saved CMS accordion is recognised without including the rest of the guide', () => {
  const guide = fs.readFileSync(path.join(root, 'src/guides/how-to-build-an-accessible-chatbot.md'), 'utf8');
  const source = guide.slice(guide.indexOf('<h3 class="accordion">'));
  const component = components.accordion;
  const data = parse(component, source);
  assert.equal(data.title, 'Rationale for aria-haspopup');
  assert.ok(data.content.includes('The spec says'));
  assert.ok(!data.content.includes("I'm not going to provide the CSS"));
  assert.deepEqual(parse(component, component.toBlock(data)), data);
});

test('transcripts reopen multiline content and stop before adjacent transcripts', () => {
  const component = components.transContainer;
  const data = { summary: 'Video transcript', contents: 'First paragraph.\n\nSecond paragraph.' };
  const block = component.toBlock(data);
  const match = component.pattern.exec(`${block}\n\n${block}\n\nFollowing paragraph.`);
  assert.deepEqual(parse(component, block), data);
  assert.equal(match[0].trim(), block.trim());
  assert.ok(!component.pattern.flags.includes('m'));
  assert.deepEqual(parse(component, '<details><summary>Transcript</summary>\n\nText.\n</details>'), {
    summary: 'Transcript', contents: 'Text.',
  });
});

function getMarkdownControls() {
  const widgets = {};
  const CMS = {
    getWidget: () => ({ control: 'markdown' }),
    registerWidget: (name, control) => { widgets[name] = control; },
  };
  const h = (type, props, ...children) => ({ type, props, children });
  vm.runInNewContext(fs.readFileSync(path.join(root, 'src/admin/component-editors.js'), 'utf8'), {
    CMS, h, createClass: methods => methods,
  });
  return widgets;
}

test('main formatting is disabled while editing a component and restored for ordinary guide text', () => {
  const control = Object.create(getMarkdownControls()['guide-markdown']);
  control.state = control.getInitialState();
  control.props = { value: 'Keep all guide content.' };
  control.setState = update => Object.assign(control.state, update);
  const event = inComponent => ({
    target: { closest: selector => selector === '[data-slate-editor]' || inComponent ? {} : null },
  });
  control.onEditorInteraction(event(true));
  let rendered = control.render();
  assert.equal(rendered.children[1].props.isDisabled, true);
  assert.equal(rendered.children[1].props.value, control.props.value);
  assert.equal(rendered.children[0].props.role, 'status');
  control.onEditorInteraction({ target: { closest: () => null } });
  assert.equal(control.state.editingComponent, true, 'main toolbar interaction must not release the guard');
  control.onEditorInteraction(event(false));
  rendered = control.render();
  assert.equal(rendered.children[1].props.isDisabled, false);
  control.props.isDisabled = true;
  assert.equal(control.render().children[1].props.isDisabled, true);
});

test('nested editor events do not reach the outer editor or prevent normal editing', () => {
  const control = Object.create(getMarkdownControls()['component-markdown']);
  control.props = { field: { get: () => 'Content' }, value: 'Keep the accordion content.' };
  const rendered = control.render();
  for (const name of ['onClick', 'onFocus', 'onKeyDown']) {
    let stopped = false;
    rendered.props[name]({
      stopPropagation: () => { stopped = true; },
      preventDefault: () => assert.fail('normal editing and keyboard scrolling must remain available'),
    });
    assert.equal(stopped, true);
  }
  assert.equal(rendered.children[0].props.value, control.props.value);
});
