# Auditoria ponta-a-ponta — aluguer de powerbanks GoatCharge

Data: 2026-12-01 · Âmbito: `worker/worker.js` (Cloudflare Worker, Bajie/ChargeNow + Stripe) e `index.html` (app React, fonte em `frontend/app.jsx`).

Referências:
- `v5.1:L…` = worker original, tal como estava em produção (commit `ac741bf`).
- `worker.js:L…` = versão corrigida v5.2.
- `app.jsx:L…` = `frontend/app.jsx` corrigido.

Não há ficheiros de design separados no repositório: o design é o próprio `index.html` (bundle).

---

## 1. Bugs e riscos críticos (P0 / P1)

| # | Prio | Problema (facto no código) | Impacto | Estado |
|---|------|----------------------------|---------|--------|
| 1 | **P0** | Sem `STRIPE_WEBHOOK_SECRET`, o webhook do Stripe aceitava **qualquer** pedido (`v5.1:L404` `if (!secret) return true`). Além disso, os dados do pagamento eram lidos do corpo do evento sem confirmação junto do Stripe (`v5.1:L603`). | Bastava um POST forjado para pedir à Bajie que libertasse uma powerbank sem pagamento. | **Corrigido**: a assinatura é obrigatória, eventos com mais de 5 min são recusados e o PaymentIntent é sempre relido no Stripe (`worker.js:L488`, `L728`). |
| 2 | **P0** | O callback `/webhook/bajie-rent` não tinha autenticação (`v5.1:L626-641`). Qualquer pessoa podia chamar `?orderId=X&status=0` (falhou) ou `status=2` (devolvida). | Reembolso total a quem ainda tem a powerbank, ou fecho antecipado de um aluguer (cobra menos). | **Corrigido**: o URL do callback leva um token HMAC `&k=` por encomenda (`worker.js:L774`). |
| 3 | **P0** | Ejeção duplicada: o Stripe reenvia eventos (retries/timeouts) e cada reenvio chamava `/rent/order/create` de novo (`v5.1:L602-618`). A chamada à Bajie pode demorar até 8 s, o que aumenta a probabilidade de retry. | Duas powerbanks por um pagamento. Pior ainda: se a 2.ª ejeção falhasse, `failRental` **reembolsava o aluguer que estava ativo**. | **Corrigido**: bloqueio `eject:<orderId>` + verificação de aluguer/histórico existentes (`worker.js:L740`). |
| 4 | **P0** | Timeout da Bajie na ejeção = falha (`v5.1:L615-617`). Nesse caso o `bajieCall` devolve `code 5040` e o código cancelava o pagamento, mas a máquina pode ter libertado a powerbank na mesma. | Powerbank grátis, sem registo. | **Corrigido**: em timeout/5xx a encomenda fica "pending" com alerta. O callback `status=1` ou o cron resolvem. Se não houver confirmação em 15 min, reembolsa e gera o alerta `eject_unconfirmed` (`worker.js:L507`). |
| 5 | **P1** | Cobrança por hora duplicada: o cron e o evento `BATTERY_IN` correm `tick()` em paralelo (`v5.1:L667`) e ambos podem cobrar a mesma hora. Não havia Idempotency-Key (`v5.1:L448`), nem na cobrança final (`v5.1:L384`). | 2 € a mais por hora em corridas paralelas. | **Corrigido**: `Idempotency-Key` em todas as cobranças (`hourly-<order>-<já coberto>`, `final-<order>`) e `tick` disparado por eventos limitado a 1/min. |
| 6 | **P1** | A app mostrava "Desbloqueada" logo após o pagamento, sem saber se a powerbank saiu (`ScreenSuccess`). Em produção (`demoMode=false`) **nunca** chegava ao ecrã "Sessão concluída". O contador era local e voltava a zero ao recarregar. | Utilizador vê "sucesso" quando a ejeção falhou. Contador continua depois da devolução. Ao recarregar pode pagar outra vez. | **Corrigido**: novo `GET /rental/:orderId` (`worker.js:L636`) + polling na app (`app.jsx:L2542`). O estado é guardado no telemóvel e retomado depois de recarregar. |
| 7 | **P1** | Os ecrãs de sessão e recibo limitavam o custo a 5 € (`Math.min(custo, DEPOSIT)`), mas o backend cobra até 20 €. | Cliente vê 5 € e recebe 8 € de cobrança numa sessão de 4 h → disputas/chargebacks. | **Corrigido**: a app usa a mesma regra do worker (`priceFor`) e, no fim, os valores reais do servidor. O recibo mostra o depósito, o valor cobrado à parte e o reembolso, e a conta bate certo. |
| 8 | **P1** | Falhas silenciosas: reembolso falhado, cobrança final recusada, captura do depósito falhada e aluguer sem `tradeNo` só ficavam em `console.log` (`v5.1:L381-385`, `L298`, `L435`). | Dinheiro por devolver ou por cobrar sem ninguém saber. | **Corrigido**: alertas em KV (`alert:*`) e `GET /admin/alerts` (`worker.js:L968`). |
| 9 | **P1** | `/admin/rental/end` só apagava o registo (`v5.1:L786-791`): não cobrava nem reembolsava. | O depósito de 5 € ficava retido para sempre. | **Corrigido**: faz o fecho completo, como numa devolução (`{"fail":true}` para reembolso total). |
| 10 | P1 | Máquina offline: a app deixava avançar e o erro aparecia só no fim, como `machine_offline` (genérico). | Abandono e confusão. | **Corrigido**: botão "Cabine indisponível" desativado e mensagens acionáveis (`friendlyError`, `app.jsx:L331`). |
| 11 | P2 | `orderId` gerado com `Math.random` (`v5.1:L155`). | Previsível; agora também serve de chave de leitura do estado. | **Corrigido**: `crypto.getRandomValues`. |
| 12 | P2 | Um erro de rede **nosso** ao consultar a Bajie ficava em cache como "offline" durante 2 min (`v5.1:L192`). | Alugueres bloqueados sem razão. | **Corrigido**: os timeouts não vão para a cache. |
| 13 | P2 | `/webhook/bajie` sem autenticação. | Qualquer pessoa pode marcar uma cabine como offline (bloqueia alugueres 2 min) ou disparar `tick` em ciclo. | **Parcial**: o token `BAJIE_PUSH_TOKEN` é opcional; é preciso defini-lo e voltar a registar o push. |
| 14 | P2 | O link "Guarda este link" apontava para `goatspaces.com/s/1644825217` (domínio e cabine fixos no código). | Link errado. | **Corrigido**: usa o domínio atual e a cabine lida no QR. |
| 15 | P2 | O depósito é **capturado** quando a Bajie aceita o pedido, antes de confirmar a ejeção física (`startRental`). Se a ejeção falhar, há reembolso. | O Stripe não devolve as comissões de pagamentos reembolsados: perde-se ~0,25–0,30 € por falha. | Não alterado (simplicidade). Alternativa: capturar só no `status=1`. |
| 16 | P2 | `payment_method_types: card` no checkout, mas o texto da app fala em MB WAY. | Expectativa errada. | Por decidir: ativar MB WAY no Stripe ou tirar a referência. |
| 17 | P2 | Admin token na query string (`?t=`). | Pode aparecer em logs ou no histórico do browser. | Usar o header `x-admin-token` (já suportado). |
| 18 | P2 | `/checkout` sem limite de pedidos: cada chamada cria um Customer no Stripe. A app faz pré-carregamento no passo 2. | Lixo no Stripe; possível abuso. | Não alterado. |

---

## 2. Análise por área

### 2.1 Disparo e ejeção
- **Payload**: `POST /rent/order/create?deviceId=…&callbackURL=…` com Basic Auth (`bajieAuthHeader`). Sem corpo e com timeout de 8 s (`bajieCall`).
- **Duplo clique**:
  - O botão "Pagar" fica bloqueado durante o pedido (`next={paying ? null : goPay}`; `submitting` em `StripePayOverlay`).
  - Um PaymentIntent gera um único evento `amount_capturable_updated`; os retries do Stripe são travados pelo bloqueio `eject:`.
  - Depois de pagar, deixou de ser possível voltar ao ecrã de pagamento (`app.jsx:L2599`).
- **O que acontece se a API falhar** (facto, testado):
  - **"Não" claro da Bajie** (código ≠ 0): o pagamento é cancelado e o estado passa a `failed`. A app mostra "A powerbank não saiu — não te cobrámos nada".
  - **Timeout ou 5xx**: o estado fica `ejecting`. A app mostra "A libertar…"; a partir dos 45 s explica que demora mais do que o normal; aos 15 min o worker reembolsa e a app mostra `failed`.
- **Slot vazio ou avariado**: não há código específico. Depende da Bajie responder com código ≠ 0 ou com o callback `status=0` (**hipótese**, a confirmar na documentação).

### 2.2 Ciclo de vida e devolução
- **Início**: o webhook do Stripe pede a ejeção à Bajie. Com `code 0`, chama `startRental`, que captura os 5 € e começa a contar no relógio do servidor.
- **Devolução**: chega por 3 caminhos, que convergem em `endRental`:
  - callback `status=2`;
  - cron a cada 5 min (`orderDetail.returnTime`);
  - evento `BATTERY_IN`, que dispara o `tick`.
- **Eventos duplicados ou fora de ordem**:
  - Duas devoluções resultam em 1 reembolso (Idempotency-Key `refund-<order>` + bloqueio `ending:`). Testado.
  - Um `status=0` que chega depois da devolução já não reembolsa nada (`failRental` ignora encomendas fechadas). Testado.
  - Um `status=1` que chega depois de um timeout inicia o aluguer normalmente. Testado.
- **Devolução noutra estação**: o `orderDetail` é consultado por `tradeNo`, por isso não depende da cabine (**hipótese**: confirmar que a Bajie devolve `returnTime` para devoluções noutra cabine e o nome do campo `returnCabinnetId`).
- **Perda de eventos**: o cron é a rede de segurança. Exceção: um aluguer sem `tradeNo` não pode ser consultado pelo cron e só fecha pelo callback. Agora gera um alerta após 1 h.

### 2.3 Cálculo e cobrança
- **Regra** (`rentalPrice`): 2 € por hora iniciada, mínimo 1 h, máximo 20 € por aluguer. O depósito de 5 € cobre as horas 1–2. A partir da 3.ª hora, cobra 2 €/h à parte (off-session). Na devolução, reembolsa o excesso ou cobra o que falta.
- **Fuso horário**: as datas da Bajie sem fuso são lidas como UTC+8 (`parseBajieTime`). A hora de devolução é limitada entre o início e o momento atual, para nunca inflacionar a conta. Testado (**hipótese**: confirmar que a Bajie usa sempre UTC+8).
- **Powerbank não devolvida ou perdida**: a cobrança para nos 20 €. Agora gera o alerta `powerbank_maybe_lost` após 48 h. Não existe "taxa de perda" além dos 20 €: é uma decisão de negócio.
- **Pagamentos recusados**:
  - Volta a tentar após 1 h, com nova chave de idempotência por tentativa.
  - Gera o alerta `charge_failed`, e na devolução `unpaid_balance` se ficar valor por cobrar.
  - A app mostra o aviso "pagamento recusado".
- **SCA/3DS** em cobranças off-session (**hipótese**): o Stripe pode recusar com `authentication_required`. Fica registado como `charge_failed`.
- **Reconciliação Bajie ↔ Stripe**: o `history` guarda `bajieOrderAmount` (preço que a Bajie calculou) ao lado de `priceCents`. Comparar periodicamente em `/admin/history`.

### 2.4 Design / Frontend ↔ Backend

| Estado no backend | O que a app mostra (depois da correção) |
|---|---|
| Cabine offline (`GET /cabinet` → `ok:false`) | Badge "indisponível" + botão "Cabine indisponível" desativado + "Verificar outra vez" |
| Checkout recusado (`machine_offline`, rede, QR) | Aviso com a ação a tomar (`friendlyError`) |
| Pago, à espera do webhook (`waiting_payment`) / a ejetar (`ejecting`) | "A libertar a powerbank…"; aos 45 s explicação + contacto; aos 15 min "Tentar outra vez" |
| Ejeção falhou / timeout (`failed`) | "A powerbank não saiu — não te cobrámos nada" + "Tentar outra vez" |
| Ativa (`active`) | "Desbloqueada" → sessão ao vivo com o relógio do **servidor** (o desvio de relógio do telemóvel é compensado) |
| Pagamento por hora recusado (`paymentProblem`) | Aviso vermelho na sessão ao vivo |
| Devolvida (`ended`) | Recibo com tempo, custo, depósito, valor cobrado à parte e reembolso **reais** |
| Recarregar / fechar e reabrir | Retoma pelo `localStorage` (`goat_order`) + polling (4 s a ejetar, 15 s em uso) |

Limitações que ficam (factos):
- **Número do slot**: a API usada não o devolve, por isso não aparece.
- **Slots disponíveis**: a app lê `d.data.slots`, que o worker não devolve; mostra o valor fixo (6).
- **Retoma da sessão**: só funciona no mesmo browser/telemóvel (localStorage). O link de sessão noutro aparelho abre a página, mas sem o estado.
- **Polling a cada 15 s**: o ecrã de recibo pode aparecer até ~15 s depois da devolução (e até 5 min, se a Bajie só reportar pelo cron).

### 2.5 Logs, alertas e pontos cegos
- **Alertas novos** (`GET /admin/alerts?t=…`):
  - `charge_failed`, `unpaid_balance`, `refund_failed`, `fail_refund_failed`;
  - `deposit_capture_failed`, `eject_no_answer`, `eject_unconfirmed`;
  - `rental_without_tradeNo`, `powerbank_maybe_lost`.
- **Ainda cegos**:
  - Ninguém é avisado ativamente (não há email ou push): é preciso consultar `/admin/alerts`. Próximo passo simples: um Cloudflare Email Worker ou um webhook para o Slack/Telegram dentro de `alert()`.
  - O KV do Cloudflare é *eventualmente consistente* (até ~60 s entre regiões), por isso os bloqueios `eject:` e `ending:` são de "melhor esforço". O dinheiro está protegido pelas Idempotency-Keys do Stripe (fortes). O risco que sobra é a ejeção duplicada, que só acontece se um retry do Stripe cair noutra região em menos de ~60 s (baixo). A solução forte seria um Durable Object.

---

## 3. Factos vs. hipóteses a confirmar com a Bajie

Factos: tudo o que está nas secções 1–2 com referência a linhas foi verificado no código e, quando indicado, em testes automáticos.

Confirmar na documentação ou nos logs reais da Bajie:
1. `code 0` em `/rent/order/create` significa "pedido aceite" ou "powerbank ejetada"? E vem sempre com `data.tradeNo`?
2. O callback chega como form-urlencoded ou JSON? Os estados são `0` = falhou, `1` = levantada e `2` = devolvida? A Bajie mantém os parâmetros `&k=` do `callbackURL`? (Se não mantiver, os callbacks passam a dar 401 e tudo fica dependente do cron de 5 min. Verificar nos logs no primeiro aluguer.)
3. As datas (`borrowTime`, `returnTime`) estão sempre em UTC+8 e neste formato?
4. `/rent/cabinet/query` com `code 0` garante que a cabine está online **e** tem baterias? Que campo indica as baterias disponíveis e o slot?
5. Uma devolução noutra cabine aparece em `orderDetail` do mesmo `tradeNo`?
6. A Bajie deduplica pedidos de aluguer repetidos?
7. No push de eventos, `eventData.cabinetId` é igual ao `deviceId` (ex.: `BJM12610`)?

---

## 4. Plano de testes

### 4.1 Unitários / integração (automáticos, já incluídos)
`node --test worker/worker.test.mjs` simula Stripe, Bajie e KV e cobre 13 cenários, todos a passar:
- fluxo normal (30 min: paga 2 €, reembolso de 3 €);
- reenvio do evento pelo Stripe (1 ejeção);
- assinatura inválida ou em falta;
- Bajie recusa;
- Bajie dá timeout (sem reembolso imediato; reembolso + alerta aos 15 min);
- timeout seguido de callback `status=1`;
- callback forjado;
- 2 ticks em paralelo (1 cobrança);
- horas de cron em atraso recuperadas;
- máximo de 20 €;
- cartão recusado (alerta + espera de 1 h);
- devolução detetada 2 vezes + `status=0` tardio;
- UTC+8.

Testes de UI (Playwright, com o worker simulado) verificaram:
- cabine offline (botão desativado);
- "A libertar…";
- retoma depois de recarregar, com o relógio do servidor (02:10) e 6,00 €;
- aviso de cartão recusado;
- recibo final (6 € = 5 € + 2 € − 1 €);
- ecrã de falha;
- aviso `machine_offline` no checkout.

### 4.2 Sandbox (Stripe test mode + cabine real ou de teste)
1. Cartão `4242…`: alugar, levantar, devolver ao fim de 5 min. Esperado: 2 € cobrados e 3 € reembolsados; a app passa sozinha para o recibo.
2. Cartão 3DS `4000 0027 6000 3184`: confirmar o redirect, a retoma (`?redirect_status=succeeded`) e o ecrã "A libertar…".
3. Com o mesmo cartão `…3184` (pede autenticação em **todas** as transações, incluindo as off-session): manter 2h05 e verificar `charge_failed` (`authentication_required`) + aviso na app. Isto também testa o risco SCA.
4. `stripe events resend <evt_id>` 3 vezes: tem de haver 1 só ejeção (log `duplicate Stripe event`).
5. Devolver noutra cabine: confirmar o fecho e o `returnCabinet` em `/admin/history`.

### 4.3 Simulação de falhas
- Desligar a cabine da corrente/rede: a app mostra "Cabine indisponível". Se desligar depois do pagamento, aparece `failed` e o pagamento é cancelado.
- Cabine sem baterias: ver a resposta da Bajie e confirmar o reembolso + mensagem (hipótese 4).
- Bloquear o callback (URL errado de propósito): o cron tem de fechar o aluguer em ≤ 5 min.
- `POST /webhook/bajie-rent?orderId=X&status=0` sem `k`: tem de responder 401.

### 4.4 Fluxos de UI
- Recarregar em cada passo depois de pagar (a ejetar / ativa / devolvida).
- Fechar o separador durante a sessão e reabrir: o contador mantém-se.
- Modo avião durante "A libertar…": o polling continua quando a rede volta.
- Duplo toque rápido em "Pagar" e em "Começar": 1 checkout por pagamento.

---

## 5. Antes de publicar (obrigatório)
1. **`STRIPE_WEBHOOK_SECRET` tem de estar definido** no Worker. Sem ele, todos os eventos do Stripe são agora recusados e nenhuma powerbank sai. Confirmar em `GET /status`.
2. Publicar o worker com **0 alugueres ativos** (`GET /admin/rentals`). Os callbacks de encomendas antigas não trazem `k` e são recusados (o cron trata delas se tiverem `tradeNo`).
3. Opcional: definir `BAJIE_PUSH_TOKEN` e chamar `POST /admin/bajie/register`.
4. Depois do primeiro aluguer real, ver nos logs o `Bajie rent callback →` (confirma a hipótese 2) e consultar `/admin/alerts`.
5. **Atenção**: o `index.html` é um bundle gerado por uma ferramenta de design. Se o voltares a exportar dessa ferramenta, estas correções perdem-se. O código-fonte corrigido está em `frontend/app.jsx`; reconstrói-se com `python3 tools/bundle.py build`.

---

## 6. Alteração v5.3 (2026-12-02): modelo de cobrança simplificado

Motivo: em produção houve casos de "cobra mas a powerbank não sai". Nos logs, dois alugueres na BJM12614 foram "devolvidos" 5 e 6 min depois do pedido e foram cobrados 2 €.

- Os 5 € ficam **reservados** (o PaymentIntent fica em `requires_capture`) enquanto a powerbank está fora. Nada é cobrado no início.
- Na devolução: `finalPrice` = 0 se a duração for ≤ `FREE_SECONDS` (8 min); senão é 2 € por hora iniciada, até 20 €. Captura-se até 5 € da reserva e o resto é libertado. Acima de 5 € há uma cobrança off-session única. Deixa de haver reembolsos.
- Deixa de haver cobranças por hora no cron.
- Não devolvida ao fim de 6 dias (a reserva expira aos 7): cobra 20 € e fecha (alerta `powerbank_lost`).
- Atualizados os textos da app e o `legal.html` (secções 3, 5 e 6).
- Testes: 18/18.
