import { useDispatch, useSelector } from "react-redux";
import { type RootState, type ParcelDispatch } from "./parcelStore";

export const useParcelDispatch = useDispatch.withTypes<ParcelDispatch>();
export const useParcelSelector = useSelector.withTypes<RootState>();
