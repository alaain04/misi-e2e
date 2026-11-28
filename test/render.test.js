const test = require('node:test');
const assert = require('node:assert');
const { normalize, render, publicFields } = require('../src/render');

test('normalize fills nested defaults', () => {
  assert.deepStrictEqual(normalize({ meta: { lang: 'de' } }), {
    title: 'Untitled',
    tags: [],
    meta: { lang: 'de', draft: false },
  });
});

test('render escapes and formats tags', () => {
  assert.strictEqual(
    render({ title: 'a<b', tags: ['x', 'y'] }),
    '<h1>a&lt;b</h1><p lang="en">x, y</p>',
  );
});

test('publicFields keeps title and tags only', () => {
  assert.deepStrictEqual(publicFields({ title: 'T', secret: 1 }), { title: 'T', tags: [] });
});
