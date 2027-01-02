import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDown, CircleQuestionMark, KeyRound, LogOut, Menu } from 'lucide-react'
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
        trigger.current?.focus({ preventScroll: true })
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
    trigger.current?.focus({ preventScroll: true })
    setOpen(false)
    action()
  }

  return (
    <div ref={profile} className={styles.profile}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}>
      <button className={styles.trigger} ref={trigger} onClick={() => setOpen(!open)}
        aria-label={student.name} aria-expanded={open} aria-controls="profile-actions">
        <img src={avatar} alt="" width="40" height="40" />
        <span className={styles.username}>{student.name}</span>
        <ChevronDown size={16} aria-hidden />
      </button>
      <div className={styles.dropdown} id="profile-actions" hidden={!open} inert={!open}>
        <button onClick={() => choose(unavailable)}>
          <CircleQuestionMark aria-hidden size={20} />Secret Question
        </button>
        <button onClick={() => choose(unavailable)}>
          <KeyRound aria-hidden size={20} />Change Password
        </button>
        <button onClick={() => choose(logout)}>
          <LogOut aria-hidden size={20} />Logout
        </button>
      </div>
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
          <div className={styles.welcome}>
            <span>Welcome <span className={styles.username}>{student.name}</span></span>
          </div>
          <Profile {...actions} />
        </header>
        {children}
      </div>
    </div>
  )
}
