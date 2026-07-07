import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { AppShell } from "@/app/app-shell";
import { store } from "@/app/store";
import { saveGameState } from "@/features/game/storage";
import "./index.css";

store.subscribe(() => {
  saveGameState(store.getState().game);
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
);
