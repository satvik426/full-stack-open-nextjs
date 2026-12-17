import Link from 'next/link'
import { getBlogs } from '@/app/services/blogs'

export const dynamic = 'force-dynamic'

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) {
  const { filter = '' } = await searchParams
  const blogs = await getBlogs(filter)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Blogs</h1>
        <Link
          href="/blogs/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-medium"
        >
          Create new
        </Link>
      </div>

      <form action="/blogs" method="get" className="flex gap-2">
        <input
          type="text"
          name="filter"
          defaultValue={filter}
          placeholder="Search blogs by title"
          data-testid="filter-input"
          className="border border-slate-300 rounded px-3 py-2 flex-1 bg-white"
        />
        <button
          type="submit"
          data-testid="search-button"
          className="bg-slate-700 text-white px-4 py-2 rounded hover:bg-slate-800 font-medium"
        >
          search
        </button>
      </form>

      <ul data-testid="blogs-list" className="space-y-3">
        {blogs.map((blog) => (
          <li
            key={blog.id}
            className="bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-between shadow-sm"
          >
            <div>
              <Link
                href={`/blogs/${blog.id}`}
                className="text-lg font-medium text-blue-600 hover:underline"
              >
                {blog.title}
              </Link>
              <p className="text-sm text-slate-600">by {blog.author}</p>
            </div>
            <span className="text-sm font-medium text-slate-600">
              {blog.likes} likes
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
