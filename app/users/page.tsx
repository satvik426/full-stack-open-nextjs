import Link from 'next/link'
import { getUsers } from '@/app/services/users'

export const dynamic = 'force-dynamic'

export default async function UsersPage() {
  const usersList = await getUsers()

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4">
      <h1 className="text-2xl font-bold">Users</h1>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="py-2">Name</th>
            <th className="py-2">Username</th>
            <th className="py-2">Blogs</th>
          </tr>
        </thead>
        <tbody>
          {usersList.map((user) => (
            <tr key={user.id} className="border-b border-slate-100">
              <td className="py-2">
                <Link
                  href={`/users/${user.username}`}
                  className="text-blue-600 hover:underline font-medium"
                >
                  {user.name}
                </Link>
              </td>
              <td className="py-2 text-slate-600">{user.username}</td>
              <td className="py-2 text-slate-600">{user.blogs.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
