'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Navbar from '../components/user/Navbar'
import Footer from '../components/user/Footer'
import { useProduct } from '../hooks/Product'
import { Products } from '../interfaces/type'

export default function ProductsPage() {

  const { importallproduct } = useProduct();

  const [getproduct, setgetproduct] = useState<Products[]>([]);
  const [cartCounts, setCartCounts] = useState<{ [key: string]: number }>({});
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const Prod = await importallproduct();
        setgetproduct(Prod)
      } catch (error) {
        console.error('Error importing products:', error);
      }
    };

    fetchProducts();
  }, [])

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'clothing', label: 'Clothing' },
  ]

  const filteredProducts = getproduct.filter(product => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false
    if (priceRange === 'under50' && product.price >= 50) return false
    if (priceRange === '50to100' && (product.price < 50 || product.price > 100)) return false
    if (priceRange === 'over100' && product.price <= 100) return false
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        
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

        .gradient-border {
          position: relative;
          background: white;
          border-radius: 16px;
        }

        .gradient-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 16px;
          padding: 2px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
      `}</style>

      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8 animate-slide-up">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-4">All Products</h1>
            <p className="text-lg text-slate-600 font-light mb-6">Discover our amazing collection of products</p>

            <div className="flex flex-col lg:flex-row gap-6 items-start">
              <div className="relative max-w-md">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 glass-effect rounded-2xl border-0 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"
                  placeholder="Search products..."
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              <div className="flex gap-4">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 glass-effect rounded-xl border-0 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>{category.label}</option>
                  ))}
                </select>

                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="px-4 py-3 glass-effect rounded-xl border-0 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"
                >
                  <option value="all">All Prices</option>
                  <option value="under50">Under 50</option>
                  <option value="50to100">50 - 100</option>
                  <option value="over100">Over 100</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product, index) => (
                <div key={product._id} className="animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <Link href={`/products/${product._id}`} className="block group">
                    <div className="glass-effect rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group-hover:scale-105">
                      <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      <div className="p-6 bg-gray-300">
                        {/* <div className="flex items-end justify-end">
                          {cartCounts[product._id] > 0 ? (
                            <div className="btn-add add-counter flex items-center gap-3 glass-effect px-4 py-2 rounded-xl ">
                              <button onClick={(e) => {
                                e.preventDefault();
                                setCartCounts(prev => ({
                                  ...prev,
                                  [product._id]: Math.max(0, (prev[product._id] || 0) - 1)
                                }));
                              }} className="hover:scale-110 transition-transform">
                                <img src="https://www.quick-shop.pk/assets/minus-icon.svg" alt="img" className="w-6 h-6" />
                              </button>
                              <span className="font-bold text-lg text-slate-700">{cartCounts[product._id]}</span>
                              <button onClick={(e) => {
                                e.preventDefault();
                                setCartCounts(prev => ({
                                  ...prev,
                                  [product._id]: (prev[product._id] || 0) + 1
                                }));
                              }} className="hover:scale-110 transition-transform">
                                <img src="https://www.quick-shop.pk/assets/plus-icon.svg" alt="img" className="w-6 h-6" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                setCartCounts(prev => ({
                                  ...prev,
                                  [product._id]: 1
                                }));
                              }}
                              className="glass-effect px-6 py-3 rounded-xl hover:scale-105 transition-all duration-300 group/btn "
                            >
                              <img src="https://cdn-icons-png.flaticon.com/512/8922/8922789.png" alt="plus" className="w-6 h-6 group-hover/btn:scale-110 transition-transform" />
                            </button>
                          )}
                        </div> */}
                        <h3 className="font-bold text-xl mb-3 bg text-slate-800 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                        {/* <div className="flex items-center mb-3"> */}
                          {/* <div className="flex text-yellow-400">
                            {'★'.repeat(Math.floor(product.rating))}
                            {'☆'.repeat(5 - Math.floor(product.rating))}
                          </div> */}
                          <span className="text-sm text-slate-500  font-medium">{product.shortdescription}</span>
                        {/* </div> */}
                        <p className="text-1xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">RS.{product.price}</p>

                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}