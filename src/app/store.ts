import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import { gameReducer } from "@/features/game/slice";
import { loadGameState } from "@/features/game/storage";

export const store = configureStore({
  reducer: {
    game: gameReducer,
  },
  preloadedState: {
    game: loadGameState(),
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
