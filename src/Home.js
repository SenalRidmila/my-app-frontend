import React from 'react';

function Home({ user, onLogout }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Welcome to Your Dashboard
              </h1>
              <p className="text-gray-600">
                Hello, {user?.name || 'User'}! You've successfully logged in.
              </p>
            </div>
            <button
              onClick={onLogout}
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* User Info Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">User Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Name</h3>
              <p className="text-gray-900">{user?.name || 'N/A'}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Email</h3>
              <p className="text-gray-900">{user?.email || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-blue-600 text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Analytics</h3>
            <p className="text-gray-600">
              View your personal analytics and insights to track your progress.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-green-600 text-4xl mb-4">⚙️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Settings</h3>
            <p className="text-gray-600">
              Manage your account settings and preferences.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-purple-600 text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Documents</h3>
            <p className="text-gray-600">
              Access and manage your important documents.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-orange-600 text-4xl mb-4">🔔</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Notifications</h3>
            <p className="text-gray-600">
              Stay updated with important notifications and alerts.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-red-600 text-4xl mb-4">👥</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Team</h3>
            <p className="text-gray-600">
              Collaborate with your team members and share resources.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-indigo-600 text-4xl mb-4">📈</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Reports</h3>
            <p className="text-gray-600">
              Generate and view detailed reports and summaries.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Create New Project
            </button>
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
              Upload File
            </button>
            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors">
              Schedule Meeting
            </button>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home; 