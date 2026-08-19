import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-3xl bg-white rounded-3xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Profile</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-6 rounded-3xl">
            <h2 className="text-xl font-semibold mb-4">Account Details</h2>
            <p className="text-gray-700 mb-3"><span className="font-semibold">Name:</span> {user.name}</p>
            <p className="text-gray-700 mb-3"><span className="font-semibold">Email:</span> {user.email}</p>
            <p className="text-gray-700"><span className="font-semibold">Role:</span> {user.role}</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-3xl">
            <h2 className="text-xl font-semibold mb-4">Member Since</h2>
            <p className="text-gray-700">Your account details are stored securely. Use the site to browse orders, manage your cart, and shop with confidence.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
