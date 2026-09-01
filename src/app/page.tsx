export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-brand-100">
      <div className="container-app py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Bill-Pay Loyalty Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Transform customer loyalty with configurable rewards programs for your retail business
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/auth/login"
              className="btn-primary"
            >
              Sign In
            </a>
            <a
              href="/auth/signup"
              className="btn-secondary"
            >
              Get Started
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="card p-6">
            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🎁</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Loyalty Programs</h3>
            <p className="text-gray-600">6-month cycles with configurable monthly rewards</p>
          </div>

          <div className="card p-6">
            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🏪</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Multi-Store Management</h3>
            <p className="text-gray-600">Manage multiple locations with centralized control</p>
          </div>

          <div className="card p-6">
            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Analytics</h3>
            <p className="text-gray-600">Track redemptions, growth, and reward performance</p>
          </div>
        </div>
      </div>
    </div>
  )
}
