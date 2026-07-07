import { configureStore } from "@reduxjs/toolkit";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/features/game", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/features/game")>();

  return {
    ...actual,
    useGameLoop: vi.fn(),
  };
});

import { AppShell } from "@/app/app-shell";
import { createInitialGameState, gameReducer } from "@/features/game";

describe("AppShell routes", () => {
  it("keeps the current balance when navigating away from the dashboard", async () => {
    const initialGame = createInitialGameState(1_000);
    initialGame.orders = 42;
    const store = configureStore({
      reducer: {
        game: gameReducer,
      },
      preloadedState: {
        game: initialGame,
      },
    });
    const user = userEvent.setup();

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={["/"]}>
          <AppShell />
        </MemoryRouter>
      </Provider>,
    );

    const header = screen.getByRole("banner");

    expect(screen.getByText(/Conduza o pátio logístico/i)).toBeInTheDocument();
    expect(within(header).getByText(/Saldo: 42 pedidos/i)).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: /Upgrades/i }));

    expect(screen.queryByText(/Conduza o pátio logístico/i)).not.toBeInTheDocument();
    expect(within(header).getByText(/Saldo: 42 pedidos/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Upgrades/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});
