// src/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import themeSlice from "../../atomic_design/natural_rules/themeSlice";
import authSlice from "../../security/events/authSlice";
import userSliceRedux from "../../features/users/state/reduxToolkit/userSliceRedux";

//configuracion del core de reducer y anexion de los slices
export const store = configureStore({
  reducer: {
    theme: themeSlice,
     auth: authSlice,
     user: userSliceRedux,
  },
});

// Tipos para usar con hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// 🔹 Hooks personalizados para que siempre tengan tipado
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;