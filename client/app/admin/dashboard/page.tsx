'use client'
import { useProduct } from "@/app/hooks/Product"
import { DashboardData } from "@/app/interfaces/type"
import { useEffect, useState } from "react"
import Loader from "@/app/components/Loader"

export default function AdminDashboard() {
  const [dashbord, setdashbord] = useState<DashboardData | null>(null)
  const { importdashbord } = useProduct()
  const [loader, setloader] = useState(false)

  useEffect(() => {
    const getdashbord = async () => {
      setloader(true)
      try {
        const res = await importdashbord()
        setdashbord(res)
      } catch (error) {
        console.log(error)
      } finally {
        setloader(false)
      }
    }
    getdashbord()
  }, [])

  if (loader) return <Loader />

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        
        * {
          font-family: 'Outfit', sans-serif;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-slide-up {
          animation: slideUp 0.6s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.5);
        }
      `}</style>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="animate-slide-up">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-2">
            Dashboard Overview
          </h1>
          <p className="text-lg text-slate-600 font-light">Welcome back! Here's what's happening with your store.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
          {/* Total Orders */}
          <div className="glass-effect rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600 uppercase tracking-wide">Total Orders</p>
                <p className="text-3xl font-bold text-slate-900">{dashbord?.stats?.totalOrders || 0}</p>
                <p className="text-sm font-medium text-emerald-600">
                  {dashbord?.stats?.ordersChange || '+0%'} from last month
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">🛒</span>
              </div>
            </div>
          </div>

          {/* Revenue */}
          <div className="glass-effect rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600 uppercase tracking-wide">Revenue</p>
                <p className="text-3xl font-bold text-slate-900">${dashbord?.stats?.totalRevenue || 0}</p>
                <p className="text-sm font-medium text-emerald-600">
                  {dashbord?.stats?.revenueChange || '+0%'} from last month
                </p>
              </div>
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">💰</span>
              </div>
            </div>
          </div>

          {/* Total Users */}
          <div className="glass-effect rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600 uppercase tracking-wide">Total Users</p>
                <p className="text-3xl font-bold text-slate-900">{dashbord?.stats?.totalUsers || 0}</p>
                <p className="text-sm font-medium text-emerald-600">
                  {dashbord?.stats?.usersChange || '+0%'} from last month
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">👥</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="glass-effect rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600 uppercase tracking-wide">Products</p>
                <p className="text-3xl font-bold text-slate-900">{dashbord?.stats?.totalProducts || 0}</p>
                <p className="text-sm font-medium text-emerald-600">
                  {dashbord?.stats?.productsChange || '+0%'} from last month
                </p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">📦</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="glass-effect rounded-2xl overflow-hidden animate-scale-in">
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-6 border-b border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">Recent Orders</h2>
              <p className="text-slate-600 mt-1">Latest customer orders</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {dashbord?.recentOrders?.map((order, index) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 hover:shadow-md transition-all duration-300">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">#{order.id.slice(-8)}</p>
                        <p className="text-sm text-slate-600">{order.customer}</p>
                        <p className="text-xs text-slate-500">
                          {order.date ? new Date(order.date).toLocaleDateString('en-US') : 'N/A'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-900">${order.amount}</p>
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                        order?.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        order?.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        order?.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                        order?.status === 'delivered' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-8 text-slate-500">
                    <p>No recent orders found</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Top Products */}
          <div className="glass-effect rounded-2xl overflow-hidden animate-scale-in">
            <div className="bg-gradient-to-r from-slate-50 to-purple-50 p-6 border-b border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">Top Products</h2>
              <p className="text-slate-600 mt-1">Best selling products</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {dashbord?.topProducts?.map((product, index) => (
                  <div key={product.name} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 hover:shadow-md transition-all duration-300">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold">
                        #{index + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{product.name}</p>
                        <p className="text-sm text-slate-600">{product.sales} sales</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-900">${product.revenue}</p>
                      <p className="text-xs text-slate-500">Revenue</p>
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-8 text-slate-500">
                    <p>No products data found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}