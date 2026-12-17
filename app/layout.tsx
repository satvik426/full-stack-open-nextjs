import './globals.css'
import NavBar from './components/NavBar'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <NavBar />
        <main className="max-w-4xl mx-auto p-6">{children}</main>
      </body>
    </html>
  )
}
