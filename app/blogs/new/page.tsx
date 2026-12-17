import { createBlogAction } from '@/app/actions/blogs'

export default function NewBlogPage() {
  return (
    <div className="max-w-md space-y-4">
      <h1 className="text-2xl font-bold">Create new blog</h1>
      <form action={createBlogAction} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
        </div>
        <div>
          <label htmlFor="author" className="block text-sm font-medium mb-1">
            Author
          </label>
          <input
            id="author"
            name="author"
            type="text"
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
        </div>
        <div>
          <label htmlFor="url" className="block text-sm font-medium mb-1">
            URL
          </label>
          <input
            id="url"
            name="url"
            type="text"
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
        </div>
        <button
          type="submit"
          data-testid="create-blog-button"
          className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold"
        >
          Create
        </button>
      </form>
    </div>
  )
}
