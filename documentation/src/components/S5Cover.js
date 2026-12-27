import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

const ARROW = (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const COPY = {
  pt: {
    eyebrow: 'Nosso modelo mais inteligente',
    p: 'Analise documentos, trabalhe com dados e resolva tarefas complexas. Use no chat ou integre aos seus produtos pela API.',
    cta1: 'Usar o S5.1', cta1Href: '/pt/primeiros-passos-s5',
    cta2: 'Começo rápido', cta2Href: '/pt/api/comeco-rapido',
  },
  en: {
    eyebrow: 'Our most intelligent model',
    p: 'Analyze documents, work with data, and solve complex tasks. Use it in the chat or integrate it into your products through the API.',
    cta1: 'Use S5.1', cta1Href: '/en/s5-quick-start',
    cta2: 'Quick start', cta2Href: '/en/api/quick-start',
  },
};

export default function S5Cover({ lang = 'pt' }) {
  const c = COPY[lang] || COPY.pt;
  const bg = useBaseUrl('/img/brand/hero.png');
  return (
    <section className="s5c">
      <img className="s5c-bg" src={bg} alt="" aria-hidden="true" />
      <div className="s5c-shade" aria-hidden="true" />
      <div className="s5c-in">
        <p className="s5c-eyebrow">{c.eyebrow}</p>
        <h2 className="s5c-name" aria-label="S5.1">S5.1</h2>
        <p className="s5c-p">{c.p}</p>
        <div className="s5c-ctas">
          <a className="s5c-pill s5c-pill--orange" href={c.cta1Href}>{c.cta1} {ARROW}</a>
          <a className="s5c-pill s5c-pill--light" href={c.cta2Href}>{c.cta2}</a>
        </div>
      </div>
    </section>
  );
}
