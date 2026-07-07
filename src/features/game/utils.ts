import { MAX_LOGS, upgradeDefinitions } from "@/features/game/constants";
import type { GameLog, GameState, UpgradeId } from "@/features/game/types";

export function calculateUpgradeCost(baseCost: number, owned: number) {
  return Math.floor(baseCost * 1.15 ** owned);
}

export function getOrdersPerSecond(upgrades: GameState["upgrades"]) {
  return (
    upgrades.worker.owned * upgradeDefinitions.worker.effectValue +
    upgrades.conveyor.owned * upgradeDefinitions.conveyor.effectValue +
    upgrades.truck.owned * upgradeDefinitions.truck.effectValue
  );
}

export function getOrdersPerClick(upgrades: GameState["upgrades"]) {
  return 1 + upgrades.fastPackaging.owned * upgradeDefinitions.fastPackaging.effectValue;
}

export function createLog(
  type: GameLog["type"],
  message: string,
  options?: Partial<Pick<GameLog, "upgradeId" | "timestamp">>,
): GameLog {
  const timestamp = options?.timestamp ?? Date.now();

  return {
    id: `${timestamp}-${Math.random().toString(16).slice(2, 8)}`,
    message,
    timestamp,
    type,
    upgradeId: options?.upgradeId,
  };
}

export function prependLog(logs: GameLog[], nextLog: GameLog) {
  return [nextLog, ...logs].slice(0, MAX_LOGS);
}

export function getUpgradeEffectLabel(id: UpgradeId) {
  const definition = upgradeDefinitions[id];
  return definition.effectType === "perClick"
    ? `+${definition.effectValue} pedido/clique`
    : `+${definition.effectValue} pedidos/s`;
}
