import React from 'react';
import results from '../data/s5-nano-results.json';
import './s5-nano-benchmarks.css';

const groups = {
  pt: {native_br: 'Nativo BR', translated_pt: 'Traduzido PT', international: 'Não nativo', total: 'Média geral'},
  en: {native_br: 'Native BR', translated_pt: 'Translated PT', international: 'Non-native', total: 'Overall average'},
};

function label(name, lang) {
  if (lang !== 'en') return name;
  return name.replace('conversas completas', 'complete conversations')
    .replace('ensino médio', 'high school').replace('graduação', 'undergraduate')
    .replace(' · texto', ' · text').replace(' · completo', ' · complete');
}

export default function S5NanoBenchmarks({lang = 'pt'}) {
  const en = lang === 'en';
  const format = value => value == null ? '—' : new Intl.NumberFormat(en ? 'en-US' : 'pt-BR', {
    minimumFractionDigits: 1, maximumFractionDigits: 1,
  }).format(value);
  return <section className="s5-nano-benchmarks" aria-label={en ? 'S5 Nano benchmark results' : 'Resultados do S5 Nano'}>
    <div className="s5-nano-scroll" role="region" tabIndex={0} aria-label={en ? 'S5 Nano scores' : 'Scores do S5 Nano'}>
      <table>
        <caption>S5 Nano · Thinking / Instruct · Score (0–100)</caption>
        <thead><tr><th scope="col">Benchmark</th><th scope="col">Thinking</th><th scope="col">Instruct</th></tr></thead>
        <tbody>
          {Object.entries(groups[en ? 'en' : 'pt']).map(([key, title]) => <tr key={key} className="s5-nano-average">
            <th scope="row">{title}</th>
            {['thinking', 'instruct'].map(mode => <td key={mode} data-nano-average={key} data-mode={mode}>{format(results.averages[mode][key])}</td>)}
          </tr>)}
          {results.benchmarks.map(row => <tr key={row.id} data-nano-benchmark={row.id}>
            <th scope="row">{label(row.name, lang)}</th>
            {['thinking', 'instruct'].map(mode => <td key={mode} data-nano-score={row[mode]} data-mode={mode}>{format(row[mode])}</td>)}
          </tr>)}
        </tbody>
      </table>
    </div>
    <p className="s5-nano-note">{en ? 'Overall averages cover text benchmarks. Vision scores are listed separately by benchmark.' : 'As médias gerais incluem benchmarks de texto. Os scores de visão aparecem separadamente por benchmark.'}</p>
    <p className="s5-nano-links">
      <a href={results.source_url}>{en ? 'Code and reproduction' : 'Código e reprodução'}</a>
      {' · '}<a href={`https://observatorio.maritaca.ai/?lang=${lang}#inicio`}>{en ? 'Compare models in the Observatory' : 'Compare modelos no Observatório'}</a>
      {' · '}<a href="/benchmarks/s5-nano/results.json">JSON</a>
    </p>
  </section>;
}
