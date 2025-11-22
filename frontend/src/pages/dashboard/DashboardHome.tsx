export default function DashboardHome() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Patient Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card */}
        <div className="p-5 bg-white rounded shadow hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-gray-700">Medical Records</h2>
          <p className="text-gray-600 text-sm mt-1">View history, scans & test results.</p>
          <button className="mt-3 text-blue-600 font-medium hover:underline">
            Open →
          </button>
        </div>

        <div className="p-5 bg-white rounded shadow hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-gray-700">Insurance Status</h2>
          <p className="text-gray-600 text-sm mt-1">Check coverage, validity & claims.</p>
          <button className="mt-3 text-blue-600 font-medium hover:underline">
            Open →
          </button>
        </div>

        <div className="p-5 bg-white rounded shadow hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-gray-700">Family Access</h2>
          <p className="text-gray-600 text-sm mt-1">Manage authorized family members.</p>
          <button className="mt-3 text-blue-600 font-medium hover:underline">
            Open →
          </button>
        </div>

        <div className="p-5 bg-white rounded shadow hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-gray-700">Emergency QR</h2>
          <p className="text-gray-600 text-sm mt-1">Generate & share secure QR code.</p>
          <button className="mt-3 text-blue-600 font-medium hover:underline">
            Open →
          </button>
        </div>
      </div>

      {/* Activity Section */}
      <div className="p-5 bg-white rounded shadow">
        <h2 className="text-lg font-semibold text-gray-700">Recent Activity</h2>
        <ul className="mt-2 text-gray-600 text-sm space-y-1">
          <li>• Accessed medical records</li>
          <li>• Login from new device (India)</li>
          <li>• Linked emergency contact update</li>
        </ul>
      </div>
    </div>
  );
}
