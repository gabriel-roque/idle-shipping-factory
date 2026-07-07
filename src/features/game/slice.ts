import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { MAX_OFFLINE_MS, upgradeDefinitions } from "@/features/game/constants";
import type { GameState, UpgradeId } from "@/features/game/types";
import {
  calculateUpgradeCost,
  createLog,
  getOrdersPerClick,
  getOrdersPerSecond,
  prependLog,
} from "@/features/game/utils";

export function createInitialGameState(now = Date.now()): GameState {
  return {
    orders: 0,
    totalClicks: 0,
    manualOrders: 0,
    automaticOrders: 0,
    sessionStartedAt: now,
    lastTickAt: now,
    logs: [createLog("manual", "Centro logístico inicializado. A primeira doca está pronta.", { timestamp: now })],
    upgrades: {
      worker: { owned: 0, currentCost: upgradeDefinitions.worker.baseCost },
      conveyor: { owned: 0, currentCost: upgradeDefinitions.conveyor.baseCost },
      truck: { owned: 0, currentCost: upgradeDefinitions.truck.baseCost },
      fastPackaging: { owned: 0, currentCost: upgradeDefinitions.fastPackaging.baseCost },
    },
  };
}

const gameSlice = createSlice({
  name: "game",
  initialState: createInitialGameState(),
  reducers: {
    hydrateGame(_, action: PayloadAction<GameState | null | undefined>) {
      return action.payload ?? createInitialGameState();
    },
    prepareOrder(state) {
      const amount = getOrdersPerClick(state.upgrades);
      state.orders += amount;
      state.totalClicks += 1;
      state.manualOrders += amount;
      state.logs = prependLog(
        state.logs,
        createLog("manual", `Pedido preparado manualmente. +${amount} entregas confirmadas.`),
      );
    },
    buyUpgrade(state, action: PayloadAction<UpgradeId>) {
      const upgradeId = action.payload;
      const upgrade = state.upgrades[upgradeId];
      const definition = upgradeDefinitions[upgradeId];

      if (state.orders < upgrade.currentCost) {
        return;
      }

      state.orders -= upgrade.currentCost;
      upgrade.owned += 1;
      upgrade.currentCost = calculateUpgradeCost(definition.baseCost, upgrade.owned);
      state.logs = prependLog(
        state.logs,
        createLog(
          "purchase",
          `${definition.name} adquirido. Operacao ampliada para nivel ${upgrade.owned}.`,
          { upgradeId },
        ),
      );
    },
    runProductionTick(state, action: PayloadAction<number>) {
      const now = action.payload;
      const cappedNow = Math.min(now, state.lastTickAt + MAX_OFFLINE_MS);
      const elapsedSeconds = Math.floor((cappedNow - state.lastTickAt) / 1000);

      if (elapsedSeconds <= 0) {
        return;
      }

      const ordersPerSecond = getOrdersPerSecond(state.upgrades);
      const produced = ordersPerSecond * elapsedSeconds;

      state.lastTickAt += elapsedSeconds * 1000;

      if (produced <= 0) {
        return;
      }

      state.orders += produced;
      state.automaticOrders += produced;
      state.logs = prependLog(
        state.logs,
        createLog("auto", `Linha automatica entregou +${produced} pedidos em ${elapsedSeconds}s.`),
      );
    },
    resetGame() {
      return createInitialGameState();
    },
  },
});

export const { hydrateGame, prepareOrder, buyUpgrade, runProductionTick, resetGame } =
  gameSlice.actions;

export const gameReducer = gameSlice.reducer;
