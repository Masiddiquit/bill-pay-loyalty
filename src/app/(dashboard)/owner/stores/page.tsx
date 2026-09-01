'use client'

import { useState } from 'react'

const SAMPLE_STORES = [
  {
    id: '1',
    name: 'Main Store',
    code: 'STORE_001',
    address: '123 Main St',
    city: 'New York',
    state: 'NY',
    phone: '(555) 123-4567',
    customers: 250,
  },
  {
    id: '2',
    name: 'Downtown Location',
    code: 'STORE_002',
    address: '456 Broadway',
    city: 'New York',
    state: 'NY',
    phone: '(555) 234-5678',
    customers: 180,
  },
]

export default function StoresPage() {
  const [stores] = useState(SAMPLE_STORES)

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Manage Stores
            </h1>
            <p className="text-gray-600">
              View and manage all your retail locations
            </p>
          </div>
          <button className="btn-primary">
            Add New Store
          </button>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Store Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Customers
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {stores.map((store) => (
                  <tr key={store.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {store.name}
                        </p>
                        <p className="text-sm text-gray-600">{store.code}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {store.city}, {store.state}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {store.phone}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {store.customers}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="text-brand-600 hover:text-brand-700 text-sm font-medium">
                          Edit
                        </button>
                        <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
