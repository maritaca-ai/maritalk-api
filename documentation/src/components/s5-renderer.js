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
  const englishProtocols = {
    oab_bench_full: '210 questions across 42 exams, all turns. GPT-5.2 high; mean exam points × 10.',
    magis_bench: '74 questions across 24 sections, all turns. Claude Opus 4.6 high; mean section points × 10.',
    draco: '100 questions, 3,934 rubrics. Serper, up to 30 tool calls and 10,000 characters per page. S5 none judge; signed weights, each question clipped to 0–100.',
    researchrubrics: '101 questions, 2,593 original human rubrics. Serper, up to 30 tool calls and native context management. S5 none judge; signed weights, negative scores preserved.',
    tau3: '375 text tasks: airline 50, retail 114, telecom 114, banking_knowledge 97. Native Sierra τ³ v1.0.1, one trajectory per task (pass¹), mean across four domains. GPT-4.1 2025-04-14 user/judge, seed 300, up to 200 steps, banking alltools.',
    prosa_pt: '1,000 generated conversations, 981 evaluated, 8,408 eligible rubrics; 19 fixed exclusions. GPT-4.1 2025-04-14; micro aggregation of selected rubrics with valid verdicts.',
    bluex_v2: '173 text questions, 395 sequential subitems. Sabiá-4 via Responses; mean subitem grades × 10.',
    marca_public: '52 Portuguese + 52 English questions. Public agent, k=1, up to 40 iterations; search/reading and dynamic checklists frozen once for all models. GPT-4.1 2025-04-14.',
    broverbs: '579 items per direction, one different example per item, seed 42. Public PoETa v2 prompt/parser; mean of the two accuracies.',
    conduta_bench: 'Fixed sample of 140 out of 715 questions, covering all 14 guidelines. Sabiá-4-Thinking, temperature 0, 8,000-token limit; native penalties and aggregation.',
    enem_vl: 'Text-only 2020–2025 version: 1,988 questions, without images or cancelled questions. Each ID is evaluated independently, including repeated prompts.',
    enade_qa: '716 health-science questions; native S1 prompt and parser. Accuracy.',
  };
  function render(data, language = 'pt', {download = 's5-results.json', modelDirectory = 's5/'} = {}) {
    const en = language === 'en';
    const t = (pt, english) => en ? english : pt;
    const format = value => Number(value).toLocaleString(en ? 'en-US' : 'pt-BR', {minimumFractionDigits:1,maximumFractionDigits:1});
    const models = Object.keys(profiles);
    const source = 'https://wandb.ai/zanez/evaluations/runs/public-competitors-cost-score-20261201';
    const rows = groups.map(([name, ids]) => `<tbody><tr class="s5-group"><th scope="rowgroup" colspan="5">${name}</th></tr>${ids.map(id => {
      const cells = data.cells[id];
      const min = Math.min(...models.map(model => cells[model].cost.standard_uncached_brl_per_1000));
      const benchmark = id === 'researchrubrics' ? 'RR' : id === 'tau3' ? 'τ³' : data.benchmarks[id].name;
      return `<tr data-benchmark="${id}"><th scope="row">${escape(benchmark)}</th>${models.map(model => {
        const c = cells[model], cost = c.cost.standard_uncached_brl_per_1000;
        const estimated = c.cost.unknown_usage_receipts || 0;
        const zero = c.zero_filled_cases || 0;
        const showZeroMarker = zero > 0 && model !== 'haiku55-max';
        return `<td data-model="${model}"><a class="s5-result" href="${escape(c.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(`${benchmark} · ${data.models[model]} · score ${format(c.score)}${showZeroMarker ? '*' : ''} · R$ ${format(cost)}${estimated ? '†' : ''} · ${t('resultado no W&B','result on W&B')}`)}"><span class="s5-score" data-score>${format(c.score)}${showZeroMarker ? `<sup title="${zero} ${t('caso(s) sem resposta receberam zero','case(s) without a final answer scored zero')}">*</sup>` : ''}</span><span class="s5-cost${cost === min ? ' s5-lowest-cost' : ''}" data-cost>R$ ${format(cost)}${estimated ? `<sup title="${estimated} ${t('chamada(s) com custo estimado pela média','call(s) with mean-imputed cost')}">†</sup>` : ''}</span></a></td>`;
      }).join('')}</tr>`;
    }).join('')}</tbody>`).join('');
    return `<section class="s5-benchmarks" translate="no" lang="${en ? 'en' : 'pt-BR'}" aria-label="${t('Benchmarks do S5','S5 benchmarks')}">
      <p class="s5-table-intro">${t('S5 xhigh e três modelos concorrentes em 12 benchmarks públicos. Resultados revisados em 01/12/2026.','S5 xhigh and three competing models across 12 public benchmarks. Results revised on December 1, 2026.')}</p>
      <p class="s5-legend">${t('Score: escala 0–100 · Custo: R$ por 1.000 perguntas ou tarefas. Clique em uma célula para abrir sua avaliação.','Score: 0–100 scale · Cost: R$ per 1,000 questions or tasks. Click a cell to open its evaluation.')}</p>
      <div class="s5-table-scroll" role="region" tabindex="0" aria-label="${t('Tabela de scores e custos','Scores and costs table')}"><table aria-describedby="s5-notes"><caption>${t('Comparação do S5 · scores e custos','S5 comparison · scores and costs')}</caption><thead><tr><th scope="col">Benchmark</th>${models.map(id=>`<th scope="col"><span>${profiles[id][0]}</span><small>${profiles[id][1]}</small></th>`).join('')}</tr></thead>${rows}</table></div>
      <div id="s5-notes" class="s5-notes"><p>${t('O menor custo de cada benchmark aparece em verde e negrito. Scores têm a mesma formatação.','The lowest cost in each benchmark is green and bold. Scores use uniform formatting.')}</p>
      <p>${t('* Inclui casos sem resposta final, que receberam zero. † Inclui chamadas sem recibo de uso; o custo dessas chamadas é estimado pela média do mesmo modelo e benchmark.','* Includes cases without a final answer, scored as zero. † Includes calls with missing usage receipts; their cost is estimated from the mean for the same model and benchmark.')}</p></div>
      <details class="s5-method"><summary>${t('Metodologia, protocolos e fontes','Methodology, protocols and sources')}</summary>
      <p>${t('Até três tentativas totais por chamada incompleta, preservando modelo, prompt e parâmetros. Esgotadas as tentativas, o caso recebe zero. Os limites nativos de contexto e ferramentas são preservados.','Up to three total attempts per incomplete call, preserving the model, prompt and parameters. Cases still missing a final answer receive zero. Native context and tool limits are preserved.')}</p>
      <p>${t('Custos incluem geração, raciocínio e tentativas, às tarifas padronizadas sem descontos de cache, horário ou Batch; excluem juiz, busca, leitura e simulador. O denominador é a pergunta ou tarefa nativa, incluindo seus turnos e subitens. Câmbio: PTAX venda de 30/11/2026, R$ 5,5501 por dólar. São estimativas comparáveis, não a fatura.','Costs include generation, reasoning and attempts at standardized rates without cache, time-of-day or Batch discounts; judges, search, reading and simulator are excluded. The denominator is the native question or task, including its turns and subitems. Exchange rate: November 30, 2026 PTAX sell rate, R$ 5.5501 per USD. These are comparable estimates, not billed amounts.')}</p>
      <p>${t('Causas dos 11 casos sem resposta: dois limites de 256 mil tokens no Prosa-PT/Haiku; três bloqueios de conteúdo no Haiku (Prosa-PT, DRACO e ENEM); quatro limites de contexto no MARCA (dois Luna e dois DS); um orçamento nativo de contexto esgotado no RR/Luna; uma resposta final vazia no DRACO/S5, mesmo com encerramento stop. As falhas do Haiku permanecem no score, sem asterisco na tabela.','Causes of the 11 cases without a final answer: two 256,000-token limits in Prosa-PT/Haiku; three Haiku content blocks (Prosa-PT, DRACO and ENEM); four context limits in MARCA (two Luna, two DS); one exhausted native context budget in RR/Luna; and one empty final answer in DRACO/S5 despite a stop finish reason. Haiku failures remain in the score, without an asterisk in the table.')}</p>
      <p>${t('Uso ausente: no τ³, o disco local cheio interrompeu a gravação de algumas chamadas em andamento. Também houve timeouts, rejeições por contexto e um recibo histórico de RR sem uso. As chamadas foram retomadas; o custo das tentativas sem contagem de tokens foi estimado pela média, conforme a regra desta comparação. Isso não significa que o provedor tenha cobrado esse valor.','Missing usage: in τ³, a full local disk interrupted saving some in-flight calls. There were also timeouts, context rejections and a historical RR receipt without usage. Calls were resumed; attempts without token counts were priced using the mean under this comparison policy. This does not imply that the provider billed that amount.')}</p>
      <p>${t('Haiku: os 12 scores foram revisados. Os 151 casos que atingiram 128 mil tokens foram reavaliados na API direta da Anthropic, com limite de 256 mil e esforço max. Chamadas completas dos demais casos foram preservadas. O custo revisado substitui as chamadas antigas refeitas e inclui todas as novas tentativas.','Haiku: all 12 scores were audited. The 151 cases that reached 128,000 tokens were reevaluated through the direct Anthropic API with a 256,000-token limit and max effort. Complete calls in unaffected cases were preserved. Revised costs replace superseded calls and include all new attempts.')}</p>
      <p>${t('Dados, prompts, ferramentas, juízes, parsers e agregadores seguem o Observatório no commit fixado abaixo; os perfis de API usam o esforço xhigh/max solicitado. ENEM-VL e BLUEX são textuais; CondutaBench usa 140 itens; Prosa-PT preserva as exclusões nativas. MARCA público inclui 52 perguntas em português e 52 em inglês, dentro do grupo PT-BR solicitado.','Data, prompts, tools, judges, parsers and aggregators follow the Observatory at the pinned commit below; API profiles use the requested xhigh/max effort. ENEM-VL and BLUEX are text-only; CondutaBench uses 140 items; Prosa-PT preserves native exclusions. Public MARCA contains 52 Portuguese and 52 English questions within the requested PT-BR group.')}</p>
      <p>${t('τ³ segue Sierra v1.0.1, ausente do catálogo original do Observatório. RR de S5 e DS foi reaproveitado do W&B de 08/11/2026; as outras 46 combinações foram avaliadas nesta rodada.','τ³ follows Sierra v1.0.1, absent from the original Observatory catalog. S5 and DS RR results were reused from W&B on November 8, 2026; the other 46 combinations were evaluated in this campaign.')}</p>
      <ul class="s5-protocols">${groups.flatMap(([,ids])=>ids).map(id=>`<li><strong>${escape(data.benchmarks[id].name)}:</strong> ${escape(en ? englishProtocols[id] : data.benchmarks[id].protocol)}</li>`).join('')}</ul>
      <p><a href="https://github.com/maritaca-ai/observatorio-maritaca/tree/${escape(data.source_commit)}">${t('Código fixado do Observatório','Pinned Observatory code')}</a> · <a href="https://github.com/sierra-research/tau2-bench/tree/${escape(data.tau3_source_commit)}">Sierra τ³ v1.0.1</a> · <a href="${source}">${t('Resultados e recibos no W&B','Results and receipts on W&B')}</a></p>
      </details>
      <div class="s5-downloads"><a href="${escape(download)}" download>${t('Baixar todos os resultados (JSON)','Download all results (JSON)')}</a><p>${t('Resultados por modelo:','Results by model:')} ${models.map(id=>`<a href="${escape(modelDirectory+id+'.json')}" download>${escape(data.models[id])}</a>`).join(' · ')}</p></div>
    </section>`;
  }
  return {render, groups};
});
