// https://redux.js.org/tutorials/quick-start

import { configureStore } from "@reduxjs/toolkit";
import parcelReducer from "./parcelSlice";

const parcelStore = configureStore({
  reducer: {
    parcel: parcelReducer,
  },
});

export type RootState = ReturnType<typeof parcelStore.getState>;
export type ParcelDispatch = typeof parcelStore.dispatch;
export default parcelStore;
