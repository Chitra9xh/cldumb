import { startTransition, useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { LoadingOverlay, NotificationCard, useFeedback } from './components/Feedback'
import { paths } from './data/navigation'
import { beginDemoSession, clearDemoSession, restoreDemoSession, trackInactivity } from './demoSession'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import GradeCard from './pages/GradeCard'
import Entry from './pages/Entry'
import styles from './App.module.css'

type DemoPage = typeof paths[keyof typeof paths]
type Destination = typeof paths.password | typeof paths.dashboard

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const { notice, notify, unavailable, dismiss } = useFeedback()
  const [session, setSession] = useState(restoreDemoSession)
  const [selected, setSelected] = useState(false)
  const [lastPage, setLastPage] = useState<DemoPage>(paths.home)
  const [pending, setPending] = useState<Destination | null>(null)

  const path = location.pathname
  const signedIn = typeof session === 'number'
  const protectedPath = path === paths.dashboard || path === paths.gradeCard
  const entryPath = path === paths.home || path === paths.password
  // During route recovery, only retain a Page valid for the current session.
  const lastProtected = lastPage === paths.gradeCard ? paths.gradeCard : paths.dashboard
  const lastEntry = selected && lastPage === paths.password ? paths.password : paths.home
  const page = signedIn
    ? (protectedPath ? path : lastProtected)
    : (path === paths.home || protectedPath ? paths.home : lastEntry)

  useEffect(() => {
    if (session === null) clearDemoSession()
    if (typeof session === 'number') {
      return trackInactivity(session, () => setSession('expired'))
    }
  }, [session])

  const returnHome = useCallback((expired = false) => {
    clearDemoSession()
    setSession(null)
    setSelected(false)
    setPending(null)
    setLastPage(paths.home)
    if (expired) {
      notify({ kind: 'warning', title: 'Session expired', message: 'Please sign in again.' })
    } else {
      dismiss()
    }
    navigate(paths.home, { replace: true })
  }, [dismiss, navigate, notify])

  useEffect(() => {
    if (session === 'expired') {
      returnHome(true)
      return
    }
    if (path !== page) {
      if (!entryPath && !protectedPath) unavailable()
      navigate(page, { replace: true })
    }
    setLastPage(page)
    if (page === paths.home) setSelected(false)
  }, [session, path, page, entryPath, protectedPath, navigate, returnHome, unavailable])

  // Back or Forward during processing cancels the pending transition.
  useEffect(() => setPending(null), [location.key])

  useEffect(() => {
    if (!pending || session !== null) return
    const timer = window.setTimeout(() => {
      startTransition(() => {
        if (pending === paths.dashboard) {
          setSession(beginDemoSession())
          notify({ kind: 'success', title: 'Demo access granted', message: 'Welcome to CampusLynx.' })
        }
        setSelected(pending === paths.password)
        setLastPage(pending)
        setPending(null)
        navigate(pending)
      })
    }, 650)
    return () => window.clearTimeout(timer)
  }, [navigate, notify, pending, session])

  function goTo(destination: Destination) {
    if (pending || (destination === paths.dashboard && !selected)) return
    dismiss()
    setPending(destination)
  }

  return (
    <>
      <span className={signedIn ? styles.label + ' ' + styles.signedIn : styles.label}>
        Local demo
      </span>
      <div inert={!!pending}>
        {signedIn ? (
          <Layout unavailable={unavailable} logout={() => returnHome()}>
            {page === paths.gradeCard
              ? <GradeCard unavailable={unavailable} dismiss={dismiss} leaving={!!pending} />
              : <Dashboard />}
          </Layout>
        ) : (
          <Entry
            password={page === paths.password}
            onLogin={() => goTo(paths.password)}
            onContinue={() => goTo(paths.dashboard)}
            onBack={() => returnHome()}
            unavailable={unavailable}
          />
        )}
      </div>
      {pending && <LoadingOverlay />}
      {notice && <NotificationCard notice={notice} />}
    </>
  )
}
