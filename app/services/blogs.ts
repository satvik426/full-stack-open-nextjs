export interface Blog {
  id: number
  title: string
  author: string
  url: string
  likes: number
}

const blogs: Blog[] = [
  {
    id: 1,
    title: 'React patterns',
    author: 'Michael Chan',
    url: 'https://reactpatterns.com/',
    likes: 7,
  },
  {
    id: 2,
    title: 'Go To Statement Considered Harmful',
    author: 'Edsger W. Dijkstra',
    url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
    likes: 5,
  },
  {
    id: 3,
    title: 'Canonical string reduction',
    author: 'Edsger W. Dijkstra',
    url: 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
    likes: 12,
  },
]

export const getBlogs = async (filter?: string): Promise<Blog[]> => {
  const sorted = [...blogs].sort((a, b) => b.likes - a.likes)
  if (!filter) {
    return sorted
  }
  const term = filter.toLowerCase()
  return sorted.filter((blog) => blog.title.toLowerCase().includes(term))
}

export const getBlogById = async (id: number): Promise<Blog | undefined> => {
  return blogs.find((blog) => blog.id === id)
}

export const addBlog = async (data: {
  title: string
  author: string
  url: string
}): Promise<Blog> => {
  const nextId =
    blogs.length > 0 ? Math.max(...blogs.map((b) => b.id)) + 1 : 1
  const created: Blog = {
    id: nextId,
    title: data.title,
    author: data.author,
    url: data.url,
    likes: 0,
  }
  blogs.push(created)
  return created
}

export const incrementLikes = async (id: number): Promise<Blog | null> => {
  const blog = blogs.find((b) => b.id === id)
  if (!blog) {
    return null
  }
  blog.likes += 1
  return blog
}
