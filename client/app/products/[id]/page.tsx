'use client'
import { useEffect, useState, use, useCallback } from 'react'
import Link from 'next/link'
import Navbar from '../../components/user/Navbar'
import Footer from '../../components/user/Footer'
import { useProduct } from '@/app/hooks/Product'
import { Products } from '@/app/interfaces/type'
import { showToast } from 'nextjs-toast-notify'

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [quantity, setQuantity] = useState(1)

  // const product = {
  //   id: params.id,
  //   name: 'Wireless Bluetooth Headphones',
  //   price: 99.99,
  //   originalPrice: 129.99,
  //   rating: 4.5,
  //   reviews: 128,
  //   description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality.',
  //   features: [
  //     'Active Noise Cancellation',
  //     '30-hour battery life',
  //     'Quick charge: 5 min = 3 hours',
  //     'Premium sound quality',
  //   ],
  //   inStock: true,
  // }

  const { importproductbyid } = useProduct();

  const [getproduct, setgetproduct] = useState<Products | null>(null);
  // const [productname, setproductname] = useState<Products>(null);

 

  useEffect(() => {
    if (!resolvedParams.id) return;

    const fetchProducts = async () => {
      try {
        const ProdById = await importproductbyid(resolvedParams.id);
        setgetproduct(ProdById);
      } catch (error) {
        console.error('Error importing products:', error);
      }
    };
    
    fetchProducts();
  }, [resolvedParams.id]); // Only depend on the ID, not the function




  const addToCart = () => {
    if (!getproduct) return;
    
    const cartItem = {
      _id: getproduct._id,
      name: getproduct.name,
      price: getproduct.price,
      image: getproduct.image,
      quantity: quantity
    };
    
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItemIndex = existingCart.findIndex((item: any) => item._id === getproduct._id);
    
    if (existingItemIndex > -1) {
      existingCart[existingItemIndex].quantity += quantity;
    } else {
      existingCart.push(cartItem);
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    // Trigger storage event for navbar update
    window.dispatchEvent(new Event('storage'));
    showToast.success(`${getproduct.name} added to cart!`);
  };








  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-600">
              <li><Link href="/home" className="hover:text-blue-600 transition-colors">Home</Link></li>
              <li>/</li>
              <li><Link href="/products" className="hover:text-blue-600 transition-colors">Products</Link></li>
              <li>/</li>
              <li className="text-blue-600 font-medium">{getproduct?.name}</li>
            </ol>
          </nav>

          {getproduct && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-fade-in-up">
              <div>
                <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden shadow-lg group relative">
                  <img src={getproduct.image} alt={getproduct.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                   HOT
                  </div>
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-bold text-white ${
                    getproduct.inStock ? 'bg-green-500' : 'bg-red-500'
                  }`}>
                    {getproduct.inStock ? ' Stock' : 'Out'}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{getproduct.name}</h1>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="text-4xl font-bold text-blue-600">RS.{getproduct.price}</span>
                    {getproduct.originalPrice && (
                      <span className="text-xl text-gray-500 line-through">RS.{getproduct.originalPrice}</span>
                    )}
                  </div>
                  <p className={`font-medium ${
                    getproduct.inStock ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {getproduct.inStock ? ' In Stock' : ' Out of Stock'}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <p className="text-gray-700 leading-relaxed">{getproduct.description}</p>
                </div>

                {getproduct.features && (
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="font-bold text-lg mb-4">Key Features</h3>
                    <ul className="space-y-2">
                      {getproduct.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-700">
                          <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="mb-6">
                    <label className="block text-lg font-bold text-gray-900 mb-3">Quantity</label>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-12 h-12 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full flex items-center justify-center font-bold transition-all hover:scale-110"
                      >
                        -
                      </button>
                      <span className="w-16 text-center font-bold text-xl bg-gray-100 py-2 rounded-lg">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-12 h-12 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full flex items-center justify-center font-bold transition-all hover:scale-110"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button 
                    onClick={addToCart}
                    disabled={!getproduct.inStock}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-xl transition-all transform hover:scale-105 shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {getproduct.inStock ? `Add to Cart - RS.${(getproduct.price * quantity).toFixed(2)}` : 'Out of Stock'}
                  </button>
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