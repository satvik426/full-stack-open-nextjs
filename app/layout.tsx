import './globals.css'
import NavBar from './components/NavBar'
import Notification from './components/Notification'
import { NotificationProvider } from './components/NotificationContext'
import AuthSessionProvider from './components/SessionProvider'

export const metadata = {
  title: 'Blog App',
  description: 'Full Stack Open Next.js blog application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <AuthSessionProvider>
          <NotificationProvider>
            <NavBar />
            <Notification />
            <main className="max-w-4xl mx-auto p-6">{children}</main>
          </NotificationProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
