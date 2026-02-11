import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../domain/business/entities/User";

interface UserStateRedux {
  user: User | null;
}

const initialState: UserStateRedux = {
  user: null,
};

const userSliceRedux = createSlice({
  name: "user",
   initialState:initialState,
  reducers: {
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
    },
    clearUser(state) {
      state.user = null;
    },
  },
});

export const { setUser, clearUser } = userSliceRedux.actions;
export default userSliceRedux.reducer;
