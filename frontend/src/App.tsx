import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ParcelPage from "./pages/ParcelPage";

/*
  useSelector is for GETTING things from your store
  useDispatch is for SETTING things in your store
*/

// ----- REDUX -----
import { useParcelSelector } from "./stores/parcelHooks";

export default function App() {
  const parcelFormData = useParcelSelector((state) => state.parcel.formData);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />
      <main className="container mx-auto p-4">
        {/* <HomePage /> */}
        <p>
          Parcel form data (in redux, NOT localStorage) is:{" "}
          {JSON.stringify(parcelFormData)}
        </p>
        <ParcelPage />
      </main>
    </div>
  );
}
