# Plano Técnico — MVP Idle Shipping Factory

## Resumo
- [x] Criar SPA client-side com `Vite + React + TypeScript`.
- [x] Configurar `React Router` com rotas `/`, `/upgrades`, `/statistics`.
- [x] Adotar `shadcn/ui` para layout, `Card`, `Button`, `Badge`, `Progress`, `ScrollArea`, `Sheet` mobile.
- [x] Aplicar direção visual `industrial clean`: azul operacional + laranja de ação, contraste alto, usando ícones do ecossistema `shadcn` via `lucide-react` para dar leitura mais game-like à interface.
- [x] Persistir estado em `localStorage` com hidratação no boot e gravação a cada mudança relevante.
- [x] Centralizar regras de negócio em um módulo `game` com store única e selectors derivados.

## Interfaces e regras fixas
- [x] Definir `UpgradeId = "worker" | "conveyor" | "truck" | "fastPackaging"`.
- [x] Definir `UpgradeDefinition` com `id`, `name`, `description`, `baseCost`, `effectType`, `effectValue`, `icon`.
- [x] Padronizar `icon` como componente de `lucide-react`, evitando emoji e mantendo consistência visual entre navegação, upgrades, métricas e log.
- [x] Definir `GameState` com `orders`, `totalClicks`, `manualOrders`, `automaticOrders`, `sessionStartedAt`, `lastTickAt`, `logs`, `upgrades`.
- [x] Representar `upgrades` como mapa por `UpgradeId` com `owned` e `currentCost`; iniciar custos base em `25`, `100`, `350`, `50`.
- [x] Expor ações da store: `prepareOrder()`, `buyUpgrade(id)`, `runProductionTick(now)`, `hydrateGame(snapshot)`, `resetGame()`.
- [x] Calcular `ordersPerClick = 1 + owned(fastPackaging)`.
- [x] Calcular `ordersPerSecond = owned(worker) * 1 + owned(conveyor) * 3 + owned(truck) * 10`.
- [x] Calcular custo pós-compra com `Math.floor(baseCost * 1.15 ** owned)`.
- [x] Permitir compra só quando `orders >= currentCost`; ao comprar, debitar saldo, incrementar `owned`, recalcular custo e registrar log.
- [x] Limitar `logs` aos 8 eventos mais recentes, do mais novo para o mais antigo.
- [x] Persistir apenas estado bruto; recomputar derivadas na leitura.

## Etapa 1 — Tela Dashboard (`/`)
- [x] Montar shell principal com header fixo, navegação entre 3 telas e layout responsivo em `shadcn`.
- [x] Usar ícones `lucide-react` na navegação e nos cards principais para reforçar tema de operação logística com linguagem de game HUD.
- [x] Exibir KPIs `Pedidos entregues`, `Pedidos por clique`, `Pedidos por segundo` em cards.
- [x] Implementar ação manual com botão principal `Preparar Pedido`; clique incrementa `orders`, `totalClicks`, `manualOrders` usando `ordersPerClick`.
- [x] Implementar engine de produção automática com `setInterval` de `1000ms`; cada tick soma `ordersPerSecond` em `orders` e `automaticOrders`.
- [x] Calcular produção retomada após refresh usando `lastTickAt`, limitada a `8h`, para evitar salto infinito de saldo.
- [x] Exibir resumo rápido dos 3 upgrades automáticos `worker`, `conveyor`, `truck` com quantidade, custo atual e botão de compra.
- [x] Exibir log de eventos em `ScrollArea` com mensagens específicas por ação.
- [x] Associar cada evento do log a um ícone contextual de `lucide-react` para facilitar leitura rápida de ações do jogador.
- [x] Aplicar estados visuais de affordance: compra indisponível desabilitada, feedback claro de clique e atualização dos KPIs sem animação intrusiva.
- [x] Critério de aceite: usuário entra em `/`, clica, ganha pedidos, compra upgrade rápido, vê produção por segundo subir e log atualizar em tempo real.

## Etapa 2 — Tela Upgrades (`/upgrades`)
- [x] Criar lista completa dos 4 upgrades com `Card` do `shadcn`.
- [x] Mostrar em cada card: nome, descrição, quantidade adquirida, custo atual, efeito numérico e botão `Comprar`.
- [x] Exibir um ícone dedicado por upgrade usando `lucide-react`, com mapeamento inicial sugerido: `UserRound` para `worker`, `Cable` ou `Factory` para `conveyor`, `Truck` para `truck`, `PackagePlus` para `fastPackaging`.
- [x] Renderizar efeitos como texto fixo: `+1 pedido/s`, `+3 pedidos/s`, `+10 pedidos/s`, `+1 pedido/clique`.
- [x] Reusar a mesma ação `buyUpgrade(id)` da store; nenhuma regra duplicada na tela.
- [x] Exibir estado `comprável` versus `insuficiente` por cor, badge e `disabled`.
- [x] Mostrar resumo no topo com `Pedidos por clique atual` e `Pedidos por segundo atual`.
- [x] Atualizar custo imediatamente após compra, sempre usando a fórmula oficial e `Math.floor`.
- [x] Registrar evento específico por upgrade comprado.
- [x] Critério de aceite: usuário compra qualquer upgrade com saldo suficiente, vê custo crescer, quantidade subir e efeitos refletirem instantaneamente nesta tela e no dashboard.

## Etapa 3 — Tela Estatísticas (`/statistics`)
- [x] Exibir métricas globais: `Total de pedidos entregues`, `Total de cliques realizados`, `Pedidos enviados manualmente`, `Pedidos enviados automaticamente`, `Tempo de sessão`.
- [x] Acompanhar cada bloco de estatística com ícone `lucide-react` para manter sensação de painel de progresso de jogo.
- [x] Calcular `Tempo de sessão` como `Date.now() - sessionStartedAt`, formatado em `hh:mm:ss`.
- [x] Exibir `Eficiência operacional = min(99, 75 + totalUpgradesOwned * 2)`.
- [x] Exibir `Pedidos em fila = Math.floor(ordersPerSecond * 8 + totalUpgradesOwned * 3)`.
- [x] Exibir `Tempo médio de entrega = max(1, Number((12 - totalUpgradesOwned * 0.4).toFixed(1)))` minutos.
- [x] Exibir `Capacidade logística = 20 + totalUpgradesOwned * 15`.
- [x] Mostrar métricas simuladas em cards com microdescrição deixando claro que são indicadores do jogo.
- [x] Adicionar barra de progresso para `Eficiência operacional` com `Progress` do `shadcn`.
- [x] Garantir atualização reativa das estatísticas via selectors da store, sem polling extra.
- [x] Critério de aceite: ao clicar e comprar upgrades, todos os totais e indicadores simulados mudam de forma consistente e persistem após refresh.

## Testes e validação
- [x] Testar ações da store: clique manual, compra válida, compra inválida, tick automático, crescimento de custo, limite de logs.
- [x] Testar selectors: `ordersPerClick`, `ordersPerSecond`, custos atuais e 4 métricas simuladas.
- [x] Testar hidratação do `localStorage`: boot limpo, boot com save válido, save corrompido voltando ao estado inicial.
- [x] Testar integração de rotas: navegação entre `/`, `/upgrades`, `/statistics` sem perda de estado.
- [ ] Testar responsividade mínima em `375px`, `768px`, `1024px`, `1440px`.
- [ ] Validar acessibilidade básica: foco visível, contraste AA em light mode, `cursor-pointer` nos elementos clicáveis, ícones `lucide-react` com tamanho e contraste consistentes.
- [ ] Validar limpeza do `setInterval` para evitar tick duplicado em desenvolvimento.

## Assunções fechadas
- [x] MVP sem backend, autenticação ou multiplayer.
- [x] Estado salvo localmente por navegador via `localStorage`.
- [x] App em `Vite + React + TypeScript + React Router + shadcn/ui`.
- [x] Visual `industrial clean`, não neon/game arcade.
- [x] `resetGame()` existirá na store para debug e testes, mas sem botão exposto no MVP.
