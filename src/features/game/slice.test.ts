import { configureStore } from "@reduxjs/toolkit";
import { MAX_LOGS, upgradeDefinitions } from "@/features/game/constants";
import {
  buyUpgrade,
  createInitialGameState,
  gameReducer,
  prepareOrder,
  runProductionTick,
} from "@/features/game/slice";
import { calculateUpgradeCost } from "@/features/game/utils";

function createTestStore(initialGame = createInitialGameState(1_000)) {
  return configureStore({
    reducer: {
      game: gameReducer,
    },
    preloadedState: {
      game: initialGame,
    },
  });
}

describe("game slice", () => {
  it("increments manual counters on manual click", () => {
    const store = createTestStore();

    store.dispatch(prepareOrder());

    const game = store.getState().game;

    expect(game.orders).toBe(1);
    expect(game.totalClicks).toBe(1);
    expect(game.manualOrders).toBe(1);
    expect(game.logs[0]).toMatchObject({
      type: "manual",
      message: expect.stringContaining("+1 entregas confirmadas"),
    });
  });

  it("buys an upgrade when the player has enough orders and grows the next cost", () => {
    const initialGame = createInitialGameState(1_000);
    initialGame.orders = 1_000;
    const baseCost = upgradeDefinitions.worker.baseCost;
    const firstCost = calculateUpgradeCost(baseCost, 1);
    const secondCost = calculateUpgradeCost(baseCost, 2);
    const store = createTestStore(initialGame);

    store.dispatch(buyUpgrade("worker"));

    let game = store.getState().game;

    expect(game.orders).toBe(1_000 - baseCost);
    expect(game.upgrades.worker.owned).toBe(1);
    expect(game.upgrades.worker.currentCost).toBe(firstCost);
    expect(game.logs[0]).toMatchObject({
      type: "purchase",
      upgradeId: "worker",
    });

    store.dispatch(buyUpgrade("worker"));

    game = store.getState().game;

    expect(game.upgrades.worker.owned).toBe(2);
    expect(game.upgrades.worker.currentCost).toBe(secondCost);
    expect(game.upgrades.worker.currentCost).toBeGreaterThan(firstCost);
  });

  it("ignores an upgrade purchase when there are not enough orders", () => {
    const store = createTestStore();
    const previousGame = store.getState().game;

    store.dispatch(buyUpgrade("truck"));

    expect(store.getState().game).toEqual(previousGame);
  });

  it("produces automatic orders on elapsed production ticks", () => {
    const initialGame = createInitialGameState(1_000);
    initialGame.orders = 5;
    initialGame.upgrades.worker.owned = 2;
    const store = createTestStore(initialGame);

    store.dispatch(runProductionTick(4_000));

    const game = store.getState().game;

    expect(game.orders).toBe(11);
    expect(game.automaticOrders).toBe(6);
    expect(game.lastTickAt).toBe(4_000);
    expect(game.logs[0]).toMatchObject({
      type: "auto",
      message: expect.stringContaining("+6 pedidos"),
    });
  });

  it("keeps only the most recent logs up to the configured limit", () => {
    const store = createTestStore();

    for (let index = 0; index < MAX_LOGS + 3; index += 1) {
      store.dispatch(prepareOrder());
    }

    const logs = store.getState().game.logs;

    expect(logs).toHaveLength(MAX_LOGS);
    expect(logs.every((log) => log.type === "manual")).toBe(true);
    expect(logs.some((log) => log.message.includes("Centro logístico inicializado"))).toBe(false);
  });
});
