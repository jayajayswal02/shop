import { User, Key, Heart, FileText, LogOut } from 'lucide-react'
import { useState } from 'react'

export default function Profile() {
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Tech Street, Silicon Valley, CA 94025',
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: FileText },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'password', label: 'Password', icon: Key },
  ]

  const recentOrders = [
    { id: 'SH123ABC', date: '2024-03-20', total: '$149.99', status: 'Delivered' },
    { id: 'SH123DEF', date: '2024-03-15', total: '$89.99', status: 'Delivered' },
    { id: 'SH123GHI', date: '2024-03-10', total: '$199.99', status: 'Delivered' },
  ]

  const wishlist = [
    { name: 'Premium Headphones', price: '$149.99' },
    { name: 'Smart Watch', price: '$199.99' },
  ]

  return (
    <section className="py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Account</h1>

        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {tabs.map(tab => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full px-6 py-4 flex items-center gap-3 font-semibold transition-colors ${
                      activeTab === tab.id
                        ? 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
              <button className="w-full px-6 py-4 flex items-center gap-3 font-semibold text-red-600 hover:bg-red-50">
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Information</h2>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">First Name</label>
                      <input type="text" defaultValue={profileData.firstName} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                      <input type="text" defaultValue={profileData.lastName} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                    <input type="email" defaultValue={profileData.email} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                    <input type="tel" defaultValue={profileData.phone} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Address</label>
                    <input type="text" defaultValue={profileData.address} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                  </div>
                  <button className="btn-primary mt-6">Save Changes</button>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h2>
                <div className="space-y-4">
                  {recentOrders.map(order => (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">Order {order.id}</p>
                        <p className="text-sm text-gray-600">{order.date}</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-gray-900">{order.total}</p>
                        <p className={`text-sm font-semibold ${order.status === 'Delivered' ? 'text-green-600' : 'text-blue-600'}`}>{order.status}</p>
                      </div>
                      <button className="btn-primary py-2 px-4">View Details</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Wishlist</h2>
                <div className="space-y-4">
                  {wishlist.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">{item.name}</p>
                        <p className="text-lg font-bold text-indigo-600">{item.price}</p>
                      </div>
                      <button className="btn-primary py-2 px-4">Add to Cart</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Password Tab */}
            {activeTab === 'password' && (
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Change Password</h2>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Current Password</label>
                    <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">New Password</label>
                    <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Confirm Password</label>
                    <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                  </div>
                  <button className="btn-primary mt-6">Update Password</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
