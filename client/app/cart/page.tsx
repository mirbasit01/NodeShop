'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { showToast } from 'nextjs-toast-notify'
import Navbar from '../components/user/Navbar'
import Footer from '../components/user/Footer'

interface CartItem {
  _id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
  }, []);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    const updatedCart = cartItems.map(item =>
      item._id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    // Trigger storage event for navbar update
    window.dispatchEvent(new Event('storage'));
  };

  const removeItem = (id: string) => {
    const updatedCart = cartItems.filter(item => item._id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    // Trigger storage event for navbar update
    window.dispatchEvent(new Event('storage'));
    showToast.success('Item removed from cart');
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
    // Trigger storage event for navbar update
    window.dispatchEvent(new Event('storage'));
    showToast.success('Cart cleared');
  };


  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Shopping Cart</h1>
              <p className="text-slate-600 mt-3 font-bold"> Products
                <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-indigo-600 text-white text-[10px] font-medium ml-2">{cartItems.length}</span>
              </p>
               
            </div>
          </div>

          {cartItems.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-lg border-2 border-slate-200">
              <div className="flex justify-center mb-6">
                <img src="https://img.icons8.com/?size=100&id=aEjXBljOxMQ5&format=png&color=FA5252" alt="Empty Cart" className="w-32 h-32 opacity-80" />
              </div>
              <p className="text-slate-500 text-xl mb-6 font-semibold">Your cart is empty</p>
              <Link href="/products" className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-200 hover:scale-105">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="flex justify-end mb-4">
                  <button onClick={clearCart} className="text-red-600 font-semibold cursor-default hover:text-red-700 transition-colors flex items-center gap-2">
                    Clear All
                  </button>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200">

                  {cartItems.map((item) => (
                    <div key={item._id} className="p-6 border-b last:border-b-0 relative hover:bg-gradient-to-r hover:from-slate-50 hover:to-indigo-50 transition-all duration-200">
                      <button
                        onClick={() => removeItem(item._id)}
                        className="absolute top-6 right-6 hover:scale-125 transition-all duration-200 hover:rotate-12"
                      >
                        <img src='https://img.icons8.com/?size=100&id=VlO1zjsC88sT&format=png&color=FA5252' alt='Remove' className="w-7 h-7 object-cover" />
                      </button>
                      <div className="flex items-center space-x-6 pr-12">
                       
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-slate-800">{item.name}</h3>
                          <p className="text-indigo-600 font-semibold mt-1">RS.{item.price}</p>
                        </div>

                        <div className="flex items-center space-x-3 bg-gradient-to-r from-slate-50 to-indigo-50 px-4 py-2 rounded-xl border-2 border-slate-200">
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="w-9 h-9 rounded-lg border-2 border-indigo-300 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all duration-200 font-bold text-indigo-600"
                          >
                            -
                          </button>
                          <span className="w-10 text-center font-bold text-slate-800">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="w-9 h-9 rounded-lg border-2 border-indigo-300 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all duration-200 font-bold text-indigo-600"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-bold text-xl text-slate-800">RS.{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-8 sticky top-8">
                  <h2 className="text-2xl font-bold mb-6 text-slate-800">Order Summary</h2>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-slate-600">
                      <span className="font-semibold">Subtotal</span>
                      <span className="font-bold">RS.{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span className="font-semibold">Shipping (5-KM)</span>
                      <span className="font-bold text-green-600">Free</span>
                    </div>
                    <div className="border-t-2 border-slate-200 pt-4">
                      <div className="flex justify-between font-bold text-xl text-slate-800">
                        <span>Total</span>
                        <span className="text-indigo-600">RS.{total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <Link href="/checkout" className="block w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-4 rounded-xl font-bold hover:shadow-xl transition-all duration-200 hover:scale-105">
                     Checkout 
                  </Link>
                 </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}