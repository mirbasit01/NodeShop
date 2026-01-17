'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    // Double check on client side
    const adminToken = localStorage.getItem('adminToken')
    if (!adminToken) {
      router.replace('/adminlogin')
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    // Also remove from cookies if using cookies
    document.cookie = 'adminToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
    router.push('/adminlogin')
  }

  const menuItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/admin/products', label: 'Products', icon: '📦' },
    { href: '/admin/orders', label: 'Orders', icon: '🛒' },
    { href: '/admin/users', label: 'Users', icon: '👥' },
  ]

   
  return (
    <div className="bg-gray-900 text-white w-64 min-h-screen p-4 fixed left-0 top-0 z-10">
      <div className="mb-8">
        <Link href="/admin/dashboard" className="text-2xl font-bold text-blue-400">
          NodeShop Admin
        </Link>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              pathname === item.href
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-8">
        <div className="border-t border-gray-700 pt-4">
          <Link
            href="/"
            className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
          >
            <span className="text-xl">🏠</span>
            <span className="font-medium">Back to Store</span>
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors w-full text-left"
          >
            <span className="text-xl">🚪</span>
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </div>
  )
}