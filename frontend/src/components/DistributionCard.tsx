type Props = {
  distribution: {
    name: string;
    description: string;
    baseCost: number;
    estimatedDays: number;
  };
};

export default function DistributionCard({ distribution }: Props) {
  return (
    <div className="border rounded-lg bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-lg">{distribution.name}</h3>
      <p className="text-gray-600 text-sm mb-2">{distribution.description}</p>
      <div className="text-sm text-gray-700">
        <div>Base cost: ${distribution.baseCost}</div>
        <div>ETA: {distribution.estimatedDays} days</div>
      </div>
    </div>
  );
}

