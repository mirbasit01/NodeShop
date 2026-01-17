'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLogin } from '../hooks/Login'
import { showToast } from 'nextjs-toast-notify'
import { validatePassword } from '../utils/validatePassword'

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const { importRegisterUser } = useLogin()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (
        !formData.firstName ||
        !formData.lastName ||
        !formData.email ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        showToast.error('Please fill all the fields.')
        setLoading(false)
        return
      }

      if (!formData.email.includes('@')) {
        showToast.error('Invalid email address.')
        setLoading(false)
        return
      }

      if (formData.password !== formData.confirmPassword) {
        showToast.error('Passwords do not match.')
        setLoading(false)
        return
      }
      const passwordErrors = validatePassword(formData.password)
      if (passwordErrors.length > 0) {
        showToast.warning(passwordErrors[0]) 
        setLoading(false)
        return
      }
      const result = await importRegisterUser(
        `${formData.firstName} ${formData.lastName}`.trim(),
        formData.email,
        formData.password
      )

      if (result) {
        showToast.success('Account created successfully!')
        router.push('/login')
      } else {
        showToast.error('Registration failed.')
      }
      showToast.success('Account created successfully!')
    } catch (err) {
      console.error('Register error:', err)
      showToast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8">
        <div>
          <div className="text-center">
            {/* <div className="text-4xl mb-4">📝</div> */}
            <h2 className="text-3xl font-bold text-white">Create your account</h2>
            <p className="mt-2 text-sm text-gray-400">
              Or{' '}
              <Link href="/login" className="font-medium text-blue-400 hover:text-blue-300">
                sign in to your existing account
              </Link>
            </p>
          </div>
        </div>

        <div className="bg-gray-800 py-8 px-6 shadow-xl rounded-lg">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-lg placeholder-gray-400 bg-gray-700 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                disabled={loading}
              />
              <input
                type="text"
                placeholder="Last name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-lg placeholder-gray-400 bg-gray-700 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                disabled={loading}
              />
            </div>

            <input
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-lg placeholder-gray-400 bg-gray-700 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              disabled={loading}
            />

            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-lg placeholder-gray-400 bg-gray-700 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              disabled={loading}
            />

            <input
              type="password"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-lg placeholder-gray-400 bg-gray-700 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              disabled={loading}
            />

            <div className="flex items-center">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-600 bg-gray-700 rounded"
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-gray-300">
                I agree to the{' '}
                <a href="#" className="text-blue-400 hover:text-blue-300">
                  Terms and Conditions
                </a>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>

            <div className="text-center">
              <Link href="/adminlogin" className="text-sm text-gray-400 hover:text-gray-300">
                Admin Login →
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}