import { useState } from "react";
import * as z from "zod";
import useLocalStorage from "../hooks/useLocalStorage";

// ----- REDUX IMPORTS -----
import { useDispatch } from "react-redux";
import { setParcelStoreFormData } from "../stores/parcelSlice";

// ----- TYPES AND DEFAULTS -----
import * as t from "../stores/parcelTypes";

type Props = {
  onSubmit: (payload: { trackingCode: string; weight: number }) => void;
};

export default function ParcelForm({ onSubmit }: Props) {
  // const [trackingCode, setTrackingCode] = useState("");
  // const [weight, setWeight] = useState(1);
  const [formData, setFormData] = useLocalStorage<t.ParcelFormData>(
    "jesus-nov5-parcelformdata",
    t.parcelFormSchema,
    t.defaultParcelFormData
  );

  // ----- REDUX -----
  const dispatch = useDispatch();

  return (
    <form
      className="space-y-2"
      onSubmit={(e) => {
        e.preventDefault();
        dispatch(setParcelStoreFormData(formData));
      }}
    >
      <input
        className="border rounded p-2 w-full bg-white text-black"
        placeholder="Tracking code"
        value={formData.trackingCode}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            trackingCode: e.target.value,
          }))
        }
      />
      <input
        className="border rounded p-2 w-full bg-white text-black"
        type="number"
        min={0.1}
        step={0.1}
        value={formData.weight}
        onChange={(e) =>
          setFormData((prev) => ({
            ...prev,
            weight: Number(e.target.value),
          }))
        }
      />
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        type="submit"
      >
        Create Parcel
      </button>
    </form>
  );
}
