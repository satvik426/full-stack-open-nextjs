import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  addToReadingListAction,
  likeBlogAction,
} from '@/app/actions/blogs'
import { getBlogById } from '@/app/services/blogs'
import { getCurrentUser } from '@/app/services/session'

export const dynamic = 'force-dynamic'

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  const currentUser = await getCurrentUser()
  const showAddReadingList =
    Boolean(currentUser) && currentUser!.id !== blog.userId

  return (
    <div
      data-testid="blog-detail"
      className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4"
    >
      <h1 data-testid="blog-title" className="text-2xl font-bold">
        {blog.title}
      </h1>
      <p data-testid="blog-author" className="text-slate-700">
        Author: {blog.author}
      </p>
      <p>
        <a
          href={blog.url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 hover:underline break-all"
        >
          {blog.url}
        </a>
      </p>
      {blog.user && (
        <p className="text-sm text-slate-600">
          Added by{' '}
          <Link
            href={`/users/${blog.user.username}`}
            className="text-blue-600 hover:underline"
          >
            {blog.user.name}
          </Link>
        </p>
      )}
      <div className="flex items-center gap-3 pt-2">
        <span className="font-medium">{blog.likes} likes</span>
        <form action={likeBlogAction}>
          <input type="hidden" name="id" value={blog.id} />
          <button
            type="submit"
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            like
          </button>
        </form>
        {showAddReadingList && (
          <form action={addToReadingListAction}>
            <input type="hidden" name="blogId" value={blog.id} />
            <button
              type="submit"
              data-testid="add-to-reading-list-button"
              className="bg-emerald-600 text-white px-3 py-1 rounded hover:bg-emerald-700"
            >
              add to reading list
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
