'use client'
import { useState } from 'react'
import Navbar from '../components/user/Navbar'
import Footer from '../components/user/Footer'

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Order placed successfully!')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <input type="text" placeholder="First Name" required className="w-full p-3 border border-gray-300 rounded-lg" />
                    <input type="text" placeholder="Last Name" required className="w-full p-3 border border-gray-300 rounded-lg" />
                  </div>
                  <input type="text" placeholder="Address" required className="w-full p-3 border border-gray-300 rounded-lg mb-4" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="City" required className="w-full p-3 border border-gray-300 rounded-lg" />
                    <input type="text" placeholder="ZIP Code" required className="w-full p-3 border border-gray-300 rounded-lg" />
                  </div>
                </div>
              </form>
            </div>

            <div>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span>Wireless Headphones (2x)</span>
                    <span>$199.98</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Smart Watch (1x)</span>
                    <span>$199.99</span>
                  </div>
                </div>
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>$399.97</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>$9.99</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>$409.96</span>
                  </div>
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mt-6"
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}