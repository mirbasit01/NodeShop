'use client'
import Link from 'next/link'
import Navbar from '../components/user/Navbar'
import Footer from '../components/user/Footer'
import { useProduct } from '../hooks/Product'
import { useEffect, useState } from 'react';
import { Products } from '../interfaces/type';

export default function HomePage() {

  const { importallproduct } = useProduct();

  const [getproduct, setgetproduct] = useState<Products[]>([]);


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

  console.log(getproduct, 'getproductgetproductgetproduct')


  const [cartCounts, setCartCounts] = useState<{ [key: string]: number }>({});
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')



  const featuredProducts = [
    { id: 1, name: 'Wireless Headphones', price: 99.99 },
    { id: 2, name: 'Smart Watch', price: 199.99 },
    { id: 3, name: 'Laptop Stand', price: 49.99 },
    { id: 4, name: 'USB-C Hub', price: 79.99 },
  ]

  const categories = [
    { name: 'Electronics', icon: '📱', count: 120 },
    { name: 'Fashion', icon: '👕', count: 85 },
    { name: 'Home & Garden', icon: '🏠', count: 95 },
    { name: 'Sports', icon: '⚽', count: 67 },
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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Welcome to NodeShop</h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100">Discover amazing products at unbeatable prices</p>
              <div className="space-x-4">
                <Link href="/products" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Shop Now</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link key={category.name} href="/products" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                  <p className="text-gray-600">{category.count} items</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8 animate-slide-up">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-4">All Products</h1>
 
            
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
                        <div className="flex items-start mb-3">
                          {/* <div className="flex text-yellow-400">
                            {'★'.repeat(Math.floor(product.rating))}
                            {'☆'.repeat(5 - Math.floor(product.rating))}
                          </div> */}
                          <span className="text-sm  text-slate-500  font-medium">{product.shortdescription}</span>
                        </div>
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