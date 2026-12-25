import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

// Run after npm run build: a successful locale build alone does not guarantee
// that a later locale build has not removed the English redirect destination.
const output = (path) => new URL(`../build/${path}`, import.meta.url);

test('production output contains both landing destinations and language entry points', () => {
  for (const path of ['index.html', 'en.html', 'pt/visao-geral.html', 'en/overview.html', 'api/en/completion.html']) {
    assert.ok(existsSync(output(path)), `Missing production route: ${path}`);
  }
  assert.match(readFileSync(output('en/overview.html'), 'utf8'), /<h1>Overview<\/h1>/);
  assert.equal(existsSync(output('en/en/overview.html')), false);
});

test('English and Portuguese model and chat pages document the S5.1 output budget', () => {
  for (const [lang, models, limit] of [
    ['pt', 'modelos', '131.072'],
    ['en', 'models', '131,072'],
  ]) {
    for (const path of [`${lang}/${models}.html`, `api/${lang}/completion.html`]) {
      const html = readFileSync(output(path), 'utf8');
      assert.ok(html.includes('S5.1') && html.includes(limit), path);
      if (path.startsWith('api/')) assert.ok(html.includes('max_completion_tokens'), path);
    }
  }
});
