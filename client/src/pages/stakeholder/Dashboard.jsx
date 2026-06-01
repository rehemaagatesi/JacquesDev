import { Link } from 'react-router-dom';

export default function StakeholderDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Stakeholder Dashboard</h1>
      <p className="text-gray-600 mb-8">Welcome to the stakeholder portal for GS Kiyanzi TSS.</p>

      <div className="bg-white rounded-xl shadow p-6 max-w-3xl">
        <h2 className="text-xl font-semibold text-blue-900 mb-2">Quick Access</h2>
        <p className="text-sm text-gray-600 mb-4">View school insights, programs, and engagement updates.</p>
        <Link to="/" className="inline-block bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
