import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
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
      else assert.ok(html.includes('href="https://github.com/maritaca-ai/observatorio-maritaca/tree/main/comparisons/s5.1"'), path);
    }
  }
});

function tableRows(table) {
  return [...table.matchAll(/<tr\b[^>]*>(.*?)<\/tr>/gs)].map(row =>
    [...row[1].matchAll(/<t[dh]\b[^>]*>(.*?)<\/t[dh]>/gs)].map(cell =>
      cell[1].replace(/<[^>]+>/g, '').trim()));
}

for (const lang of ['pt', 'en']) {
  const read = slug => readFileSync(output(lang + '/' + slug + '.html'), 'utf8');
  const pt = lang === 'pt';
  test(lang + ' lists S5.1 BR-SP across the S5 BR-SP guides', () => {
    const regional = pt
      ? ['modelos', 'primeiros-passos-s5', 'visao-geral', 'precos']
      : ['models', 's5-quick-start', 'overview', 'precos'];
    const guides = [...regional, 'rate-limits', 'responses-api', 'batch-api', 'flex-tier',
      pt ? 'cache-de-prompt' : 'prompt-caching', pt ? 'raciocinio' : 'reasoning',
      pt ? 'ferramentas' : 'tools', pt ? 'geracao-de-imagens' : 'image-generation'];
    for (const slug of guides) {
      const page = read(slug).replace(/<[^>]+>/g, '');
      assert.ok(page.includes('S5.1-br-sp'), slug);
      assert.ok(page.includes('S5-br-sp'), slug);
      if (regional.includes(slug)) {
        assert.match(page, pt ? /inferência 100% no Brasil/ : /inference entirely in Brazil/, slug);
      }
    }
  });

  test(lang + ' documents none, low and xhigh for S5.1', () => {
    const guide = read(pt ? 'raciocinio' : 'reasoning');
    const levels = tableRows(guide.match(/<table>.*?<\/table>/s)[0]).slice(1);
    assert.deepEqual(levels.map(row => row[0]), ['none', 'low', 'xhigh']);
    for (const slug of ['completion', 'responses-api']) {
      const reference = readFileSync(output('api/' + lang + '/' + slug + '.html'), 'utf8');
      assert.match(reference.replace(/<[^>]+>/g, ''), /S5\.1-br-sp.{0,45}\bnone\b.{0,8}\blow\b.{0,8}\bxhigh\b/);
    }
    for (const page of [guide, read(pt ? 'primeiros-passos-s5' : 's5-quick-start'),
      read('embeddings-rag'), read('responses-api'), read('precos')]) {
      const code = page.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"');
      assert.doesNotMatch(code, /(?:reasoning_effort=|"effort":\s*)"(?:medium|high|minimal|max)"/);
    }
  });

  test(lang + ' shows S5.1 pricing and only supported service tiers', () => {
    const [head, ...rows] = tableRows(read('precos').match(/<table>.*?<\/table>/s)[0]);
    assert.deepEqual(head.slice(1, 3), ['S5.1', 'S5']);
    assert.equal(rows.length, 9);
    assert.deepEqual(rows.slice(0, 5).map(r => r[1]), ['0.50', '2.50', '0.05', '0.35', '1.75']
      .map(price => 'R$ ' + (pt ? price.replace('.', ',') : price)));
    for (const [label, s51, s5] of rows) {
      assert.equal(s51, /Batch/.test(label) ? '—' : s5, label);
    }
    assert.deepEqual(rows.slice(5, 7).map(r => r[1]), pt ? ['R$ 0,25', 'R$ 1,25'] : ['R$ 0.25', 'R$ 1.25']);
    const example = read('flex-tier').replace(/<[^>]+>/g, '').replace(/&quot;/g, '"');
    assert.match(example, /model="S5\.1"[^]*?"service_tier": "flex"/);
  });

  test(lang + ' documents the S5.1 BR-SP identifier, limits and real-time rates', () => {
    const tables = read('precos').match(/<table>.*?<\/table>/gs);
    const [head, ...rows] = tableRows(tables.find(t => t.includes('S5.1 BR-SP')));
    assert.deepEqual(head.slice(1), ['S5.1 BR-SP', 'S5 BR-SP']);
    assert.equal(rows.length, 9);
    assert.deepEqual(rows.slice(0, 5).map(r => r[1]), ['0.65', '3.25', '0.065', '0.455', '2.275']
      .map(price => 'R$ ' + (pt ? price.replace('.', ',') : price)));
    for (const [label, br51, br5] of rows) {
      assert.equal(br51, /Flex|Batch/.test(label) ? '—' : br5, label);
    }
    const specs = tableRows(read(pt ? 'modelos' : 'models').match(/<table>.*?<\/table>/s)[0]);
    assert.equal(specs[0][2], 'S5.1 BR-SP');
    assert.equal(specs[1][2], '1M');
    assert.equal(specs[2][2], pt ? '131.072' : '131,072');
    assert.ok(specs[3][2].includes('S5.1-br-sp'));
    for (const slug of ['completion', 'responses-api']) {
      const page = readFileSync(output('api/' + lang + '/' + slug + '.html'), 'utf8');
      assert.ok(page.includes('S5.1-br-sp') && page.includes('S5-br-sp'), slug);
    }
  });

  test(lang + ' matches S5.1 and S5 quotas in all six tiers', () => {
    const tables = read('rate-limits').match(/<table class="tier-table">.*?<\/table>/gs);
    assert.equal(tables.length, 6);
    const rpm = [180, 3000, 4500, 6000, 15000, 30000];
    tables.forEach((table, i) => {
      const rows = tableRows(table);
      for (const [model] of rows) {
        assert.doesNotMatch(model, /^(?:Geração|Generation|Sabi[aá](?:zinho)?)[ -]3\b/i, `Tier ${i}: ${model}`);
      }
      const [, s51, br51, s5, br5] = rows;
      assert.equal(br5[0], 'S5-br-sp');
      assert.deepEqual(br51.slice(1), br5.slice(1));
      assert.equal(br51[0], 'S5.1-br-sp');
      assert.deepEqual(br51.slice(1), s51.slice(1));
      assert.equal(s51[0], 'S5.1');
      assert.equal(s5[0], 'S5');
      assert.deepEqual(s51.slice(1), s5.slice(1));
      assert.equal(s51[1], rpm[i].toLocaleString(pt ? 'pt-BR' : 'en-US'));
    });
  });

  test(lang + ' introduces S5.1 without relabeling S5 benchmarks', () => {
    const overview = read(pt ? 'visao-geral' : 'overview');
    assert.match(overview, /class="s5c-name"[^>]*aria-label="S5\.1"/);
    assert.match(overview, /id="s5">S5</);
    assert.match(read(pt ? 'primeiros-passos-s5' : 's5-quick-start'), /S5\.1/);
  });

  test(lang + ' keeps old RAG links working and uses S5.1 for generation', () => {
    const legacy = read('embeddings+Sabia-4+RAG');
    assert.ok(legacy.includes(`content="0;url=/${lang}/embeddings-rag"`));
    const guide = read('embeddings-rag');
    assert.match(guide, /<h1>Embeddings [^<]*S5\.1<\/h1>/);
    const code = [...guide.matchAll(/<pre\b[^>]*>(.*?)<\/pre>/gs)]
      .map(([, block]) => block.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"')).join('\n');
    assert.match(code, /from langchain_openai import ChatOpenAI/);
    assert.match(code, /model="S5\.1"/);
    assert.match(code, /os\.environ\["MARITACA_API_KEY"\]/);
    assert.match(code, /retriever\.invoke\(question\)/);
    assert.doesNotMatch(code, /get_relevant_documents|load_qa_chain/);
  });
}

test('guides and API reference use current names in both languages', () => {
  // Inspect rendered text, including code samples.
  for (const lang of ['pt', 'en']) {
    for (const root of [lang, 'api/' + lang]) {
      for (const page of readdirSync(output(root), {recursive: true})) {
        if (!page.endsWith('.html')) continue;
        const path = root + '/' + page;
        const html = readFileSync(output(path), 'utf8');
        const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
          .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
        assert.doesNotMatch(text.normalize('NFC'), /sabi[áa]|sábia/i, path);
        assert.doesNotMatch(html, /(?:alt|aria-label|title)="[^"]*(?:sabi[áa]|sábia)/i, path);
      }
    }
  }
});
