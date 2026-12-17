'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { addBlog, incrementLikes } from '@/app/services/blogs'

export const createBlogAction = async (formData: FormData) => {
  const title = (formData.get('title') as string)?.trim() || ''
  const author = (formData.get('author') as string)?.trim() || ''
  const url = (formData.get('url') as string)?.trim() || ''

  await addBlog({ title, author, url })
  revalidatePath('/blogs')
  redirect('/blogs')
}

export const likeBlogAction = async (formData: FormData) => {
  const id = Number(formData.get('id'))
  await incrementLikes(id)
  revalidatePath(`/blogs/${id}`)
  revalidatePath('/blogs')
}
