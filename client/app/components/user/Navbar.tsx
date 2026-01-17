'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [userImage, setUserImage] = useState('')

  useEffect(() => {
    // Update cart count
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      const count = cart.reduce((total: number, item: any) => total + item.quantity, 0)
      setCartCount(count)
    }

    // Check login status
    const checkLoginStatus = () => {
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')
      const img = localStorage.getItem('userimage')
      if (token && user) {
        setIsLoggedIn(true)
        setUserName(JSON.parse(user).name)
      }
      if (img) {
        setUserImage(img)
      }
    }

    updateCartCount()
    checkLoginStatus()

    // Listen for storage changes
    window.addEventListener('storage', updateCartCount)
    return () => window.removeEventListener('storage', updateCartCount)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setIsLoggedIn(false)
    setUserName('')
    setUserImage('')
  }

  return (
    <nav className="bg-gradient-to-r from-white via-slate-50 to-white shadow-lg border-b-2 border-slate-200 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200">
              NodeShop
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              <Link href="/" className="text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:shadow-lg">
                Home
              </Link>
              <Link href="/products" className="text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:shadow-lg">
                Products
              </Link>
              <Link href="/cart" className="text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:shadow-lg relative">
                Cart
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg ">
                    {cartCount}
                  </span>
                )}
              </Link>
              {/* {isLoggedIn && (
                <Link href="/orders" className="text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:shadow-lg">
                  Orders
                </Link>
              )} */}
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-4 flex items-center space-x-3">
              {isLoggedIn ? (
                <>
                  <div className="flex items-center bg-gradient-to-r from-slate-50 to-indigo-50 px-4 py-2 rounded-xl border-2 border-slate-200">
                    {/* <span className="text-2xl">👤</span> */}
                    <img src={userImage ? userImage : 'https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-man-avatar-image-for-profile-png-image_9197908.png'} alt='User' className="w-7 h-7 object-cover rounded-full" />
                    <Link href="/userprofile" className="text-slate-700   px-5 py-2.5 rounded-xl text-sm font-semibold">

                      <span className="text-slate-700 text-sm font-semibold">{userName}</span>
                    </Link>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-gradient-to-r from-red-500 to-red-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:shadow-xl transition-all duration-200 hover:scale-105"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-slate-700 hover:text-indigo-600 px-5 py-2.5 rounded-xl text-sm font-semibold border-2 border-slate-200 hover:border-indigo-300 transition-all duration-200">
                    Login
                  </Link>
                  <Link href="/register" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:shadow-xl transition-all duration-200 hover:scale-105">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-700 hover:text-indigo-600 p-2 rounded-lg hover:bg-slate-100 transition-all duration-200"
            >
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t-2 border-slate-200 shadow-lg">
          <div className="px-4 pt-3 pb-4 space-y-2">
            <Link href="/" className="block px-4 py-3 text-slate-700 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white rounded-xl font-semibold transition-all duration-200">🏠 Home</Link>
            <Link href="/products" className="block px-4 py-3 text-slate-700 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white rounded-xl font-semibold transition-all duration-200">🛍️ Products</Link>
            <Link href="/cart" className="block px-4 py-3 text-slate-700 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white rounded-xl font-semibold transition-all duration-200">
              🛒 Cart {cartCount > 0 && <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">{cartCount}</span>}
            </Link>
            {isLoggedIn ? (
              <>
                <Link href="/orders" className="block px-4 py-3 text-slate-700 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white rounded-xl font-semibold transition-all duration-200">📦 Orders</Link>
                <div className="px-4 py-2 bg-gradient-to-r from-slate-50 to-indigo-50 rounded-xl border-2 border-slate-200 mb-2">
                  <span className="text-slate-700 text-sm font-semibold">👤 Hi, {userName}</span>
                </div>
                <button onClick={handleLogout} className="block w-full text-left px-4 py-3 text-white bg-gradient-to-r from-red-500 to-red-600 rounded-xl font-bold hover:shadow-lg transition-all duration-200">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block px-4 py-3 text-slate-700 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 hover:text-white rounded-xl font-semibold transition-all duration-200 border-2 border-slate-200">Login</Link>
                <Link href="/register" className="block px-4 py-3 text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-bold hover:shadow-lg transition-all duration-200">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}