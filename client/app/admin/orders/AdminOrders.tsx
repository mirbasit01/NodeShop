'use client';
import { useState, useEffect } from 'react';
import { showToast } from 'nextjs-toast-notify'

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

interface OrderProduct {
  productId: Product;
  quantity: number;
  price: number;
}

interface Order {
  _id: string;
  userId: {
    _id: string;
    name: string;
    email: string;
  };
  products: OrderProduct[];
  totalAmount: number;
  status: string;
  createdAt: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    phone: string;
  };
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:5000/user/admin/orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:5000/user/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      const data = await response.json();
      if (data.success) {
        showToast.success('Order status updated');
        fetchOrders();
      } else {
        showToast.error(data.message || 'Failed to update');
      }
    } catch (error) {
      showToast.error('Failed to update order status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'confirmed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'shipped': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
          Orders Management
        </h1>
        <p className="text-gray-600">Track and manage customer orders</p>
      </div>

      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-blue-500 to-purple-600">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Order ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Items</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Date</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order, idx) => (
                <tr key={order._id} className={`${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50 transition-colors`}>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-gray-900">#{order._id.slice(-8)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">{order.userId.name}</div>
                    <div className="text-xs text-gray-500">{order.userId.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-green-600">{order.totalAmount}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-700">{order.products.length} items</span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      className={`px-3 py-1 text-xs font-bold rounded-full border-2 ${getStatusColor(order.status)} cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-bold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-t-3xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">
                  Order #{selectedOrder._id.slice(-8)}
                </h2>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all"
                >
                  <span className="text-white text-xl">✕</span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl border-2 border-blue-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Customer Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <p className="text-xs text-gray-500 font-semibold mb-1">Name</p>
                    <p className="text-sm font-bold text-gray-900">{selectedOrder.userId.name}</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm">
                    <p className="text-xs text-gray-500 font-semibold mb-1">Email</p>
                    <p className="text-sm font-bold text-gray-900">{selectedOrder.userId.email}</p>
                  </div>
                  <div className="col-span-2 bg-white p-4 rounded-xl shadow-sm">
                    <p className="text-xs text-gray-500 font-semibold mb-2">Shipping Address</p>
                    <p className="text-sm font-bold text-gray-900">{selectedOrder.shippingAddress.fullName}</p>
                    <p className="text-sm text-gray-700">{selectedOrder.shippingAddress.address}</p>
                    <p className="text-sm text-gray-700">{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.postalCode}</p>
                    <p className="text-sm text-gray-700">📞 {selectedOrder.shippingAddress.phone}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Order Items</h3>
                <div className="border-2 border-gray-200 rounded-2xl overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-gray-100 to-gray-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Product</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Qty</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Price</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {selectedOrder.products.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-3 flex items-center space-x-3">
                            <img src={item.productId.image} alt={item.productId.name} className="w-12 h-12 object-cover rounded-lg shadow" />
                            <span className="text-sm font-semibold text-gray-900">{item.productId.name}</span>
                          </td>
                          <td className="px-4 py-3 text-sm font-bold text-gray-700">{item.quantity}</td>
                          <td className="px-4 py-3 text-sm font-bold text-gray-700">{item.price}</td>
                          <td className="px-4 py-3 text-sm font-bold text-green-600">{item.price * item.quantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t-2 border-gray-200">
                <div>
                  <p className="text-2xl font-bold text-gray-900">Total: {selectedOrder.totalAmount}</p>
                  <p className="text-sm text-gray-600">Status: <span className={`inline-flex px-2 py-1 text-xs font-bold rounded-full border ${getStatusColor(selectedOrder.status)}`}>{selectedOrder.status}</span></p>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
