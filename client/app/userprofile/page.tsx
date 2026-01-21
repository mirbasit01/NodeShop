'use client'
import React, { useEffect, useState } from 'react'
import Navbar from '../components/user/Navbar'
import Footer from '../components/user/Footer'
import { useRouter } from 'next/navigation'
import { useUsers } from '../hooks/user'
import { Order, User } from '../interfaces/type'
import { showToast } from 'nextjs-toast-notify'
import Loader from '../components/Loader'

const Page = () => {
    const router = useRouter()
    const [activeTab, setActiveTab] = useState('accountnew')
    const [imagePreview, setImagePreview] = useState<string | null>(null)
    const [showPasswordModal, setShowPasswordModal] = useState(false)
    const [Loading, setLoading] = useState(false)
    const [UserProfile, setUserProfile] = useState<User | null>(null)
    const [orders, setOrders] = useState<Order[]>([]);
    const { importUserProfile, updateUserProfile, importgetUserOrder } = useUsers()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        number: '',
        userimage: '',
        address: ''
    })

    const handleLogout = () => {
        localStorage.removeItem('token')
        router.push('/login')
    }

    const handleImageChange = (file: File | undefined) => {
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                setImagePreview(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        const file = e.dataTransfer.files[0]
        if (file && file.type.startsWith('image/')) {
            handleImageChange(file)
        }
    }






    useEffect(() => {
        const GetUserProfile = async () => {
            try {
                setLoading(true)


                // JWT Token se user ID nikalna
                const token = localStorage.getItem('token')
                if (!token) return

                // Token ko 3 parts mein split karo: [header, payload, signature]
                const parts = token.split('.')

                // Middle part (payload) ko decode karo
                const payload = JSON.parse(atob(parts[1]))

                // Payload se user ID nikalo
                const userId = payload.userId || payload.id || payload._id

                if (!userId) {
                    console.error('No user ID found in token')
                    return
                }

                const res = await importUserProfile(userId);
                console.log(res, 'resresres')
                if (res) {
                    // Set user profile from nested user object
                    setUserProfile(res.user)

                    // Set form data from user object
                    setFormData({
                        name: res.user?.name || '',
                        email: res.user?.email || '',
                        number: res.user?.number || '',
                        userimage: res.user?.userimage || '',
                        address: res.user?.address || ''
                    })

                    if (res.user?.userimage) {
                        localStorage.setItem('userimage', res.user.userimage)
                    }
                    setImagePreview(res.user?.userimage || null)

                    // Set orders from the orders array
                    if (res.orders) {
                        setOrders(res.orders);
                    }
                }
            } catch (error) {
                console.error('USER PROFILE', error);
            } finally {
                setLoading(false)
            }
        };

        GetUserProfile();
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const token = localStorage.getItem('token')
            if (!token) return

            const parts = token.split('.')
            const payload = JSON.parse(atob(parts[1]))
            const userId = payload.userId || payload.id || payload._id

            if (!userId) return

            const updatedData = {
                ...formData,
                userimage: imagePreview || formData.userimage
            }

            const res = await updateUserProfile(userId, updatedData)
            if (res) {
                setUserProfile(res)
                if (res.userimage) {
                    localStorage.setItem('userimage', res.userimage)
                }
                showToast.success('Profile updated successfully!')
            }
        } catch (error) {

            console.error('Update error:', error)
            showToast.error('Failed to update profile')
        }finally {
      setLoading(false)
    }

    }
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'text-yellow-600 bg-yellow-100';
            case 'confirmed': return 'text-blue-600 bg-blue-100';
            case 'shipped': return 'text-purple-600 bg-purple-100';
            case 'delivered': return 'text-green-600 bg-green-100';
            case 'cancelled': return 'text-red-600 bg-red-100';
            default: return 'text-gray-600 bg-gray-100';
        }
    };

     if (Loading) return (
        <Loader />
      )
    


     
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Navbar />

            <div className="container mx-auto px-4 py-10 max-w-7xl">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">My Account</h1>
                    <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="w-full lg:w-72">
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                            {/* User Profile Section */}
                            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                                        {UserProfile?.userimage ? (
                                            <img src={UserProfile.userimage} alt={UserProfile.name} className="w-16 h-16 rounded-full object-cover" />
                                        ) : (
                                            UserProfile?.name?.charAt(0).toUpperCase() || 'U'
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">{UserProfile?.name || 'User'}</h3>
                                        <p className="text-blue-100 text-sm">{UserProfile?.email || 'email@example.com'}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Navigation Menu */}
                            <div className="p-4">
                                <nav className="space-y-2">
                                    <button
                                        onClick={() => setActiveTab('account')}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'account'
                                            ? 'bg-blue-50 text-blue-600 shadow-sm'
                                            : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        Account Details
                                    </button>
                                    <button
                                        // onClick={() => router.push('/orders')}
                                        onClick={() => setActiveTab('accountnew')}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'accountnew'
                                            ? 'bg-blue-50 text-blue-600 shadow-sm'
                                            : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                    // className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50 transition-all font-medium"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                        </svg>
                                        My Orders
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all font-medium"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                        Logout
                                    </button>
                                </nav>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}

                    <div className="flex-1">
                        {activeTab === 'account' && (
                            <div className="bg-white rounded-2xl shadow-lg p-8">
                                <div className="border-b border-gray-200 pb-6 mb-8">
                                    <h2 className="text-2xl font-bold text-gray-800">Account Details</h2>
                                    <p className="text-gray-600 mt-1">Update your personal information</p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* User Image Upload */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                                            Profile Picture
                                        </label>
                                        <div
                                            onDragOver={(e) => e.preventDefault()}
                                            onDrop={handleDrop}
                                            className="border-2 border-dashed border-gray-300  rounded-xl p-8 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50/50 transition-all"
                                        >
                                            <input
                                                type="file"
                                                accept="image/*"
                                                id="imageUpload"
                                                className="hidden"
                                                onChange={(e) => handleImageChange(e.target.files?.[0])}
                                            />

                                            <label htmlFor="imageUpload" className="cursor-pointer flex flex-col items-center">
                                                {imagePreview ? (
                                                    <div className="flex flex-col items-center">
                                                        <img
                                                            src={imagePreview}
                                                            alt="Preview"
                                                            className="w-32 h-32 rounded-full object-cover mb-4 ring-4 ring-blue-100"
                                                        />
                                                        <p className="text-sm text-gray-600 font-medium">Click or drag to change photo</p>
                                                    </div>
                                                ) : (
                                                    <div className="flex flex-col items-center py-6">
                                                        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                                            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                            </svg>
                                                        </div>
                                                        <p className="text-base text-gray-700 mb-1 font-semibold">
                                                            Drag & drop your photo here
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            or click to browse (JPG, PNG, GIF)
                                                        </p>
                                                    </div>
                                                )}
                                            </label>
                                        </div>
                                    </div>

                                    {/* Two Column Layout */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Name */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Full Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                                placeholder="Enter your name"
                                            />
                                        </div>

                                        {/* Phone Number */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Phone Number <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="tel"
                                                value={formData.number}
                                                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                                placeholder="Enter phone number"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Email */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Email Address <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                                placeholder="Enter email"
                                            />
                                        </div>

                                        {/* Gender */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Gender
                                            </label>
                                            <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all">
                                                <option>Select Gender</option>
                                                <option>Male</option>
                                                <option>Female</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Address */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Address
                                        </label>
                                        <textarea
                                            rows={4}
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                                            placeholder="Enter your complete address"
                                        />
                                    </div>

                                    {/* Password Section */}
                                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-700">Password</h3>
                                                <p className="text-sm text-gray-500 mt-1">Update your account password</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setShowPasswordModal(true)}
                                                className="px-6 py-2.5 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition-all font-medium shadow-sm"
                                            >
                                                Change Password
                                            </button>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-4 pt-4">
                                        <button
                                            type="submit"
                                            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
                                        >
                                            Save Changes
                                        </button>
                                        <button
                                            type="button"
                                            className="px-8 py-3 bg-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-300 transition-all"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {activeTab === 'accountnew' && (
                            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                                    <h2 className="text-2xl font-bold">My Orders</h2>
                                    <p className="text-blue-100 mt-1">Track and manage your orders</p>
                                </div>

                                <div className="p-6">
                                    {orders.length === 0 ? (
                                        <div className="text-center py-16 ">
                                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                </svg>
                                            </div>
                                            <h3 className="text-xl font-semibold text-gray-800 mb-2">No Orders Yet</h3>
                                            <p className="text-gray-500 mb-6">You haven't placed any orders yet. Start shopping to see your orders here!</p>
                                            <button
                                                onClick={() => router.push('/products')}
                                                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-medium"
                                            >
                                                Start Shopping
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="space-y-6">
                                            {orders.map((order) => (
                                                <div key={order._id} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all">
                                                    {/* Order Header */}
                                                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                                                        <div className="flex justify-between items-center">
                                                            <div>
                                                                <h3 className="text-lg font-bold text-gray-800">Order #{order._id.slice(-8)}</h3>
                                                                <p className="text-sm text-gray-500 mt-1">
                                                                    Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                                        year: 'numeric',
                                                                        month: 'long',
                                                                        day: 'numeric'
                                                                    })}
                                                                </p>
                                                            </div>
                                                            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                                                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Order Content */}
                                                    <div className="p-6">
                                                        {/* Products */}
                                                        <div className="mb-6">
                                                            <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                                                                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                                </svg>
                                                                Products ({order.products.length})
                                                            </h4>
                                                            <div className="space-y-4">
                                                                {order.products.map((item, index) => (
                                                                    <div key={index} className="flex items-center p-4 bg-gray-50 rounded-xl">
                                                                        <div className="w-16 h-16 bg-white rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                                                                            <img
                                                                                src={item?.productId?.image || '/api/placeholder/64/64'}
                                                                                alt={item?.productId?.name || 'Product'}
                                                                                className="w-full h-full object-cover"
                                                                            />
                                                                        </div>
                                                                        <div className="flex-1 ml-4">
                                                                            <h5 className="font-semibold text-gray-800">{item?.productId?.name || 'Product Name'}</h5>
                                                                            <p className="text-sm text-gray-500 mt-1">Quantity: {item.quantity}</p>
                                                                            <p className="text-sm text-gray-500">Price: RS.{item.price}</p>
                                                                        </div>
                                                                        <div className="text-right">
                                                                            <p className="font-bold text-lg text-gray-800">RS.{(item.price * item.quantity).toLocaleString()}</p>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        {/* Shipping & Total */}
                                                        <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                                                            {/* Shipping Address */}
                                                            <div>
                                                                <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                                                                    <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                                    </svg>
                                                                    Shipping Address
                                                                </h4>
                                                                <div className="bg-gray-50 p-4 rounded-xl">
                                                                    <p className="font-medium text-gray-800">{order.shippingAddress.fullName}</p>
                                                                    <p className="text-sm text-gray-600 mt-1">{order.shippingAddress.address}</p>
                                                                    <p className="text-sm text-gray-600">{order.shippingAddress.city}</p>
                                                                </div>
                                                            </div>

                                                            {/* Order Summary */}
                                                            <div>
                                                                <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                                                                    <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                                                    </svg>
                                                                    Order Summary
                                                                </h4>
                                                                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl">
                                                                    <div className="flex justify-between items-center mb-2">
                                                                        <span className="text-gray-600">Subtotal:</span>
                                                                        <span className="font-medium">RS.{order.totalAmount.toLocaleString()}</span>
                                                                    </div>
                                                                    <div className="flex justify-between items-center mb-2">
                                                                        <span className="text-gray-600">Shipping:</span>
                                                                        <span className="font-medium text-green-600">Free</span>
                                                                    </div>
                                                                    <div className="border-t border-blue-200 pt-2 mt-2">
                                                                        <div className="flex justify-between items-center">
                                                                            <span className="font-semibold text-gray-800">Total:</span>
                                                                            <span className="font-bold text-xl text-blue-600">RS.{order.totalAmount.toLocaleString()}</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />

            {/* Change Password Modal */}
            {showPasswordModal && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative transform transition-all">
                        {/* Close Button */}
                        <button
                            onClick={() => setShowPasswordModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Modal Header */}
                        <div className="mb-6">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800">Change Password</h3>
                            <p className="text-sm text-gray-500 mt-2">Please enter your current password and choose a new one</p>
                        </div>

                        {/* Password Form */}
                        <form className="space-y-5">
                            {/* Current Password */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Current Password <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="password"
                                    placeholder="Enter current password"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                    required
                                />
                            </div>

                            {/* New Password */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    New Password <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="password"
                                    placeholder="Enter new password"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                    required
                                />
                            </div>

                            {/* Confirm New Password */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Confirm New Password <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="password"
                                    placeholder="Confirm new password"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                    required
                                />
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowPasswordModal(false)}
                                    className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-semibold"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-semibold shadow-lg hover:shadow-xl"
                                >
                                    Update Password
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Page