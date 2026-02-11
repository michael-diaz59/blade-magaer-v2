import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Comunity } from "../domain/business/entities/comunity";

interface ComunityStateRedux {
    comunity: Comunity | null;
}

const initialState: ComunityStateRedux = {
    comunity: null,
};

const comunitySliceRedux = createSlice({
    name: "comunity",
    initialState: initialState,
    reducers: {
        setComunity(state, action: PayloadAction<Comunity | null>) {
            state.comunity = action.payload;
        },
        clearComunity(state) {
            state.comunity = null;
        },
    },
});

export const { setComunity, clearComunity } = comunitySliceRedux.actions;
export default comunitySliceRedux.reducer;
