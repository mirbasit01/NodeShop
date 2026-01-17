'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '../components/user/Navbar'
import Footer from '../components/user/Footer'
import { showToast } from 'nextjs-toast-notify'

interface CartItem {
  _id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    phone: ''
  });

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
  }, []);

  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      showToast.error('Your cart is empty');
      return;
    }

    // Validate all required fields
    if (!formData.fullName || !formData.address || !formData.city || !formData.postalCode || !formData.phone) {
      showToast.error('Please fill all required fields');
      return;
    }

    setLoading(true);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        showToast.error('Please login to place order');
        router.push('/login');
        return;
      }

      const orderData = {
        products: cartItems.map(item => ({
          productId: item._id,
          quantity: item.quantity
        })),
        shippingAddress: formData
      };

      console.log('Sending order data:', orderData); // Debug log

      const response = await fetch('http://localhost:5000/user/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      const data = await response.json();
      console.log('Order response:', data); // Debug log
      
      if (data.success) {
        localStorage.removeItem('cart');
        window.dispatchEvent(new Event('storage')); // Update navbar
        showToast.success('Order placed successfully!');
        router.push('/orders');
      } else {
        showToast.error(data.message || 'Failed to place order');
      }
    } catch (error) {
      console.error('Order error:', error);
      showToast.error('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Checkout</h1>
            <p className="text-slate-600 mt-2">Complete your purchase</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-slate-200">
                  <h2 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
                    <span>📦</span> Shipping Address
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                      <input 
                        type="text" 
                        name="fullName"
                        placeholder="Enter your full name" 
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required 
                        className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500 focus:outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Address</label>
                      <input 
                        type="text" 
                        name="address"
                        placeholder="Street address" 
                        value={formData.address}
                        onChange={handleInputChange}
                        required 
                        className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500 focus:outline-none" 
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
                        <input 
                          type="text" 
                          name="city"
                          placeholder="City" 
                          value={formData.city}
                          onChange={handleInputChange}
                          required 
                          className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500 focus:outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Postal Code</label>
                        <input 
                          type="text" 
                          name="postalCode"
                          placeholder="Postal Code" 
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          required 
                          className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500 focus:outline-none" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        placeholder="Phone number" 
                        value={formData.phone}
                        onChange={handleInputChange}
                        required 
                        className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500 focus:outline-none" 
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <div>
              <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-8 sticky top-8">
                <h2 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
                  <span>📋</span> Order Summary
                </h2>
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item._id} className="flex justify-between items-center p-4 bg-gradient-to-r from-slate-50 to-indigo-50 rounded-xl border-2 border-slate-200">
                      <div className="flex items-center space-x-4">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border-2 border-slate-200" />
                        <div>
                          <p className="font-bold text-slate-800">{item.name}</p>
                          <p className="text-sm text-slate-600">Qty: <span className="font-semibold">{item.quantity}</span></p>
                        </div>
                      </div>
                      <span className="font-bold text-indigo-600">RS.{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t-2 border-slate-200 pt-6 space-y-3">
                  <div className="flex justify-between text-slate-600">
                    <span className="font-semibold">Subtotal</span>
                    <span className="font-bold">RS.{totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span className="font-semibold">Shipping</span>
                    <span className="font-bold text-green-600">Free</span>
                  </div>
                  <div className="border-t-2 border-slate-200 pt-3">
                    <div className="flex justify-between font-bold text-xl text-slate-800">
                      <span>Total</span>
                      <span className="text-indigo-600">RS.{totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={loading || cartItems.length === 0}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:shadow-xl transition-all duration-200 hover:scale-105 mt-6 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {loading ? '⏳ Placing Order...' : '🛍️ Place Order'}
                </button>
                <p className="text-xs text-slate-500 text-center mt-4">🔒 Your payment information is secure</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}