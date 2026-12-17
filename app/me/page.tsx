import Link from 'next/link'
import { redirect } from 'next/navigation'
import { markAsReadAction } from '@/app/actions/blogs'
import { generateApiTokenAction } from '@/app/actions/users'
import { getCurrentUser } from '@/app/services/session'
import { getUserWithReadingList } from '@/app/services/users'

export const dynamic = 'force-dynamic'

export default async function MePage() {
  const currentUser = await getCurrentUser()
  if (!currentUser) {
    redirect('/login')
  }

  const userDetails = await getUserWithReadingList(currentUser.id)
  const items = userDetails?.readingList || []
  const unreadItems = items.filter((item) => !item.read)
  const readItems = items.filter((item) => item.read)

  return (
    <div className="space-y-6">
      <section
        data-testid="user-profile"
        className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-2"
      >
        <h1 className="text-2xl font-bold">Profile</h1>
        <p data-testid="user-name" className="text-slate-800">
          Name: {currentUser.name}
        </p>
        <p data-testid="user-username" className="text-slate-600">
          Username: {currentUser.username}
        </p>
      </section>

      <section
        data-testid="api-token-section"
        className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-4"
      >
        <h2 className="text-xl font-semibold">API Token</h2>
        {currentUser.token ? (
          <div data-testid="token-display" className="bg-slate-100 p-3 rounded">
            <code data-testid="api-token" className="text-sm break-all">
              {currentUser.token}
            </code>
          </div>
        ) : (
          <p data-testid="no-token-message" className="text-slate-600">
            No API token generated yet.
          </p>
        )}
        <form action={generateApiTokenAction}>
          <button
            type="submit"
            data-testid="generate-token-button"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-medium"
          >
            Generate new token
          </button>
        </form>
      </section>

      <section
        data-testid="reading-list-section"
        className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-6"
      >
        <h2 className="text-xl font-semibold">Reading list</h2>
        {items.length === 0 ? (
          <p data-testid="empty-reading-list" className="text-slate-600">
            Your reading list is empty.
          </p>
        ) : (
          <>
            <div data-testid="unread-section" className="space-y-3">
              <h3 className="text-lg font-medium">Unread</h3>
              {unreadItems.length === 0 ? (
                <p data-testid="no-unread-blogs" className="text-slate-600">
                  No unread blogs.
                </p>
              ) : (
                <ul className="space-y-2">
                  {unreadItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between border border-slate-200 rounded p-3"
                    >
                      <div>
                        <Link
                          href={`/blogs/${item.blog.id}`}
                          className="text-blue-600 hover:underline font-medium"
                        >
                          {item.blog.title}
                        </Link>
                        <p className="text-sm text-slate-600">
                          by {item.blog.author}
                        </p>
                      </div>
                      <form action={markAsReadAction}>
                        <input type="hidden" name="itemId" value={item.id} />
                        <button
                          type="submit"
                          data-testid={`mark-read-${item.id}`}
                          className="bg-slate-700 text-white px-3 py-1 rounded hover:bg-slate-800 text-sm"
                        >
                          mark as read
                        </button>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div data-testid="read-section" className="space-y-3">
              <h3 className="text-lg font-medium">Read</h3>
              {readItems.length === 0 ? (
                <p className="text-slate-600">No read blogs yet.</p>
              ) : (
                <ul className="space-y-2">
                  {readItems.map((item) => (
                    <li
                      key={item.id}
                      className="border border-slate-200 rounded p-3 bg-slate-50"
                    >
                      <Link
                        href={`/blogs/${item.blog.id}`}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        {item.blog.title}
                      </Link>
                      <p className="text-sm text-slate-600">
                        by {item.blog.author}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
