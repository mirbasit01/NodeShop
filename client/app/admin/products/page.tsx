'use client'
import Loader from '@/app/components/Loader';
import { useProduct } from '@/app/hooks/Product'
import { Products, ProductFormData } from '@/app/interfaces/type'
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react'
import { usePagination } from '@/app/hooks/Pagination';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Products[]>([]);
  const [Loading, setLoading] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Products | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    category: '',
    price: '',
    quantity: '',
    features: '',
    description: '',
    inStock: true,
    image: '',
    shortdescription: ''
  })
  const {
    importallproduct,
    importDeleteById,
    importUpdateById,
    importAddProduct,
    importUpdateinStock
  } = useProduct();







  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const Prod = await importallproduct();
        setProducts(Prod)
        // setgetproduct(Prod)
      } catch (error) {
        console.error('Error importing products:', error);
      } finally {
        setLoading(false)
      }
    };

    fetchProducts();
  }, [])



  const InStock = products.filter(p => p.inStock === true).length
  const OutStock = products.filter(p => p.inStock === false).length
  const OutofStock = products.filter(p => p.quantity === 0 || p.quantity === null || p.quantity === undefined).length


  // Filter products based on search query
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product._id.toString().includes(searchQuery)
  )

  // Use pagination hook
  const { currentItems: currentProducts, PaginationComponent } = usePagination({
    data: filteredProducts,
    itemsPerPage: 5,
    itemName: 'products'
  })

  const handleImageChange = (file: File | null) => {
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleImageChange(e.dataTransfer.files[0])
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  // api status instock
  const handleStatusChange = async (productId: string, newStatus: boolean) => {
    // Check if status is already the same, don't call API
    const currentProduct = products.find(p => p._id === productId)
    if (currentProduct && currentProduct.inStock === newStatus) {
      setOpenDropdown(null)
      return
    }
    setLoading(true)
    try {
      await importUpdateinStock(productId, { inStock: newStatus })
      setProducts(products.map(p =>
        p._id === productId ? { ...p, inStock: newStatus } : p
      ))
    } catch (error) {
      console.error('Error updating stock status:', error)
    } finally {
      setLoading(false)
    }
    setOpenDropdown(null)
  }

  // api call delete
  const handleDelete = async (id: string) => {
    setLoading(true)
    try {
      await importDeleteById(id);
      setProducts(products.filter(p => p._id !== id))
    } catch (error) {
      console.error('Error importing products:', error);
    } finally {
      setLoading(false)
    }
  }

  // update product
  const handleEdit = (product: Products) => {
    setEditingProduct(product)
    setFormData({
      name: product.name || '',
      category: product.category || '',
      price: product.price?.toString() || '',
      quantity: product.quantity?.toString() || '',
      features: product.features?.join(', ') || '',
      description: product.description || '',
      inStock: product.inStock !== false,
      image: product.image || '',
      shortdescription: product.shortdescription || ''
    })
    setShowAddModal(true)
  }

  // Form submission handler
  const handleSubmit = async () => {
    setLoading(true)
    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity),
        features: formData.features.split(',').map(f => f.trim()).filter(f => f)
      }

      // Only use image URL from form data
      if (formData.image) {
        submitData.image = formData.image
      } else if (editingProduct && editingProduct.image) {
        // Keep existing image for updates
        submitData.image = editingProduct.image
      }

      if (editingProduct) {
        await importUpdateById(editingProduct._id, submitData)
      } else {
        await importAddProduct(submitData)
      }

      const updatedProducts = await importallproduct()
      setProducts(updatedProducts)

      setShowAddModal(false)
      setEditingProduct(null)
      setImagePreview(null)
      setImageFile(null)
      setFormData({
        name: '',
        category: '',
        price: '',
        quantity: '',
        features: '',
        description: '',
        inStock: true,
        image: '',
        shortdescription: ''
      })
    } catch (error) {
      console.error('Error saving product:', error)
    } finally {
      setLoading(false)
    }
  }





  if (Loading) return (
    <Loader />
  )



  return (
    <>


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

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        .animate-slide-up {
          animation: slideUp 0.6s ease-out forwards;
        }

        .animate-slide-in {
          animation: slideIn 0.5s ease-out forwards;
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

        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }

        input:focus, select:focus, textarea:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }
      `}</style>

        <div className="max-w-7xl mx-auto space-y-8" onClick={() => setOpenDropdown(null)}>
          {/* Header */}
          <div className="flex justify-between items-start animate-slide-up">
            <div className="space-y-2">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
                Product Inventory
              </h1>
              <p className="text-lg text-slate-600 font-light">Manage and organize your products</p>
            </div>
            <button
              onClick={() => {
                setShowAddModal(true)
                setEditingProduct(null)
                setImagePreview(null)
              }}
              className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Add Product</span>
              </div>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="glass-effect rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:translate-y-[-4px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600">Total Products</span>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900">{products.length}</p>
              <p className="text-xs text-slate-500 mt-1">Active inventory items</p>
            </div>

            <div className="glass-effect rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:translate-y-[-4px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600">In Stock</span>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900">
                {/* {products.filter(p => p.status === 'Active').length} */}
                {InStock}
              </p>
              <p className="text-xs text-slate-500 mt-1">Available products</p>
            </div>

            <div className="glass-effect rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:translate-y-[-4px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600">Low Stock</span>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900">
                {/* {products.filter(p => p.status === 'Low Stock').length} */}
                {OutStock}
              </p>
              <p className="text-xs text-slate-500 mt-1">Need restock soon</p>
            </div>

            <div className="glass-effect rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:translate-y-[-4px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600">Out of Stock</span>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900">
                {/* {products.filter(p => p.status === 'Out of Stock').length} */}
                {OutofStock}
              </p>
              <p className="text-xs text-slate-500 mt-1">Unavailable items</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="glass-effect rounded-2xl p-6 shadow-xl animate-slide-up" style={{ animationDelay: '0.15s' }}>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                  }}
                  placeholder="Search by product name, category, or ID..."
                  className="w-full pl-12 pr-12 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('')
                    }}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-slate-50 to-indigo-50 rounded-xl border-2 border-slate-200">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <span className="text-sm font-semibold text-slate-700">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'Result' : 'Results'}
                </span>
              </div>
            </div>
          </div>

          {/* Products Table */}
          <div className="glass-effect rounded-3xl shadow-2xl overflow-hidden animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider bg-gradient-to-r from-slate-50 to-transparent">
                      Product
                    </th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentProducts.length > 0 ? (
                    currentProducts.map((product, index) => (
                      <tr
                        key={product._id}
                        className="hover:bg-gradient-to-r hover:from-indigo-50/50 hover:to-transparent transition-all duration-200"
                        style={{ animationDelay: `${0.3 + index * 0.05}s` }}
                      >
                        <td className="px-8 py-6 whitespace-nowrap">
                          <div className="flex items-center gap-4">
                            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden group">
                              {product.image ? (
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                              ) : (
                                <svg className="w-7 h-7 text-slate-400 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                              )}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-slate-900">{product.name}</div>
                              <div className="text-xs text-slate-500 font-mono">ID: {product._id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 whitespace-nowrap">
                          <span className="px-3 py-1 text-xs font-medium text-slate-700 bg-slate-100 rounded-full">
                            {product.category}
                          </span>
                        </td>
                        <td className="px-8 py-6 whitespace-nowrap">
                          <span className="text-sm font-bold text-slate-900">${product.price}</span>
                        </td>
                        <td className="px-8 py-6 whitespace-nowrap">
                          <span className="text-sm font-semibold text-slate-700">{product.quantity}</span>
                        </td>
                        <td className="px-8 py-6 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full ${product.inStock === true ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30' :
                            product.inStock === false ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30' :
                              'bg-gradient-to-r from-red-500 to-rose-500 text-white shadow-lg shadow-red-500/30'
                            }`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                            {product.inStock === true ? 'Active' : 'NO Active'}
                          </span>
                        </td>
                        <td className="px-8 py-6 whitespace-nowrap">
                          <div className="relative">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                setOpenDropdown(openDropdown === product._id ? null : product._id)
                              }}
                              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
                              </svg>
                            </button>

                            {openDropdown === product._id && (
                              <div
                                className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-lg border border-slate-200 z-10"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <div className="py-2">
                                  <button
                                    onClick={() => {
                                      handleEdit(product)
                                      setOpenDropdown(null)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                                  >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Edit
                                  </button>

                                  <button
                                    onClick={() => {
                                      handleDelete(product._id)
                                      setOpenDropdown(null)
                                    }}
                                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                  >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                    Delete
                                  </button>

                                  <div className="border-t border-slate-200 my-1"></div>

                                  <div className="px-4 py-2">
                                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</span>
                                  </div>

                                  <button
                                    onClick={() => handleStatusChange(product._id, true)}
                                    className={`w-full px-4 py-2 text-left text-sm hover:bg-green-50 flex items-center gap-2 ${product.inStock === true ? 'text-green-600 bg-green-50' : 'text-slate-700'
                                      }`}
                                  >
                                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                    Active
                                  </button>

                                  <button
                                    onClick={() => handleStatusChange(product._id, false)}
                                    className={`w-full px-4 py-2 text-left text-sm hover:bg-red-50 flex items-center gap-2 ${product.inStock === false ? 'text-red-600 bg-red-50' : 'text-slate-700'
                                      }`}
                                  >
                                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                    Non Active
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-8 py-16 text-center">
                        <div className="flex flex-col items-center gap-4">
                          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                            <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                          </div>
                          <div className="space-y-1">
                            <h3 className="text-lg font-semibold text-slate-900">No products found</h3>
                            <p className="text-sm text-slate-500">
                              Try adjusting your search to find what you're looking for
                            </p>
                          </div>
                          {searchQuery && (
                            <button
                              onClick={() => {
                                setSearchQuery('')
                              }}
                              className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
                            >
                              Clear Search
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <PaginationComponent />
          </div>
        </div>

        {/* Add/Edit Product Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-scale-in">
            <div className="glass-effect rounded-3xl p-8 w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-indigo-900 bg-clip-text text-transparent">
                    {editingProduct ? "Edit Product" : "Add New Product"}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">Fill in the product details below</p>
                </div>
                <button
                  onClick={() => {
                    setShowAddModal(false)
                    setEditingProduct(null)
                    setImagePreview(null)
                    setImageFile(null)
                  }}
                  className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center transition-colors"
                >
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Side - Form Fields */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Product Name */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      Product Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500"
                      placeholder="Enter product name"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500"
                    >
                      <option value="">Select Category</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Home">Home</option>
                      <option value="Fashion">Fashion</option>
                    </select>
                  </div>

                  {/* Price & Stock */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700">
                        Price
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">$</span>
                        <input
                          type="number"
                          step="0.01"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          className="w-full pl-8 pr-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500"
                          placeholder="0.00"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700">
                        Stock Quantity
                      </label>
                      <input
                        type="number"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      Product Features
                    </label>
                    <input
                      type="text"
                      value={formData.features}
                      onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500"
                      placeholder="Feature 1, Feature 2, Feature 3"
                    />
                    <p className="text-xs text-slate-500">Separate features with commas</p>
                  </div>


                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      Short Description
                    </label>
                    <input
                      type="text"
                      value={formData.shortdescription}
                      onChange={(e) => setFormData({ ...formData, shortdescription: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500"
                      placeholder="Enter Short Description"
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">
                      Product Description
                    </label>
                    <textarea
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500 resize-none"
                      placeholder="Describe your product in detail..."
                    ></textarea>
                  </div>




                  {/* In Stock Checkbox */}
                  <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-slate-50 to-indigo-50 rounded-xl border-2 border-slate-200">
                    <input
                      type="checkbox"
                      id="inStock"
                      checked={formData.inStock}
                      onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                      className="w-5 h-5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 focus:ring-2"
                    />
                    <label htmlFor="inStock" className="text-sm font-semibold text-slate-700 select-none cursor-pointer">
                      Product is in stock and available for purchase
                    </label>
                  </div>
                </div>

                {/* Right Side - Image Input */}
                <div className="lg:col-span-1 space-y-3">
                  <label className="block text-sm font-semibold text-slate-700">
                    Product Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 transition-all duration-200 hover:border-indigo-300 focus:border-indigo-500"
                    placeholder="https://example.com/image.jpg"
                  />
                  <p className="text-xs text-slate-500">Enter image URL link</p>

                  {/* Image Preview */}
                  {formData.image && (
                    <div className="mt-4 p-4 border-2 border-slate-200 rounded-xl">
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg"
                        onError={(e) => {
                          e.target.style.display = 'none'
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 pt-8 border-t border-slate-200 mt-8">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false)
                    setEditingProduct(null)
                    setImagePreview(null)
                    setImageFile(null)
                    setFormData({
                      name: '',
                      category: '',
                      price: '',
                      quantity: '',
                      features: '',
                      description: '',
                      inStock: true,
                      image: '',
                      shortdescription: ''
                    })
                  }}
                  className="px-8 py-3 text-slate-700 bg-white border-2 border-slate-200 rounded-xl font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={Loading}
                  className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all duration-300 hover:scale-105 disabled:opacity-50"
                >
                  {Loading ? 'Saving...' : (editingProduct ? "Update Product" : "Add Product")}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>

  )
}