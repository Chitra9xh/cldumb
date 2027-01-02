import { useCallback, useEffect, useState } from 'react'
import { CircleCheck, ShieldX, TriangleAlert } from 'lucide-react'
import styles from './Feedback.module.css'

const icons = { error: ShieldX, warning: TriangleAlert, success: CircleCheck }

interface Notice {
  kind: keyof typeof icons
  title: string
  message: string
}

export function useFeedback() {
  const [notice, setNotice] = useState<Notice | null>(null)
  const dismiss = useCallback(() => setNotice(null), [])
  const unavailable = useCallback(() => {
    setNotice({ kind: 'error', title: 'Error', message: 'Not registered' })
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(dismiss, 3000)
    return () => window.clearTimeout(timer)
  }, [notice, dismiss])

  return { notice, notify: setNotice, unavailable, dismiss }
}

export function NotificationCard({ notice }: { notice: Notice }) {
  const Icon = icons[notice.kind]
  return (
    <div className={styles.notice + ' ' + styles[notice.kind]}
      role={notice.kind === 'error' ? 'alert' : 'status'} aria-atomic="true">
      <Icon aria-hidden size={24} />
      <strong>{notice.title}</strong>
      <div>{notice.message}</div>
    </div>
  )
}

export function LoadingOverlay({ active }: { active: boolean }) {
  return (
    <div className={styles.loading} hidden={!active} aria-hidden={!active}
      role="status" aria-atomic="true">
      <div className={styles.spinner} aria-hidden>
        {Array.from({ length: 8 }, (_, index) => (
          <span key={index} style={{
            transform: `rotate(${index * 45}deg)`,
            animationDelay: `${(index - 7) * 125}ms`,
          }} />
        ))}
      </div>
      <span className={styles.caption}>Processing... Please Wait...</span>
    </div>
  )
}
