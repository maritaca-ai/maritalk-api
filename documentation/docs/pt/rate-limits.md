---
id: rate-limits
title: Rate Limits
---

# Rate Limits

Os **Rate Limits** são mecanismos que controlam quantas requisições ou operações podem ser feitas em um período de tempo específico. Essa prática é muito comum em diversas APIs, pois ajuda a prevenir abusos e evitar sobrecargas.

## Por que Rate Limits são importantes?

1. **Proteção contra abuso e ataques contra a API**  
   Ao impor limites de requisição, evitamos que um agente mal-intencionado possa fazer inúmeras chamadas à API para sobrecarregá-la ou interromper o serviço.

2. **Estabilidade do sistema e qualidade de serviço**  
   Ao limitar o número de requisições, garantimos uma distribuição mais equilibrada dos recursos. Dessa forma, quando alguém excede o número de solicitações, o desempenho para os demais usuários não é afetado. Isso assegura que todos tenham acesso equitativo aos recursos e mantém a qualidade do serviço.

## Como funciona o Rate Limit?

**Limite por usuário (user-level rate limit)**  
Estabelece quantas requisições cada usuário ou api_key pode fazer dentro de um período específico. Os rate limits são medidos de duas maneiras:

* RPM (Requisições por minuto)
* TPM (Tokens por minuto)

O limite é atingido quando qualquer uma dessas métricas (RPM ou TPM) chega ao valor máximo. Por exemplo, se você puder enviar 10 requisições por minuto (RPM = 10) e 100 tokens por minuto (TPM = 100), então enviar 9 requisições que somem 1000 tokens consumiria seu limite de tokens primeiro, mesmo que você ainda não tenha atingido as 10 requisições no mesmo minuto.

Observação:

* Rate limits variam por modelo usado.
* Para demandas ainda maiores, por favor nos contate em suporte@maritaca.ai


## Níveis de uso

Seu tier é definido pelo valor acumulado em compras de créditos. Assim que o pagamento é confirmado, seus rate limits aumentam automaticamente se o total comprado atingir um novo tier. Não é necessário consumir os créditos para liberar os novos limites.

**Observação:** créditos iniciais gratuitos e cupons não contam para subir de tier, apenas compras de créditos. A primeira compra já libera o Tier 1 ou superior, conforme o valor comprado.

<div className="tier-grid">
  <div className="tier-card">
    <div className="tier-chip">Tier 0</div>
    <p className="tier-meta">Total em compras de créditos: R$ 0</p>
    <p className="tier-note">Para começar a testar</p>
  </div>
  <div className="tier-card">
    <div className="tier-chip">Tier 1</div>
    <p className="tier-meta">Total em compras de créditos: qualquer valor</p>
    <p className="tier-note">Assim que o primeiro pagamento for confirmado</p>
  </div>
  <div className="tier-card">
    <div className="tier-chip">Tier 2</div>
    <p className="tier-meta">Total em compras de créditos: R$ 100</p>
    <p className="tier-note">Mais fôlego para protótipos</p>
  </div>
  <div className="tier-card">
    <div className="tier-chip">Tier 3</div>
    <p className="tier-meta">Total em compras de créditos: R$ 500</p>
    <p className="tier-note">Para workloads consistentes</p>
  </div>
  <div className="tier-card">
    <div className="tier-chip">Tier 4</div>
    <p className="tier-meta">Total em compras de créditos: R$ 2.000</p>
    <p className="tier-note">Operação em produção</p>
  </div>
  <div className="tier-card">
    <div className="tier-chip">Tier 5</div>
    <p className="tier-meta">Total em compras de créditos: R$ 5.000</p>
    <p className="tier-note">Altos volumes e squads</p>
  </div>
</div>

## Limites por tier

O `S5.1`, o `S5`, o `S5-br-sp` e o `S5-nano` têm os mesmos limites em todos os tiers (cada modelo com a sua própria cota).

<div className="tier-grid tier-grid--wide">
  <div className="tier-card tier-card--table">
    <div className="tier-chip">Tier 0</div>
    <p className="tier-meta">Entrada moderada para testes</p>
    <table className="tier-table">
      <thead>
        <tr>
          <th>Modelo</th><th>RPM</th><th>TPM In</th><th>TPM Out</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>S5.1</td><td>180</td><td>128k</td><td>10k</td></tr>
        <tr><td>S5</td><td>180</td><td>128k</td><td>10k</td></tr>
        <tr className="model-generation-divider"><th colSpan={4}><span className="model-generation-label">Modelos da geração anterior</span></th></tr>
        <tr><td>Geração 4</td><td>180</td><td>128k</td><td>10k</td></tr>
        <tr><td>Geração 4, compacto</td><td>180</td><td>128k</td><td>10k</td></tr>
        <tr><td>Geração 3</td><td>180</td><td>128k</td><td>10k</td></tr>
        <tr><td>Geração 3.1</td><td>180</td><td>128k</td><td>10k</td></tr>
        <tr><td>Geração 3, compacto</td><td>180</td><td>128k</td><td>10k</td></tr>
      </tbody>
    </table>
  </div>

  <div className="tier-card tier-card--table">
    <div className="tier-chip">Tier 1</div>
    <p className="tier-meta">Para MVPs e primeiros clientes</p>
    <table className="tier-table">
      <thead>
        <tr>
          <th>Modelo</th><th>RPM</th><th>TPM In</th><th>TPM Out</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>S5.1</td><td>3.000</td><td>2M</td><td>200k</td></tr>
        <tr><td>S5</td><td>3.000</td><td>2M</td><td>200k</td></tr>
        <tr className="model-generation-divider"><th colSpan={4}><span className="model-generation-label">Modelos da geração anterior</span></th></tr>
        <tr><td>Geração 4</td><td>3.000</td><td>2M</td><td>200k</td></tr>
        <tr><td>Geração 4, compacto</td><td>3.000</td><td>2M</td><td>200k</td></tr>
        <tr><td>Geração 3</td><td>3.000</td><td>2M</td><td>200k</td></tr>
        <tr><td>Geração 3.1</td><td>3.000</td><td>2M</td><td>200k</td></tr>
        <tr><td>Geração 3, compacto</td><td>3.000</td><td>2M</td><td>200k</td></tr>
      </tbody>
    </table>
  </div>

  <div className="tier-card tier-card--table">
    <div className="tier-chip">Tier 2</div>
    <p className="tier-meta">Escalando com segurança</p>
    <table className="tier-table">
      <thead>
        <tr>
          <th>Modelo</th><th>RPM</th><th>TPM In</th><th>TPM Out</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>S5.1</td><td>4.500</td><td>4M</td><td>350k</td></tr>
        <tr><td>S5</td><td>4.500</td><td>4M</td><td>350k</td></tr>
        <tr className="model-generation-divider"><th colSpan={4}><span className="model-generation-label">Modelos da geração anterior</span></th></tr>
        <tr><td>Geração 4</td><td>4.500</td><td>4M</td><td>350k</td></tr>
        <tr><td>Geração 4, compacto</td><td>6.000</td><td>4M</td><td>400k</td></tr>
        <tr><td>Geração 3</td><td>4.500</td><td>4M</td><td>350k</td></tr>
        <tr><td>Geração 3.1</td><td>4.500</td><td>4M</td><td>350k</td></tr>
        <tr><td>Geração 3, compacto</td><td>6.000</td><td>4M</td><td>400k</td></tr>
      </tbody>
    </table>
  </div>

  <div className="tier-card tier-card--table">
    <div className="tier-chip">Tier 3</div>
    <p className="tier-meta">Fluxos intensos</p>
    <table className="tier-table">
      <thead>
        <tr>
          <th>Modelo</th><th>RPM</th><th>TPM In</th><th>TPM Out</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>S5.1</td><td>6.000</td><td>6M</td><td>500k</td></tr>
        <tr><td>S5</td><td>6.000</td><td>6M</td><td>500k</td></tr>
        <tr className="model-generation-divider"><th colSpan={4}><span className="model-generation-label">Modelos da geração anterior</span></th></tr>
        <tr><td>Geração 4</td><td>6.000</td><td>6M</td><td>500k</td></tr>
        <tr><td>Geração 4, compacto</td><td>15.000</td><td>20M</td><td>800k</td></tr>
        <tr><td>Geração 3</td><td>6.000</td><td>6M</td><td>500k</td></tr>
        <tr><td>Geração 3.1</td><td>6.000</td><td>6M</td><td>500k</td></tr>
        <tr><td>Geração 3, compacto</td><td>15.000</td><td>20M</td><td>800k</td></tr>
      </tbody>
    </table>
  </div>

  <div className="tier-card tier-card--table">
    <div className="tier-chip">Tier 4</div>
    <p className="tier-meta">Produção em larga escala</p>
    <table className="tier-table">
      <thead>
        <tr>
          <th>Modelo</th><th>RPM</th><th>TPM In</th><th>TPM Out</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>S5.1</td><td>15.000</td><td>10M</td><td>1M</td></tr>
        <tr><td>S5</td><td>15.000</td><td>10M</td><td>1M</td></tr>
        <tr className="model-generation-divider"><th colSpan={4}><span className="model-generation-label">Modelos da geração anterior</span></th></tr>
        <tr><td>Geração 4</td><td>15.000</td><td>10M</td><td>1M</td></tr>
        <tr><td>Geração 4, compacto</td><td>30.000</td><td>50M</td><td>2M</td></tr>
        <tr><td>Geração 3</td><td>15.000</td><td>10M</td><td>1M</td></tr>
        <tr><td>Geração 3.1</td><td>15.000</td><td>10M</td><td>1M</td></tr>
        <tr><td>Geração 3, compacto</td><td>30.000</td><td>50M</td><td>2M</td></tr>
      </tbody>
    </table>
  </div>

  <div className="tier-card tier-card--table">
    <div className="tier-chip">Tier 5</div>
    <p className="tier-meta">Grandes operações</p>
    <table className="tier-table">
      <thead>
        <tr>
          <th>Modelo</th><th>RPM</th><th>TPM In</th><th>TPM Out</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>S5.1</td><td>30.000</td><td>20M</td><td>2M</td></tr>
        <tr><td>S5</td><td>30.000</td><td>20M</td><td>2M</td></tr>
        <tr className="model-generation-divider"><th colSpan={4}><span className="model-generation-label">Modelos da geração anterior</span></th></tr>
        <tr><td>Geração 4</td><td>30.000</td><td>20M</td><td>2M</td></tr>
        <tr><td>Geração 4, compacto</td><td>90.000</td><td>100M</td><td>10M</td></tr>
        <tr><td>Geração 3</td><td>30.000</td><td>20M</td><td>2M</td></tr>
        <tr><td>Geração 3.1</td><td>30.000</td><td>20M</td><td>2M</td></tr>
        <tr><td>Geração 3, compacto</td><td>90.000</td><td>100M</td><td>10M</td></tr>
      </tbody>
    </table>
  </div>
</div>
