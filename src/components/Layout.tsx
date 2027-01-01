import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, Menu } from 'lucide-react'
import avatar from '../assets/avatar.jpg'
import { student } from '../data/student'
import Sidebar from './Sidebar'
import styles from './Layout.module.css'

interface Actions {
  unavailable: () => void
  logout: () => void
}

function Profile({ unavailable, logout }: Actions) {
  const [open, setOpen] = useState(false)
  const profile = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function onPointer(event: PointerEvent) {
      if (!profile.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function choose(action: () => void) {
    setOpen(false)
    action()
  }

  return (
    <div ref={profile} className={styles.profile}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}>
      <button className={styles.trigger} ref={trigger} onClick={() => setOpen(!open)}
        aria-expanded={open} aria-controls={open ? 'profile-actions' : undefined}>
        <img src={avatar} alt="" width="40" height="40" />
        {student.name}
        <ChevronDown size={16} aria-hidden />
      </button>
      {open && (
        <div className={styles.dropdown} id="profile-actions">
          <button onClick={() => choose(unavailable)}>Secret Question</button>
          <button onClick={() => choose(unavailable)}>Change Password</button>
          <button onClick={() => choose(logout)}>Logout</button>
        </div>
      )}
    </div>
  )
}

export default function Layout({ children, ...actions }: Actions & { children: ReactNode }) {
  const [hidden, setHidden] = useState(false)

  return (
    <div className={styles.layout + (hidden ? ' ' + styles.collapsed : '')}>
      <Sidebar hidden={hidden} hide={() => setHidden(true)} unavailable={actions.unavailable} />
      <div className={styles.workspace}>
        <header className={styles.toolbar}>
          {hidden && (
            <button onClick={() => setHidden(false)} aria-expanded={false}
              aria-label="Show sidebar" aria-controls="sidebar">
              <Menu size={20} aria-hidden />
            </button>
          )}
          <div className={styles.welcome}><span>Welcome {student.name}</span></div>
          <Profile {...actions} />
        </header>
        {children}
      </div>
    </div>
  )
}
