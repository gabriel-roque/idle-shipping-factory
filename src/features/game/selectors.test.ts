import type { RootState } from "@/app/store";
import {
  createInitialGameState,
  selectOrdersPerClick,
  selectOrdersPerSecond,
  selectStatistics,
} from "@/features/game";

function createState() {
  const game = createInitialGameState(1_000);

  game.orders = 48;
  game.totalClicks = 12;
  game.manualOrders = 30;
  game.automaticOrders = 120;
  game.upgrades.worker.owned = 2;
  game.upgrades.conveyor.owned = 1;
  game.upgrades.truck.owned = 1;
  game.upgrades.fastPackaging.owned = 2;

  return { game } as RootState;
}

describe("game selectors", () => {
  it("calculates orders per click from manual upgrades", () => {
    expect(selectOrdersPerClick(createState())).toBe(3);
  });

  it("calculates orders per second from automatic upgrades", () => {
    expect(selectOrdersPerSecond(createState())).toBe(15);
  });

  it("derives simulated statistics from the current operation", () => {
    expect(selectStatistics(createState())).toEqual({
      totalDelivered: 150,
      totalClicks: 12,
      manualOrders: 30,
      automaticOrders: 120,
      sessionStartedAt: 1_000,
      operationalEfficiency: 87,
      queueOrders: 138,
      averageDeliveryTime: 9.6,
      logisticsCapacity: 110,
    });
  });
});
