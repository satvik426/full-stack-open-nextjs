'use client'

import { signIn } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useNotification } from '../components/NotificationContext'

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const { showNotification } = useNotification()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    const formData = new FormData(e.currentTarget)

    const result = await signIn('credentials', {
      username: formData.get('username'),
      password: formData.get('password'),
      redirect: false,
    })

    if (result?.error) {
      setError('Invalid username or password')
    } else {
      showNotification('Logged in successfully')
      router.push('/')
      router.refresh()
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4">
      <h2 className="text-2xl font-bold">Login</h2>
      {error && (
        <p data-testid="error-message" className="text-red-600 text-sm">
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-1">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
        </div>
        <button
          type="submit"
          data-testid="login-button"
          className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold"
        >
          Login
        </button>
      </form>
      <p className="text-sm text-slate-600">
        Need an account?{' '}
        <Link href="/register" className="text-blue-600 hover:underline">
          Register
        </Link>
      </p>
    </div>
  )
}
