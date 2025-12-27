'use client'
import { useState } from 'react'
import Link from 'next/link'
import Navbar from '../components/user/Navbar'
import Footer from '../components/user/Footer'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')

  const products = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, category: 'electronics', rating: 4.5 },
    { id: 2, name: 'Smart Watch', price: 199.99, category: 'electronics', rating: 4.8 },
    { id: 3, name: 'Laptop Stand', price: 49.99, category: 'accessories', rating: 4.2 },
    { id: 4, name: 'USB-C Hub', price: 79.99, category: 'electronics', rating: 4.6 },
  ]

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'accessories', label: 'Accessories' },
  ]

  const filteredProducts = products.filter(product => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false
    if (priceRange === 'under50' && product.price >= 50) return false
    if (priceRange === '50to100' && (product.price < 50 || product.price > 100)) return false
    if (priceRange === 'over100' && product.price <= 100) return false
    return true
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4">All Products</h1>
            <p className="text-gray-600">Discover our amazing collection of products</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-64 space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-lg mb-4">Filters</h3>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>{category.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <select 
                    value={priceRange} 
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Prices</option>
                    <option value="under50">Under $50</option>
                    <option value="50to100">$50 - $100</option>
                    <option value="over100">Over $100</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                    <div className="aspect-square bg-gray-200 relative">
                      <div className="absolute inset-0 flex items-center justify-center text-gray-400">📷</div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                      <div className="flex items-center mb-2">
                        <div className="flex text-yellow-400">
                          {'★'.repeat(Math.floor(product.rating))}
                          {'☆'.repeat(5 - Math.floor(product.rating))}
                        </div>
                        <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
                      </div>
                      <p className="text-2xl font-bold text-blue-600 mb-4">${product.price}</p>
                      <div className="space-y-2">
                        <Link href={`/products/${product.id}`} className="block w-full bg-gray-100 text-center py-2 rounded-lg hover:bg-gray-200 transition-colors">
                          View Details
                        </Link>
                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}