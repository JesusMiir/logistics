import DistributionCard from '../components/DistributionCard';

const distributions = [
  { name: 'Parcel', description: 'Standard parcel delivery', baseCost: 5, estimatedDays: 3 },
  { name: 'Express', description: 'Faster delivery options', baseCost: 10, estimatedDays: 1 },
  { name: 'International', description: 'Global shipments', baseCost: 25, estimatedDays: 7 },
  { name: 'Tracking', description: 'Track parcel status', baseCost: 0, estimatedDays: 0 }
];

export default function HomePage() {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Distributions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {distributions.map((d) => (
          <DistributionCard key={d.name} distribution={d} />
        ))}
      </div>
    </section>
  );
}

