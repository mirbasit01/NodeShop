'use client'
import { useProduct } from '@/app/hooks/Product';
import { User } from '@/app/interfaces/type';
import { useEffect, useState } from 'react'
import { usePagination } from '@/app/hooks/Pagination';
import Loader from '@/app/components/Loader';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [filterRole, setFilterRole] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [openDropdowntwo, setOpenDropdowntwo] = useState<string | null>(null)
  const [Loading, setLoading] = useState(false)

  const { importGetAllUser, importuserstatuschange } = useProduct();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)

        const res = await importGetAllUser();
        const data = res.data || res;
        const allUsers = [...(data.users || []), ...(data.admins || [])];
        setUsers(allUsers)
      } catch (error) {
        console.error('Error importing users:', error);
      } finally {
        setLoading(false)
      }
    };

    fetchUsers();
  }, [])



  const filteredUsers = Array.isArray(users) ? users.filter(user => {
    if (filterRole !== 'all' && user.role !== filterRole) return false
    if (filterStatus !== 'all' && user.status !== filterStatus) return false
    if (searchQuery && !user.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !user.email.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  }) : []

  const { currentItems: currentUsers, PaginationComponent } = usePagination({ data: filteredUsers, itemsPerPage: 5, itemName: 'users' })

  const activeUsers = Array.isArray(users) ? users.filter(u => u.status === 'active').length : 0
  const inactiveUsers = Array.isArray(users) ? users.filter(u => u.status === 'inactive').length : 0
  const adminUsers = Array.isArray(users) ? users.filter(u => u.role === 'admin').length : 0

 // api status change 
  
  const toggleUserStatus = async (usersId: string) => {
    const currentUser = users.find(p => p._id === usersId)
    if (!currentUser) return
    
    const newStatus = currentUser.status === 'active' ? 'inactive' : 'active'
    
    try {
      setLoading(true)
      await importuserstatuschange(usersId, { status: newStatus })
      setUsers(users.map(p =>
        p._id === usersId ? { ...p, status: newStatus } : p
      ))
    } catch (error) {
      console.error('Error updating user status:', error)
    } finally {
      setLoading(false)
    }
    setOpenDropdowntwo(null)
    setSelectedUser(null)
  }

  if (Loading) return (
    <Loader />
  )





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

        input:focus, select:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }
      `}</style>

      <div className="max-w-7xl mx-auto space-y-8" onClick={() => setOpenDropdown(null)}>
        {/* Header */}
        <div className="flex justify-between items-start animate-slide-up">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Users Management
            </h1>
            <p className="text-slate-600 text-lg font-medium">Manage customer accounts and permissions</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-in">
          <div className="glass-effect rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 font-medium">Active Users</p>
                <p className="text-3xl font-bold text-green-600">{activeUsers}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <span className="text-green-600 text-xl">👥</span>
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 font-medium">Inactive Users</p>
                <p className="text-3xl font-bold text-red-600">{inactiveUsers}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <span className="text-red-600 text-xl">⏸️</span>
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 font-medium">Admin Users</p>
                <p className="text-3xl font-bold text-purple-600">{adminUsers}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <span className="text-purple-600 text-xl">👑</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="glass-effect rounded-2xl p-6 shadow-xl border border-white/20 animate-scale-in">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:border-blue-300 focus:border-blue-500"
              />
            </div>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-3 rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:border-blue-300 focus:border-blue-500"
            >
              <option value="all">All Roles</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 rounded-xl border border-slate-200 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:border-blue-300 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="glass-effect rounded-2xl shadow-xl border border-white/20 overflow-hidden animate-slide-up">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gradient-to-r from-slate-50 to-blue-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">User</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Role</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Orders</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Total Spent</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Join Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {currentUsers.map((user, index) => (
                  <tr key={user._id} className="hover:bg-blue-50/50 transition-all duration-200">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
                          <span className="text-white font-bold text-sm">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{user.name}</p>
                          <p className="text-slate-500 text-sm">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${user.role === 'admin'
                        ? 'bg-purple-100 text-purple-700 border border-purple-200'
                        : 'bg-blue-100 text-blue-700 border border-blue-200'
                        }`}>
                        {user.role === 'admin' ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${user.status === 'active'
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-red-100 text-red-700 border border-red-200'
                        }`}>
                        {user.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-700 font-medium">{user.totalOrders || 0}</td>
                    <td className="px-6 py-4 text-slate-700 font-medium">{user.totalAmount?.toFixed(2) || '0'}</td>
                    <td className="px-6 py-4 text-slate-700">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US') : 'N/A'}
                    </td>

                    {/* // add 3 tode / */}

                    <td className="px-8 py-6 whitespace-nowrap">
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setOpenDropdowntwo(openDropdowntwo === user._id ? null : user._id)
                          }}
                          className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
                          </svg>
                        </button>

                        {openDropdowntwo === user._id && (
                          <div
                            className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-lg border border-slate-200 z-10"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="py-1">
                              <button
                                onClick={() => setSelectedUser(user)}
                                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-all duration-200 block"
                              >
                                View
                              </button>
                              {user.role !== 'admin' && (
                                <button
                                  onClick={() => toggleUserStatus(user._id, user.status === 'active' ? 'active' : 'inactive')}
                                  className={`w-full text-left px-4 py-2 text-sm transition-all duration-200 block ${user.status === 'active'
                                    ? 'text-red-600 hover:bg-red-50'
                                    : 'text-green-600 hover:bg-green-50'
                                    }`}
                                >
                                  {user.status === 'active' ? 'Deactivate' : 'Activate'}
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </td>





                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PaginationComponent />
        </div>

        {/* User Details Modal */}
        {selectedUser && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="glass-effect rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20 animate-scale-in">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-blue-600 bg-clip-text text-transparent">
                    User Details
                  </h2>
                  <button
                    onClick={() => setSelectedUser(null)}
                    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-all duration-200"
                  >
                    <span className="text-slate-600">✕</span>
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                        <span className="text-white font-bold text-xl">
                          {selectedUser.name.split(' ').map((n: string) => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-800">{selectedUser.name}</h3>
                        <p className="text-slate-600">{selectedUser.email}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/60 p-4 rounded-lg">
                        <p className="text-slate-600 text-sm font-medium mb-1">Role</p>
                        <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${selectedUser.role === 'admin'
                          ? 'bg-purple-100 text-purple-700 border border-purple-200'
                          : 'bg-blue-100 text-blue-700 border border-blue-200'
                          }`}>
                          {selectedUser.role === 'admin' ? 'Admin' : 'User'}
                        </span>
                      </div>
                      <div className="bg-white/60 p-4 rounded-lg">
                        <p className="text-slate-600 text-sm font-medium mb-1">Status</p>
                        <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${selectedUser.status === 'active'
                          ? 'bg-green-100 text-green-700 border border-green-200'
                          : 'bg-red-100 text-red-700 border border-red-200'
                          }`}>
                          {selectedUser.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <div className="bg-white/60 p-4 rounded-lg">
                        <p className="text-slate-600 text-sm font-medium mb-1">Total Orders</p>
                        <p className="text-lg font-bold text-slate-800">{selectedUser.totalOrders || 0}</p>
                      </div>
                      <div className="bg-white/60 p-4 rounded-lg">
                        <p className="text-slate-600 text-sm font-medium mb-1">Total Spent</p>
                        <p className="text-lg font-bold text-slate-800">{selectedUser.totalAmount?.toFixed(2) || '0'}</p>
                      </div>
                      <div className="bg-white/60 p-4 rounded-lg col-span-2">
                        <p className="text-slate-600 text-sm font-medium mb-1">Join Date</p>
                        <p className="text-lg font-bold text-slate-800">
                          {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleDateString('en-US') : 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      onClick={() => setSelectedUser(null)}
                      className="px-6 py-2 text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all duration-200"
                    >
                      Close
                    </button>
                    {selectedUser.role !== 'admin' && (
                      <button
                        // onClick={() => {
                        //   toggleUserStatus(selectedUser._id)
                        //   setSelectedUser({ ...selectedUser, status: selectedUser.status === 'active' ? 'inactive' : 'active' })
                        // }}
                        onClick={() => toggleUserStatus(selectedUser._id, selectedUser.status === 'active' ? 'active' : 'inactive')}

                        className={`px-6 py-2 rounded-xl font-medium transition-all duration-200 ${selectedUser.status === 'active'
                          ? 'bg-red-500 text-white hover:bg-red-600 shadow-lg'
                          : 'bg-green-500 text-white hover:bg-green-600 shadow-lg'
                          }`}
                      >
                        {selectedUser.status === 'active' ? 'Deactivate User' : 'Activate User'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}