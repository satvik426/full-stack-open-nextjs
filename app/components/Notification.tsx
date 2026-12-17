'use client'

import { useNotification } from './NotificationContext'

export default function Notification() {
  const { notification } = useNotification()

  if (!notification) {
    return null
  }

  const classes =
    notification.type === 'error'
      ? 'bg-red-50 border-red-400 text-red-800'
      : 'bg-emerald-50 border-emerald-400 text-emerald-800'

  return (
    <div
      data-testid="notification"
      className={`max-w-4xl mx-auto mt-4 px-4 py-3 border rounded ${classes}`}
    >
      {notification.message}
    </div>
  )
}
