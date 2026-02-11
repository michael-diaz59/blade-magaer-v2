import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserAut } from "../domain/business/entities/UserAut";



//esta interfaz define la estructura de datos del estado de autenticacion en Redux
interface AuthStateRedux {
  user: UserAut | null;
  initialized: boolean;
}

const initialState: AuthStateRedux = {
  user: null,
  initialized: false,
};


const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserAut | null>) {
      state.user = action.payload;
      state.initialized = true;
      console.log("initialized"+state.initialized)
    },
    clearUser(state) {
      state.user = null;
      state.initialized = true;
    },
  },
});

export const { setUser: setAuthUser, clearUser: clearAuthUser } = authSlice.actions;
export default authSlice.reducer;