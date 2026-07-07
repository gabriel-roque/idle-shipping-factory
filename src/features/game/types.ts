import type { LucideIcon } from "lucide-react";

export type UpgradeId = "worker" | "conveyor" | "truck" | "fastPackaging";
export type LogType = "manual" | "auto" | "purchase";
export type EffectType = "perSecond" | "perClick";

export interface UpgradeDefinition {
  id: UpgradeId;
  name: string;
  description: string;
  baseCost: number;
  effectType: EffectType;
  effectValue: number;
  icon: LucideIcon;
}

export interface UpgradeState {
  owned: number;
  currentCost: number;
}

export interface GameLog {
  id: string;
  message: string;
  timestamp: number;
  type: LogType;
  upgradeId?: UpgradeId;
}

export interface GameState {
  orders: number;
  totalClicks: number;
  manualOrders: number;
  automaticOrders: number;
  sessionStartedAt: number;
  lastTickAt: number;
  logs: GameLog[];
  upgrades: Record<UpgradeId, UpgradeState>;
}
