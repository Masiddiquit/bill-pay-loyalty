'use client'

import Link from 'next/link'

export default function OwnerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600">
            Welcome to your Bill-Pay Loyalty Platform
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <p className="text-sm text-gray-600 mb-2">Active Stores</p>
            <p className="text-3xl font-bold text-gray-900">5</p>
          </div>
          <div className="card p-6">
            <p className="text-sm text-gray-600 mb-2">Total Customers</p>
            <p className="text-3xl font-bold text-gray-900">1,248</p>
          </div>
          <div className="card p-6">
            <p className="text-sm text-gray-600 mb-2">Pending Rewards</p>
            <p className="text-3xl font-bold text-gray-900">342</p>
          </div>
          <div className="card p-6">
            <p className="text-sm text-gray-600 mb-2">Redeemed (Month)</p>
            <p className="text-3xl font-bold text-gray-900">89</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card p-6">
            <h2 className="text-lg font-semibold mb-4">Management</h2>
            <div className="space-y-2">
              <Link
                href="/dashboard/owner/stores"
                className="block btn-primary py-2 text-center"
              >
                Manage Stores
              </Link>
              <button className="w-full btn-secondary py-2">
                Manage Users
              </button>
              <button className="w-full btn-secondary py-2">
                Configure Rewards
              </button>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-semibold mb-4">Tools</h2>
            <div className="space-y-2">
              <Link
                href="/cashier"
                className="block btn-secondary py-2 text-center"
              >
                Redemption Tool
              </Link>
              <button className="w-full btn-secondary py-2">
                View Analytics
              </button>
              <button className="w-full btn-secondary py-2">
                Export Reports
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card p-6 mt-8">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <p className="text-gray-600">Activity logs coming soon...</p>
        </div>
      </div>
    </div>
  )
}
