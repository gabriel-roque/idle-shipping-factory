## MVP — Idle Shipping Factory

### Conceito

Jogo idle simples onde o usuário gerencia uma operação de entrega de pedidos.
O recurso principal é:

```txt
Pedidos entregues
```

Esse recurso serve como pontuação e também como moeda para comprar melhorias.

---

# Tela 1 — Dashboard

## Objetivo

Ser a tela principal do jogo, onde o usuário joga de fato.

## Funcionalidades

### 1. Indicadores principais

Exibir:

```txt
Pedidos entregues
Pedidos por clique
Pedidos por segundo
```

---

### 2. Ação manual

Botão:

```txt
📦 Preparar Pedido
```

Regra:

```txt
Cada clique soma pedidos conforme o valor atual de pedidos por clique.
```

Exemplo:

```txt
Pedidos por clique = 3
Clique no botão = +3 pedidos entregues
```

---

### 3. Produção automática

A cada 1 segundo, o jogo soma automaticamente:

```txt
Pedidos por segundo
```

Exemplo:

```txt
Pedidos por segundo = 5
A cada segundo = +5 pedidos entregues
```

---

### 4. Resumo de upgrades

Mostrar os 3 upgrades disponíveis com botão de compra rápido:

```txt
👷 Funcionário
⚙️ Esteira
🚚 Caminhão
```

---

### 5. Log de eventos

Registrar últimas ações:

```txt
Pedido preparado manualmente
Funcionário contratado
Esteira instalada
Caminhão comprado
```

Limite:

```txt
Últimos 8 eventos
```

---

# Tela 2 — Upgrades

## Objetivo

Ser a tela dedicada para evolução da fábrica de entregas.

## Funcionalidades

### 1. Lista completa de upgrades

Cada upgrade deve mostrar:

```txt
Nome
Descrição
Quantidade adquirida
Custo atual
Efeito
Botão Comprar
```

---

## Upgrades mínimos

### 👷 Funcionário

Descrição:

```txt
Ajuda a separar e embalar pedidos.
```

Efeito:

```txt
+1 pedido por segundo
```

Custo inicial:

```txt
25 pedidos
```

---

### ⚙️ Esteira

Descrição:

```txt
Automatiza a movimentação dos pacotes.
```

Efeito:

```txt
+3 pedidos por segundo
```

Custo inicial:

```txt
100 pedidos
```

---

### 🚚 Caminhão

Descrição:

```txt
Aumenta a capacidade de entrega.
```

Efeito:

```txt
+10 pedidos por segundo
```

Custo inicial:

```txt
350 pedidos
```

---

### 📦 Embalagem Rápida

Descrição:

```txt
Melhora a preparação manual dos pedidos.
```

Efeito:

```txt
+1 pedido por clique
```

Custo inicial:

```txt
50 pedidos
```

---

# Tela 3 — Estatísticas

## Objetivo

Mostrar o desempenho da operação logística.

## Funcionalidades

### 1. Métricas gerais

Exibir:

```txt
Total de pedidos entregues
Total de cliques realizados
Pedidos enviados manualmente
Pedidos enviados automaticamente
Tempo de sessão
```

---

### 2. Métricas operacionais simuladas

Exibir valores derivados do estado do jogo:

```txt
Eficiência operacional
Pedidos em fila
Tempo médio de entrega
Capacidade logística
```

---

## Regras das métricas simuladas

### Eficiência operacional

```txt
Começa em 75%
Aumenta conforme a quantidade de upgrades
Máximo de 99%
```

---

### Pedidos em fila

```txt
Baseado nos pedidos por segundo
Quanto maior a produção, maior a fila simulada
```

---

### Tempo médio de entrega

```txt
Começa alto
Diminui conforme a quantidade de upgrades
Mínimo de 1 minuto
```

---

### Capacidade logística

```txt
Baseada no total de upgrades comprados
```

---

# Regras globais do jogo

## 1. Recurso principal

```txt
Pedidos entregues
```

É usado para:

```txt
Pontuação
Moeda de compra
Progressão
```

---

## 2. Compra de upgrade

O jogador só pode comprar se tiver pedidos suficientes.

Exemplo:

```txt
Pedidos atuais: 120
Custo do upgrade: 100
Compra permitida
Novo saldo: 20
```

---

## 3. Aumento de custo

Após cada compra, o custo do upgrade aumenta.

Fórmula:

```txt
novoCusto = custoBase * 1.15 ^ quantidadeComprada
```

Arredondar para baixo:

```txt
Math.floor(...)
```

---

## 4. Produção por clique

Valor inicial:

```txt
1 pedido por clique
```

Aumenta com:

```txt
📦 Embalagem Rápida
```

---

## 5. Produção por segundo

Valor inicial:

```txt
0 pedidos por segundo
```

Aumenta com:

```txt
👷 Funcionário
⚙️ Esteira
🚚 Caminhão
```

---

# Navegação

```txt
Dashboard
Upgrades
Estatísticas
```

Pode ser feita com:

```txt
React Router
```

Rotas:

```txt
/              → Dashboard
/upgrades      → Upgrades
/statistics    → Estatísticas
```

---

# Estado mínimo do jogo

```js
{
  orders: 0,
  totalClicks: 0,
  manualOrders: 0,
  automaticOrders: 0,
  sessionStartedAt: Date.now(),
  logs: [],
  upgrades: []
}
```

---

# Critérios de conclusão

O MVP estará pronto quando o usuário conseguir:

```txt
Acessar 3 telas
Clicar para preparar pedidos
Comprar upgrades
Ver a produção automática funcionando
Ver custos aumentando
Ver estatísticas atualizadas
Ver log das ações
```

Esse é o menor escopo com 3 telas sem deixar o projeto parecer artificial.
