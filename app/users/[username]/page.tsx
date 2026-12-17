import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getUserByUsername } from '@/app/services/users'

export const dynamic = 'force-dynamic'

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ username: string }>
}) {
  const { username } = await params
  const user = await getUserByUsername(username)

  if (!user) {
    notFound()
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4">
      <h1 className="text-2xl font-bold">{user.name}</h1>
      <p className="text-sm text-slate-600">@{user.username}</p>
      <h2 className="text-lg font-semibold pt-2">Added blogs</h2>
      {user.blogs.length === 0 ? (
        <p className="text-slate-600">No blogs added yet.</p>
      ) : (
        <ul className="list-disc pl-6 space-y-1">
          {user.blogs.map((blog) => (
            <li key={blog.id}>
              <Link
                href={`/blogs/${blog.id}`}
                className="text-blue-600 hover:underline"
              >
                {blog.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
