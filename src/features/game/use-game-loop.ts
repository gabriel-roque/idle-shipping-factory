import { useEffect } from "react";
import { useAppDispatch } from "@/app/store";
import { TICK_MS } from "@/features/game/constants";
import { runProductionTick } from "@/features/game/slice";

export function useGameLoop() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(runProductionTick(Date.now()));

    const interval = window.setInterval(() => {
      dispatch(runProductionTick(Date.now()));
    }, TICK_MS);

    return () => {
      window.clearInterval(interval);
    };
  }, [dispatch]);
}
