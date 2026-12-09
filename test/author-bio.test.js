const assert = require('node:assert/strict');
const path = require('node:path');
const test = require('node:test');
const nunjucks = require('nunjucks');

const templates = new nunjucks.Environment(
  new nunjucks.FileSystemLoader(path.join(__dirname, '../src/_includes')),
  { autoescape: false },
);

function renderBio(bio) {
  const html = templates.render('_bio.njk', { author: { name: { first: 'Test' }, bio } });
  return html.match(/<div class="author-bio__intro">([\s\S]*?)<\/div>/)?.[1].trim();
}

test('blank lines in plain-text bios create paragraphs without enabling formatting', () => {
  const html = renderBio('First paragraph.\n\nSecond paragraph with *plain text* and <em>literal tags</em>.');
  assert.deepEqual([...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(match => match[1]), [
    'First paragraph.',
    'Second paragraph with *plain text* and &lt;em&gt;literal tags&lt;/em&gt;.',
  ]);
});

test('paragraph breaks support Windows newlines and whitespace-only blank lines', () => {
  const html = renderBio('  First paragraph.\r\n \r\n\r\nSecond paragraph.\r\n\r\n  ');
  assert.deepEqual([...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(match => match[1]), [
    'First paragraph.', 'Second paragraph.',
  ]);
  assert.equal(renderBio('One paragraph.'), '<p>One paragraph.</p>');
});

test('existing HTML biographies retain their paragraphs and line breaks', () => {
  const bio = '<p>First paragraph with <a href="/guides/">a link</a>.</p><p>Second paragraph.<br><br>\nMore text.</p>';
  assert.equal(renderBio(bio), bio);
});
