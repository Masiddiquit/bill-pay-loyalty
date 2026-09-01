'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import type { LoyaltyCustomer, Reward } from '@/types'

export default function CashierPage() {
  const router = useRouter()
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [customer, setCustomer] = useState<LoyaltyCustomer | null>(null)
  const [rewards, setRewards] = useState<Reward[]>([])
  const [searched, setSearched] = useState(false)

  async function handleSearch(e: FormEvent) {
    e.preventDefault()

    if (!phone.trim()) {
      toast.error('Please enter a phone number')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(
        `/api/customers/lookup?phone=${encodeURIComponent(phone)}`,
        {
          method: 'GET',
        }
      )

      if (!response.ok) {
        if (response.status === 404) {
          toast.error('Customer not found')
          setCustomer(null)
          setRewards([])
        } else {
          const error = await response.json()
          toast.error(error.message || 'Error looking up customer')
        }
        setSearched(true)
        return
      }

      const data = await response.json()
      if (data.success) {
        setCustomer(data.data.customer)
        setRewards(data.data.rewards || [])
        toast.success('Customer found!')
      } else {
        toast.error(data.message || 'Error loading customer')
      }
    } catch (error) {
      console.error('Search error:', error)
      toast.error('Failed to search for customer')
    } finally {
      setLoading(false)
      setSearched(true)
    }
  }

  async function handleRedeem(rewardId: string) {
    // Note: store_id should come from user's context
    // This is a simplified version - you'd need to implement store selection
    toast.error('Store selection not yet implemented in this demo')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Redemption Tool
          </h1>
          <p className="text-gray-600">
            Look up customers and redeem their rewards
          </p>
        </div>

        <form onSubmit={handleSearch} className="card p-6 mb-8">
          <div className="flex gap-2">
            <input
              type="tel"
              placeholder="Enter customer phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>

        {searched && !customer && (
          <div className="card p-6 text-center text-gray-600">
            <p>No customer found with this phone number</p>
          </div>
        )}

        {customer && (
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-semibold mb-4">Customer Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Master Account ID</p>
                  <p className="font-semibold">{customer.master_account_id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-semibold">{customer.phone_number}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Current Cycle</p>
                  <p className="font-semibold">Month {customer.cycle_number}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <span className="badge badge-success">{customer.status}</span>
                </div>
              </div>
            </div>

            {rewards.length > 0 ? (
              <div className="card p-6">
                <h2 className="text-lg font-semibold mb-4">
                  Available Rewards ({rewards.length})
                </h2>
                <div className="space-y-3">
                  {rewards.map((reward) => (
                    <div
                      key={reward.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <div>
                        <p className="font-semibold">
                          Month {reward.month_number}: {reward.reward_label}
                        </p>
                        <p className="text-sm text-gray-600">
                          {reward.reward_type === 'discount'
                            ? `${reward.reward_value} discount`
                            : reward.reward_value}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRedeem(reward.id)}
                        className="btn-primary"
                      >
                        Redeem
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="card p-6 text-center text-gray-600">
                <p>No pending rewards for this customer</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
