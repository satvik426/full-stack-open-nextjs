'use client'

import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'

export default function NavBar() {
  const { data: session } = useSession()

  return (
    <nav className="bg-slate-800 text-white px-6 py-3 flex items-center gap-5 shadow">
      <Link href="/" className="hover:text-slate-300 font-medium">
        home
      </Link>
      <Link href="/blogs" className="hover:text-slate-300 font-medium">
        blogs
      </Link>
      <Link href="/users" className="hover:text-slate-300 font-medium">
        users
      </Link>
      <div className="ml-auto flex items-center gap-4">
        {session ? (
          <>
            <Link
              href="/blogs/new"
              className="hover:text-slate-300 font-medium"
            >
              create new
            </Link>
            <Link href="/me" className="hover:text-slate-300 font-medium">
              me
            </Link>
            <span className="text-sm text-slate-300">
              {session.user?.name} logged in
            </span>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="bg-slate-600 hover:bg-slate-500 px-3 py-1 rounded text-sm"
            >
              logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="hover:text-slate-300 font-medium">
              login
            </Link>
            <Link href="/register" className="hover:text-slate-300 font-medium">
              register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
