'use client'

import { createContext, useCallback, useContext, useRef, useState } from 'react'

export type NotificationType = 'success' | 'error'

interface NotificationItem {
  message: string
  type: NotificationType
}

interface NotificationContextValue {
  notification: NotificationItem | null
  showNotification: (message: string, type?: NotificationType) => void
}

const NotificationContext = createContext<NotificationContextValue | undefined>(
  undefined
)

export function NotificationProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [notification, setNotification] = useState<NotificationItem | null>(
    null
  )
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showNotification = useCallback(
    (message: string, type: NotificationType = 'success') => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
      setNotification({ message, type })
      timerRef.current = setTimeout(() => {
        setNotification(null)
        timerRef.current = null
      }, 5000)
    },
    []
  )

  return (
    <NotificationContext.Provider value={{ notification, showNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => {
  const ctx = useContext(NotificationContext)
  if (!ctx) {
    throw new Error('useNotification must be used inside NotificationProvider')
  }
  return ctx
}
