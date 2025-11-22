import { Link } from "react-router-dom";

export default function RegisterSelectionPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-white px-6 text-center">
      <h2 className="text-3xl font-bold mb-6">Choose Account Type</h2>
      <div className="grid gap-4 w-full max-w-sm">
        <Link to="/register/patient" className="p-4 border rounded-lg hover:bg-gray-50 font-medium">
          Patient
        </Link>
        <Link to="/register/hospital" className="p-4 border rounded-lg hover:bg-gray-50 font-medium">
          Hospital / Medical Institution
        </Link>
        <Link to="/register/insurance" className="p-4 border rounded-lg hover:bg-gray-50 font-medium">
          Insurance Provider
        </Link>
      </div>
    </div>
  );
}
