import { useState } from 'react';

type Props = { onSubmit: (payload: { trackingCode: string; weight: number }) => void };

export default function ParcelForm({ onSubmit }: Props) {
  const [trackingCode, setTrackingCode] = useState('');
  const [weight, setWeight] = useState(1);

  return (
    <form
      className="space-y-2"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ trackingCode, weight });
      }}
    >
      <input
        className="border rounded p-2 w-full"
        placeholder="Tracking code"
        value={trackingCode}
        onChange={(e) => setTrackingCode(e.target.value)}
      />
      <input
        className="border rounded p-2 w-full"
        type="number"
        min={0.1}
        step={0.1}
        value={weight}
        onChange={(e) => setWeight(Number(e.target.value))}
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">
        Create Parcel
      </button>
    </form>
  );
}

