import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">US Health Identity & Records Portal</h1>
      <p className="max-w-xl text-gray-600 mb-6">
        A secure, government-aligned digital platform providing unified access to verified
        medical and insurance records for patients, hospitals, and authorized health entities.
      </p>

      <div className="flex gap-4">
        <Link to="/login" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Login</Link>
        <Link to="/register" className="px-6 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50">
          Register
        </Link>
      </div>

      <p className="mt-6 text-sm text-gray-500">
        Secure. Verified. HIPAA-Compliant. Built for trusted medical access.
      </p>
    </div>
  );
}
