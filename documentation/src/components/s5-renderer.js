/* Shared static renderer for the documentation and Observatory S5 page. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.S5Benchmarks = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const groups = [
    ['Agentic English', ['draco', 'researchrubrics', 'tau3']],
    ['PT-BR', ['oab_bench_full', 'magis_bench', 'prosa_pt', 'bluex_v2', 'marca_public', 'broverbs', 'conduta_bench', 'enem_vl', 'enade_qa']],
  ];
  const profiles = {'s5-xhigh':['S5','xhigh'], 'luna6-max':['Luna 6','max'], 'haiku55-max':['Haiku 5.5','max'], 'ds41-max':['DS V4.1','Flash 1017 · max']};
  function render(data, language = 'pt', {download = 's5-results.json', modelDirectory = 's5/'} = {}) {
    const en = language === 'en';
    const t = (pt, english) => en ? english : pt;
    const format = value => Number(value).toLocaleString(en ? 'en-US' : 'pt-BR', {minimumFractionDigits:1,maximumFractionDigits:1});
    const currency = en ? 'US$' : 'R$';
    const costValue = value => en ? value / data.fx_brl_per_usd : value;
    const models = Object.keys(profiles);
    const rows = groups.map(([name, ids]) => `<tbody><tr class="s5-group"><th scope="rowgroup" colspan="5">${name}</th></tr>${ids.map(id => {
      const cells = data.cells[id];
      const min = Math.min(...models.map(model => cells[model].cost.standard_uncached_brl_per_1000));
      const benchmark = id === 'researchrubrics' ? 'ResearchRubrics' : id === 'tau3' ? 'τ³' : id === 'marca_public' ? 'MARCA' : data.benchmarks[id].name;
      return `<tr data-benchmark="${id}"><th scope="row">${escape(benchmark)}${['draco', 'researchrubrics'].includes(id) ? '<span class="s5-benchmark-kind">Deep research</span>' : ''}</th>${models.map(model => {
        const c = cells[model], cost = c.cost.standard_uncached_brl_per_1000;
        return `<td data-model="${model}"><div class="s5-result"><span class="s5-score" data-score>${format(c.score)}</span><span class="s5-cost${cost === min ? ' s5-lowest-cost' : ''}" data-cost>${currency} ${format(costValue(cost))}</span></div></td>`;
      }).join('')}</tr>`;
    }).join('')}</tbody>`).join('');
    return `<section class="s5-benchmarks" translate="no" lang="${en ? 'en' : 'pt-BR'}" aria-label="${t('Benchmarks do S5','S5 benchmarks')}">
      <p class="s5-table-intro">${t('Resultados em benchmarks públicos.','Public benchmark results.')}</p>
      <p class="s5-legend">${t('Score: escala 0–100 · Custo: R$ por 1.000 perguntas ou tarefas.','Score: 0–100 scale · Cost: USD per 1,000 questions or tasks.')}</p>
      <p><a href="${escape(data.reproduction_url)}" target="_blank" rel="noopener noreferrer">${t('Código e reprodução · Repositório do Observatório','Code and reproduction · Observatory repository')}</a></p>
      <div class="s5-table-scroll" role="region" tabindex="0" aria-label="${t('Tabela de scores e custos','Scores and costs table')}"><table aria-describedby="s5-notes"><caption>${t('Comparação do S5 · scores e custos','S5 comparison · scores and costs')}</caption><thead><tr><th scope="col">Benchmark</th>${models.map(id=>`<th scope="col"><span>${profiles[id][0]}</span><small>${profiles[id][1]}</small></th>`).join('')}</tr></thead>${rows}</table></div>
      <div id="s5-notes" class="s5-notes"><p>${t('O menor custo aparece em verde e negrito. Os custos incluem raciocínio e tentativas, com tarifas padrão, sem descontos de cache, horário ou Batch. Isso mantém a comparação independente do reaproveitamento de prompts, do momento da execução e dos descontos de cada provedor.','The lowest cost is highlighted in green and bold. Costs include reasoning and retries at standard rates, without cache, time-of-day or Batch discounts. This keeps the comparison independent of prompt reuse, execution time and provider discounts.')}</p>
      <p>${t('Não estão incluídos os custos dos modelos que dão notas, da busca web e do modelo de IA que simula o usuário no τ³.','Costs for evaluation judges, web search and the AI model simulating users in τ³ are excluded.')}</p></div>
      <div class="s5-downloads"><a href="${escape(download)}" download>${t('Baixar todos os resultados (JSON)','Download all results (JSON)')}</a><p>${t('Resultados por modelo:','Results by model:')} ${models.map(id=>`<a href="${escape(modelDirectory+id+'.json')}" download>${escape(data.models[id])}</a>`).join(' · ')}</p></div>
    </section>`;
  }
  return {render, groups};
});
