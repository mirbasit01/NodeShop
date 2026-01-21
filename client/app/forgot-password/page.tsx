'use client'
import { useState } from 'react'
import Link from 'next/link'
import { showToast } from 'nextjs-toast-notify'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (!email) {
        showToast.error('Please enter your email address.')
        setLoading(false)
        return
      }

      if (!email.includes('@')) {
        showToast.error('Please enter a valid email address.')
        setLoading(false)
        return
      }

      // Simulate API call for forgot password
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setEmailSent(true)
      showToast.success('Password reset link sent to your email!')
    } catch (error) {
      console.error('Forgot password error:', error)
      showToast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (emailSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="max-w-md w-full space-y-8 p-8">
          <div className="text-center">
            <div className="text-6xl mb-6">📧</div>
            <h2 className="text-3xl font-bold text-white">Check your email</h2>
            <p className="mt-4 text-gray-400">
              We've sent a password reset link to <span className="text-blue-400">{email}</span>
            </p>
          </div>
          
          <div className="bg-gray-800 py-8 px-6 shadow-xl rounded-lg">
            <div className="text-center space-y-4">
              <p className="text-gray-300">
                Didn't receive the email? Check your spam folder or
              </p>
              <button
                onClick={() => {
                  setEmailSent(false)
                  setEmail('')
                }}
                className="text-blue-400 hover:text-blue-300 font-medium"
              >
                try again
              </button>
            </div>
            
            <div className="mt-6 text-center">
              <Link 
                href="/login" 
                className="text-sm text-gray-400 hover:text-gray-300"
              >
                ← Back to Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-md w-full space-y-8 p-8">
        <div>
          <div className="text-center">
            {/* <div className="text-4xl mb-4">🔑</div> */}
            <h2 className="text-3xl font-bold text-white">Forgot your password?</h2>
            <p className="mt-2 text-sm text-gray-400">
              No worries! Enter your email and we'll send you a reset link.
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
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-lg placeholder-gray-400 bg-gray-700 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your email address"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                {loading ? 'Sending...' : '📨 Send Reset Link'}
              </button>
            </div>

            <div className="text-center space-y-2">
              <Link 
                href="/login" 
                className="block text-sm text-gray-400 hover:text-gray-300"
              >
                ← Back to Login
              </Link>
              <Link 
                href="/register" 
                className="block text-sm text-blue-400 hover:text-blue-300"
              >
                Don't have an account? Sign up
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}