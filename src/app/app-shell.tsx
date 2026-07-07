import { Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";
import { useGameLoop } from "@/features/game";
import { DashboardPage } from "@/pages/dashboard-page";
import { FlowPage } from "@/pages/flow-page";
import { StatisticsPage } from "@/pages/statistics-page";
import { UpgradesPage } from "@/pages/upgrades-page";

function AppRoutes() {
  useGameLoop();

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route element={<DashboardPage />} path="/" />
        <Route element={<FlowPage />} path="/flow" />
        <Route element={<UpgradesPage />} path="/upgrades" />
        <Route element={<StatisticsPage />} path="/statistics" />
      </Route>
    </Routes>
  );
}

export function AppShell() {
  return <AppRoutes />;
}
