'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { registerUser, type RegisterState } from '@/app/actions/users'

const initialState: RegisterState = {
  errors: {},
  values: { username: '', name: '' },
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4">
      <h2 className="text-2xl font-bold">Register</h2>
      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-1">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            defaultValue={state.values.username}
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
          {state.errors.username && (
            <p data-testid="username-error" className="text-red-600 text-sm mt-1">
              {state.errors.username}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={state.values.name}
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
          {state.errors.name && (
            <p data-testid="name-error" className="text-red-600 text-sm mt-1">
              {state.errors.name}
            </p>
          )}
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
          {state.errors.password && (
            <p data-testid="password-error" className="text-red-600 text-sm mt-1">
              {state.errors.password}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="passwordConfirm"
            className="block text-sm font-medium mb-1"
          >
            Confirm Password
          </label>
          <input
            id="passwordConfirm"
            name="passwordConfirm"
            type="password"
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
          {state.errors.passwordConfirm && (
            <p
              data-testid="passwordConfirm-error"
              className="text-red-600 text-sm mt-1"
            >
              {state.errors.passwordConfirm}
            </p>
          )}
        </div>
        <button
          type="submit"
          data-testid="register-button"
          className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold"
        >
          Register
        </button>
      </form>
      <p className="text-sm text-slate-600">
        Already have an account?{' '}
        <Link href="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </div>
  )
}
