import { desc, eq, ilike } from 'drizzle-orm'
import { db } from '@/db'
import { blogs, readingList } from '@/db/schema'

export const getBlogs = async (filter?: string) => {
  if (filter && filter.trim().length > 0) {
    return db.query.blogs.findMany({
      where: ilike(blogs.title, `%${filter.trim()}%`),
      orderBy: [desc(blogs.likes), desc(blogs.id)],
      with: { user: true },
    })
  }

  return db.query.blogs.findMany({
    orderBy: [desc(blogs.likes), desc(blogs.id)],
    with: { user: true },
  })
}

export const getBlogById = async (id: number) => {
  if (Number.isNaN(id)) {
    return undefined
  }
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
    with: { user: true },
  })
}

export const addBlog = async (data: {
  title: string
  author: string
  url: string
  userId: number
}) => {
  const [created] = await db
    .insert(blogs)
    .values({
      title: data.title,
      author: data.author,
      url: data.url,
      userId: data.userId,
    })
    .returning()

  await db.insert(readingList).values({
    userId: data.userId,
    blogId: created.id,
    read: false,
  })

  return created
}

export const incrementLikes = async (id: number) => {
  const existing = await db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  })
  if (!existing) {
    return null
  }

  const [updated] = await db
    .update(blogs)
    .set({ likes: existing.likes + 1 })
    .where(eq(blogs.id, id))
    .returning()

  return updated
}
