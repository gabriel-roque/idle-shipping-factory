import { createSelector } from "@reduxjs/toolkit";
import { QUICK_UPGRADE_IDS, upgradeDefinitions } from "@/features/game/constants";
import type { RootState } from "@/app/store";
import { getOrdersPerClick, getOrdersPerSecond, getUpgradeEffectLabel } from "@/features/game/utils";

export const selectGameState = (state: RootState) => state.game;
export const selectOrders = (state: RootState) => state.game.orders;
export const selectLogs = (state: RootState) => state.game.logs;
export const selectUpgrades = (state: RootState) => state.game.upgrades;

export const selectOrdersPerClick = createSelector(selectUpgrades, getOrdersPerClick);
export const selectOrdersPerSecond = createSelector(selectUpgrades, getOrdersPerSecond);

export const selectQuickUpgrades = createSelector(selectUpgrades, (upgrades) =>
  QUICK_UPGRADE_IDS.map((id) => ({
    ...upgradeDefinitions[id],
    currentCost: upgrades[id].currentCost,
    owned: upgrades[id].owned,
    effectLabel: getUpgradeEffectLabel(id),
  })),
);

export const selectAllUpgrades = createSelector(selectUpgrades, (upgrades) =>
  (Object.keys(upgradeDefinitions) as Array<keyof typeof upgradeDefinitions>).map((id) => ({
    ...upgradeDefinitions[id],
    currentCost: upgrades[id].currentCost,
    owned: upgrades[id].owned,
    effectLabel: getUpgradeEffectLabel(id),
  })),
);

export const selectTotalUpgradesOwned = createSelector(selectUpgrades, (upgrades) =>
  Object.values(upgrades).reduce((total, upgrade) => total + upgrade.owned, 0),
);

export const selectStatistics = createSelector(
  selectGameState,
  selectOrdersPerSecond,
  selectTotalUpgradesOwned,
  (game, ordersPerSecond, totalUpgradesOwned) => ({
    totalDelivered: game.manualOrders + game.automaticOrders,
    totalClicks: game.totalClicks,
    manualOrders: game.manualOrders,
    automaticOrders: game.automaticOrders,
    sessionStartedAt: game.sessionStartedAt,
    operationalEfficiency: Math.min(99, 75 + totalUpgradesOwned * 2),
    queueOrders: Math.floor(ordersPerSecond * 8 + totalUpgradesOwned * 3),
    averageDeliveryTime: Math.max(1, Number((12 - totalUpgradesOwned * 0.4).toFixed(1))),
    logisticsCapacity: 20 + totalUpgradesOwned * 15,
  }),
);
