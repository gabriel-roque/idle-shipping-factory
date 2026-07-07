import type { GameState } from "@/features/game/types";
import { createInitialGameState } from "@/features/game/slice";

const STORAGE_KEY = "idle-shipping-factory::game-state";

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function isValidSnapshot(value: unknown): value is GameState {
  if (!value || typeof value !== "object") {
    return false;
  }

  const snapshot = value as Partial<GameState>;
  return (
    typeof snapshot.orders === "number" &&
    typeof snapshot.totalClicks === "number" &&
    typeof snapshot.manualOrders === "number" &&
    typeof snapshot.automaticOrders === "number" &&
    typeof snapshot.sessionStartedAt === "number" &&
    typeof snapshot.lastTickAt === "number" &&
    Array.isArray(snapshot.logs) &&
    typeof snapshot.upgrades === "object" &&
    snapshot.upgrades !== null
  );
}

export function loadGameState() {
  if (!isBrowser()) {
    return createInitialGameState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialGameState();
    }

    const parsed = JSON.parse(raw);
    return isValidSnapshot(parsed) ? parsed : createInitialGameState();
  } catch {
    return createInitialGameState();
  }
}

export function saveGameState(state: GameState) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
