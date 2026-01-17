'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLogin } from '../hooks/Login'
import { validatePassword } from '../utils/validatePassword'
import { showToast } from 'nextjs-toast-notify'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const { importloginUser } = useLogin()
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {

      if (!formData.email || !formData.password) {
        showToast.error('Please fill all the fields.')
        setLoading(false)
        return
      }

      const passwordErrors = validatePassword(formData.password)
      if (passwordErrors.length > 0) {
        showToast.warning(passwordErrors[0])
        setLoading(false)
        return
      }
      if (!formData.email.includes('@')) {
        showToast.error('Invalid email address.')
        setLoading(false)
        return
      }

      const result = await importloginUser(formData.email, formData.password)

      if (result && result.token) {
        // Store token and user data in localStorage
        localStorage.setItem('token', result.token)
        localStorage.setItem('user', JSON.stringify(result.user))
        localStorage.setItem('userToken', result.token)


        console.log('Login successful:', result)
        showToast.success('Login successful!')

        // Redirect to home
        router.push('/home')
      } else {
        showToast.error('Login failed. Please check your credentials.')
      }
    } catch (error) {
      console.error('Login error:', error)
      showToast.error('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }






  return (


    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8">
        <div>
          <div className="text-center">
            <div className="text-4xl mb-4">🔐</div>
            <h2 className="text-3xl font-bold text-white">Sign in to your account</h2>


            <p className="mt-2 text-sm text-gray-400">
              Or{' '}
              <Link href="/register" className="font-medium text-blue-600 hover:text-blue-500">
                create a new account
              </Link>
            </p>
          </div>
        </div>

        <div className="bg-gray-800 py-8 px-6 shadow-xl rounded-lg">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                Email address
              </label>
              <div className="mt-1">

                <input
                  type="text"

                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-lg placeholder-gray-400 bg-gray-700 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your email"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                Password
              </label>
              <div className="mt-1">
                <input
                  type="password"

                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-lg placeholder-gray-400 bg-gray-700 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your password"
                  disabled={loading}
                />

              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-600 bg-gray-700 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <Link href="/forgot-password" className="font-medium text-blue-400 hover:text-blue-300">
                  Forgot password?
                </Link>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                {loading ? 'Signing in...' : ' Sign in'}
              </button>
            </div>

            <div className="text-center">
              <Link href="/adminlogin" className="font-medium text-blue-600 hover:text-blue-500">
                Login with Admin
              </Link>


            </div>
          </form>
        </div>
      </div>
    </div>
    ///



    // <div className="min-h-screen flex items-center justify-center bg-gray-50">
    //   <div className="max-w-md w-full space-y-8 p-8">
    //     <div className="text-center">
    //       <h2 className="text-3xl font-bold text-gray-900">Sign in to your account</h2>
    //       <p className="mt-2 text-sm text-gray-600">
    //         Or{' '}
    //         <Link href="/register" className="font-medium text-blue-600 hover:text-blue-500">
    //           create a new account
    //         </Link>
    //       </p>
    //     </div>

    //     <div className="bg-white py-8 px-6 shadow-sm rounded-lg">
    //       {error && (
    //         <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
    //           {error}
    //         </div>
    //       )}

    //       <form className="space-y-6" onSubmit={handleSubmit}>
    //         <div>
    //           <label className="block text-sm font-medium text-gray-700">Email address</label>
    //           <input
    //             type="email"
    //             required
    //             value={formData.email}
    //             onChange={(e) => setFormData({ ...formData, email: e.target.value })}
    //             className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
    //             placeholder="Enter your email"
    //             disabled={loading}
    //           />
    //         </div>

    //         <div>
    //           <label className="block text-sm font-medium text-gray-700">Password</label>
    //           <input
    //             type="password"
    //             required
    //             value={formData.password}
    //             onChange={(e) => setFormData({ ...formData, password: e.target.value })}
    //             className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
    //             placeholder="Enter your password"
    //             disabled={loading}
    //           />
    //         </div>

    //         <button
    //           type="submit"
    //           disabled={loading}
    //           className="w-full py-2 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
    //         >
    //           {loading ? 'Signing in...' : 'Sign in'}
    //         </button>
    //       </form>
    //       <p className="mt-2 text-sm text-gray-600">
    //         {' '}
    //         <Link href="/adminlogin" className="font-medium text-blue-600 hover:text-blue-500">
    //           Login with Admin
    //         </Link>
    //       </p>
    //     </div>

    //   </div>

    // </div>
  )
}