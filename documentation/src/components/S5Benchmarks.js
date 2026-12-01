import React from 'react';
import renderer from './s5-renderer';
import results from '../data/s5-results.json';
import './s5-benchmarks.css';

export default function S5Benchmarks({lang = 'pt'}) {
  return <div dangerouslySetInnerHTML={{__html: renderer.render(results, lang, {
    download: '/benchmarks/s5/results.json', modelDirectory: '/benchmarks/s5/'
  })}} />;
}
