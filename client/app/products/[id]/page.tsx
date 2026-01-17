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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-600">
              <li><Link href="/home" className="hover:text-blue-600">Home</Link></li>
              <li>/</li>
              <li><Link href="/products" className="hover:text-blue-600">Products</Link></li>
              <li>/</li>
              {/* <li className="text-gray-900">{product.name}</li> */}
            </ol>
          </nav>

          {getproduct && <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="aspect-square bg-gray-200 rounded-lg mb-4 relative overflow-hidden">
                {/* <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-6xl">📷</div> */}
                <img src={getproduct.image} alt={getproduct.name} className="w-full h-full object-cover" />

              </div>
            </div>

            <div>
              <h1 className="text-3xl font-bold mb-4">{getproduct.name}</h1>

              {/* <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {'★'.repeat(Math.floor(getproduct.rating || 4.5))}
                  {'☆'.repeat(5 - Math.floor(getproduct.rating || 4.5))}
                </div>
                <span className="text-sm text-gray-600">({getproduct.reviews || 0} reviews)</span>
              </div> */}

              <div className="mb-6">
                <div className="flex items-center space-x-4">
                  <span className="text-3xl font-bold text-blue-600">RS.{getproduct.price}</span>
                  {getproduct.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">₹{getproduct.originalPrice}</span>
                  )}
                </div>
                <p className="text-green-600 font-medium mt-2">
                  {getproduct.inStock ? 'In Stock' : 'Out of Stock'}
                </p>
              </div>

              <p className="text-gray-700 mb-6">{getproduct.description}</p>
              {getproduct.features && <div className="mb-8">
                <h3 className="font-semibold text-lg mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {getproduct.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={addToCart}
                    disabled={!getproduct.inStock}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {getproduct.inStock ? `Add to Cart - RS.${(getproduct.price * quantity).toFixed(2)}` : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>
          </div>}
        </div>
      </main>
      <Footer />
    </div>
  )
}