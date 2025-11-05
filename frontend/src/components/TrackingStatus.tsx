type Tracking = {
  location: string;
  status: string;
  timestamp: string;
};

type Props = { items: Tracking[] };

export default function TrackingStatus({ items }: Props) {
  if (!items.length) return <p className="text-sm text-gray-600">No tracking updates.</p>;
  return (
    <ul className="space-y-2">
      {items.map((t, idx) => (
        <li key={idx} className="border p-2 rounded bg-white">
          <div className="font-medium">{t.status}</div>
          <div className="text-sm text-gray-600">{t.location}</div>
          <div className="text-xs text-gray-500">{new Date(t.timestamp).toLocaleString()}</div>
        </li>
      ))}
    </ul>
  );
}

