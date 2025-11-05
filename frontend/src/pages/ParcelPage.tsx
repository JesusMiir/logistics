import ParcelForm from '../components/ParcelForm';

export default function ParcelPage() {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-2">Create Parcel</h2>
      <ParcelForm onSubmit={(p) => console.log('submit', p)} />
    </section>
  );
}

