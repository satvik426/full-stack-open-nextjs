import { notFound } from 'next/navigation'
import { likeBlogAction } from '@/app/actions/blogs'
import { getBlogById } from '@/app/services/blogs'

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

  return (
    <div
      data-testid="blog-detail"
      className="bg-white border border-slate-200 rounded p-6 space-y-4"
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
          className="text-blue-600 hover:underline"
        >
          {blog.url}
        </a>
      </p>
      <div className="flex items-center gap-3">
        <span>{blog.likes} likes</span>
        <form action={likeBlogAction}>
          <input type="hidden" name="id" value={blog.id} />
          <button
            type="submit"
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            like
          </button>
        </form>
      </div>
    </div>
  )
}
