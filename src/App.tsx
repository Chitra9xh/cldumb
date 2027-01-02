import { startTransition, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { LoadingOverlay, NotificationCard, useFeedback } from './components/Feedback'
import { paths } from './data/navigation'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import GradeCard from './pages/GradeCard'
import Entry from './pages/Entry'
import styles from './App.module.css'

type DemoPage = typeof paths[keyof typeof paths]

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const { notice, notify, unavailable, dismiss } = useFeedback()
  const [selected, setSelected] = useState(false)
  const [signedIn, setSignedIn] = useState(false)
  const [lastPage, setLastPage] = useState<DemoPage>(paths.home)
  const [pending, setPending] = useState<DemoPage | null>(null)

  const path = location.pathname
  const allowed = path === paths.home ||
    (path === paths.password && selected) ||
    (signedIn && (path === paths.dashboard || path === paths.gradeCard))
  // Render the existing Page throughout recovery to keep focus and scroll position.
  const page = allowed ? path : lastPage
  const inPortal = page === paths.dashboard || page === paths.gradeCard

  useEffect(() => {
    if (allowed) {
      setLastPage(page)
    } else {
      unavailable()
      navigate(page, { replace: true })
    }
  }, [allowed, navigate, page, unavailable])

  // Back or Forward during processing cancels the pending transition.
  useEffect(() => setPending(null), [location.key])

  useEffect(() => {
    if (!pending) return
    const timer = window.setTimeout(() => {
      startTransition(() => {
        setSelected(pending !== paths.home)
        setSignedIn(pending === paths.dashboard)
        setLastPage(pending)
        setPending(null)
        navigate(pending, { replace: pending === paths.home })
        if (pending === paths.dashboard) {
          notify({ kind: 'success', title: 'Demo access granted', message: 'Welcome to CampusLynx.' })
        }
      })
    }, 650)
    return () => window.clearTimeout(timer)
  }, [navigate, notify, pending])

  function goTo(destination: DemoPage) {
    dismiss()
    setPending(destination)
  }

  return (
    <>
      <span className={inPortal ? styles.label + ' ' + styles.signedIn : styles.label}>
        Local demo
      </span>
      <div inert={!!pending}>
        {!inPortal && (
          <Entry
            password={page === paths.password}
            onLogin={() => goTo(paths.password)}
            onContinue={() => { if (selected) goTo(paths.dashboard) }}
            onBack={() => { dismiss(); setSelected(false); setLastPage(paths.home); navigate(paths.home) }}
            unavailable={unavailable}
          />
        )}
        {signedIn && (
          <div hidden={!inPortal}>
            <Layout unavailable={unavailable} logout={() => goTo(paths.home)}>
              {page === paths.gradeCard
                ? <GradeCard unavailable={unavailable} dismiss={dismiss} leaving={!!pending} />
                : <Dashboard />}
            </Layout>
          </div>
        )}
      </div>
      {pending && <LoadingOverlay />}
      {notice && <NotificationCard notice={notice} />}
    </>
  )
}
