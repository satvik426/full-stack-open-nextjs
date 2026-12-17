'use server'

import { and, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { db } from '@/db'
import { readingList } from '@/db/schema'
import { addBlog, incrementLikes } from '@/app/services/blogs'
import { getCurrentUser } from '@/app/services/session'

export interface CreateBlogState {
  success: boolean
  createdTitle?: string
  errors: {
    title?: string
    author?: string
    url?: string
    general?: string
  }
  values: {
    title: string
    author: string
    url: string
  }
}

export const createBlogAction = async (
  _prevState: CreateBlogState,
  formData: FormData
): Promise<CreateBlogState> => {
  const title = ((formData.get('title') as string) || '').trim()
  const author = ((formData.get('author') as string) || '').trim()
  const url = ((formData.get('url') as string) || '').trim()

  const user = await getCurrentUser()
  if (!user) {
    return {
      success: false,
      errors: { general: 'You must be logged in to create a blog' },
      values: { title, author, url },
    }
  }

  const errors: CreateBlogState['errors'] = {}
  if (title.length < 5) {
    errors.title = 'Title must be at least 5 characters'
  }
  if (author.length < 5) {
    errors.author = 'Author must be at least 5 characters'
  }
  if (url.length < 5) {
    errors.url = 'URL must be at least 5 characters'
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
      values: { title, author, url },
    }
  }

  const created = await addBlog({
    title,
    author,
    url,
    userId: user.id,
  })

  revalidatePath('/blogs')
  revalidatePath('/me')
  revalidatePath('/users')

  return {
    success: true,
    createdTitle: created.title,
    errors: {},
    values: { title: '', author: '', url: '' },
  }
}

export const likeBlogAction = async (formData: FormData) => {
  const id = Number(formData.get('id'))
  await incrementLikes(id)
  revalidatePath(`/blogs/${id}`)
  revalidatePath('/blogs')
}

export const addToReadingListAction = async (formData: FormData) => {
  const blogId = Number(formData.get('blogId'))
  const user = await getCurrentUser()
  if (!user || Number.isNaN(blogId)) {
    return
  }

  const existing = await db.query.readingList.findFirst({
    where: and(
      eq(readingList.userId, user.id),
      eq(readingList.blogId, blogId)
    ),
  })

  if (!existing) {
    await db.insert(readingList).values({
      userId: user.id,
      blogId,
      read: false,
    })
  }

  revalidatePath('/me')
  revalidatePath(`/blogs/${blogId}`)
}

export const markAsReadAction = async (formData: FormData) => {
  const itemId = Number(formData.get('itemId'))
  const user = await getCurrentUser()
  if (!user || Number.isNaN(itemId)) {
    return
  }

  await db
    .update(readingList)
    .set({ read: true })
    .where(and(eq(readingList.id, itemId), eq(readingList.userId, user.id)))

  revalidatePath('/me')
}
