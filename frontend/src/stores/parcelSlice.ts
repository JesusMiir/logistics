import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import * as t from "./parcelTypes";

const initialState: t.ParcelStore = {
  formData: {
    trackingCode: "",
    weight: 1,
  },
};

export const parcelSlice = createSlice({
  name: "parcel",
  initialState,
  reducers: {
    setParcelStoreFormData: (
      state,
      action: PayloadAction<t.ParcelFormData>
    ) => {
      state.formData = action.payload;
    },
  },
});

export const { setParcelStoreFormData } = parcelSlice.actions;

export default parcelSlice.reducer;
