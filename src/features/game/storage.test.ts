import { createInitialGameState } from "@/features/game/slice";
import { loadGameState, saveGameState } from "@/features/game/storage";

const STORAGE_KEY = "idle-shipping-factory::game-state";

describe("game storage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T12:00:00.000Z"));
    vi.spyOn(Math, "random").mockReturnValue(0.123456);
  });

  it("boots with the initial state when localStorage is empty", () => {
    expect(loadGameState()).toEqual(createInitialGameState(Date.now()));
  });

  it("hydrates the saved snapshot when localStorage contains a valid save", () => {
    const snapshot = createInitialGameState(Date.now());
    snapshot.orders = 320;
    snapshot.totalClicks = 17;
    snapshot.manualOrders = 44;
    snapshot.automaticOrders = 276;
    snapshot.upgrades.worker.owned = 3;
    snapshot.upgrades.worker.currentCost = 38;
    snapshot.logs = [
      {
        id: "persisted-log",
        message: "Snapshot restaurado.",
        timestamp: Date.now(),
        type: "purchase",
        upgradeId: "worker",
      },
    ];

    saveGameState(snapshot);

    expect(loadGameState()).toEqual(snapshot);
  });

  it("falls back to the initial state when the stored JSON is corrupted", () => {
    window.localStorage.setItem(STORAGE_KEY, "{broken");

    expect(loadGameState()).toEqual(createInitialGameState(Date.now()));
  });

  it("falls back to the initial state when the stored snapshot shape is invalid", () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        orders: "not-a-number",
      }),
    );

    expect(loadGameState()).toEqual(createInitialGameState(Date.now()));
  });
});
