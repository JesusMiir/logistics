import TrackingStatus from '../components/TrackingStatus';

const mock = [
  { location: 'Warehouse', status: 'picked_up', timestamp: new Date().toISOString() }
];

export default function TrackingPage() {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-2">Tracking</h2>
      <TrackingStatus items={mock} />
    </section>
  );
}

