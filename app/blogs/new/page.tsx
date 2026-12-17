'use client'

import { useActionState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createBlogAction, type CreateBlogState } from '@/app/actions/blogs'
import { useNotification } from '@/app/components/NotificationContext'

const initialState: CreateBlogState = {
  success: false,
  errors: {},
  values: { title: '', author: '', url: '' },
}

export default function NewBlogPage() {
  const [state, formAction] = useActionState(createBlogAction, initialState)
  const router = useRouter()
  const { showNotification } = useNotification()

  useEffect(() => {
    if (state.success && state.createdTitle) {
      showNotification(`Added blog '${state.createdTitle}'`)
      router.push('/blogs')
      router.refresh()
    }
  }, [state, router, showNotification])

  return (
    <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4">
      <h1 className="text-2xl font-bold">Create new blog</h1>
      {state.errors.general && (
        <p className="text-red-600 text-sm">{state.errors.general}</p>
      )}
      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            defaultValue={state.values.title}
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
          {state.errors.title && (
            <p className="text-red-600 text-sm mt-1">{state.errors.title}</p>
          )}
        </div>
        <div>
          <label htmlFor="author" className="block text-sm font-medium mb-1">
            Author
          </label>
          <input
            id="author"
            name="author"
            type="text"
            defaultValue={state.values.author}
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
          {state.errors.author && (
            <p className="text-red-600 text-sm mt-1">{state.errors.author}</p>
          )}
        </div>
        <div>
          <label htmlFor="url" className="block text-sm font-medium mb-1">
            URL
          </label>
          <input
            id="url"
            name="url"
            type="text"
            defaultValue={state.values.url}
            required
            className="w-full border border-slate-300 rounded px-3 py-2 bg-white"
          />
          {state.errors.url && (
            <p className="text-red-600 text-sm mt-1">{state.errors.url}</p>
          )}
        </div>
        <button
          type="submit"
          data-testid="create-blog-button"
          className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-semibold"
        >
          Create
        </button>
      </form>
    </div>
  )
}
