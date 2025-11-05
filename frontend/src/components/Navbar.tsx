export default function Navbar() {
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Logistics</h1>
        <nav className="text-sm text-gray-600 space-x-4">
          <a href="#" className="hover:text-gray-900">
            Home
          </a>
          <a href="#" className="hover:text-gray-900">
            Parcel
          </a>
          <a href="#" className="hover:text-gray-900">
            Express
          </a>
          <a href="#" className="hover:text-gray-900">
            International
          </a>
          <a href="#" className="hover:text-gray-900">
            Tracking
          </a>
        </nav>
      </div>
    </header>
  );
}
