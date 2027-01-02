import { useId, useState } from 'react'
import { ChevronDown, Menu, UserRound } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router'
import mark from '../assets/sidebar-mark.png'
import { dashboardLabel, paths, sections, type Section, type Subsection } from '../data/navigation'
import styles from './Layout.module.css'

interface SidebarProps {
  hidden: boolean
  hide: () => void
  unavailable: () => void
}

function NavigationSection({ section, select, activePath }: {
  activePath: string
  section: Section
  select: (item: Subsection) => void
}) {
  // A restored Grade Card route should expose its active row on first render.
  const [expanded, setExpanded] = useState(() => section.items.some(item => item.path === activePath))
  const id = useId()

  return (
    <div className={styles.section}>
      <button className={styles.sectionButton} aria-expanded={expanded}
        aria-controls={id} onClick={() => setExpanded(!expanded)}>
        <UserRound size={24} strokeWidth={0} fill="currentColor" aria-hidden />
        <span>{section.label}</span>
        <ChevronDown size={16} strokeWidth={2.5} aria-hidden />
      </button>
      <div id={id} className={styles.items} inert={!expanded}>
        <div>
          {section.items.map(item => (
            <button key={item.label} onClick={() => select(item)}
              aria-current={item.available && item.path === activePath ? 'page' : undefined}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Sidebar({ hidden, hide, unavailable }: SidebarProps) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function select(item: Subsection) {
    if (!item.available || !item.path) return unavailable()
    if (item.path !== pathname) navigate(item.path)
  }

  return (
    <nav id="sidebar" className={styles.sidebar} aria-label="Student navigation" inert={hidden}>
      <div className={styles.sidebarInner}>
        <div className={styles.brand}>
          <img src={mark} width="38" height="38" alt="" />
          CampusLynx
          <button onClick={hide} aria-label="Hide sidebar" aria-controls="sidebar" aria-expanded>
            <Menu size={20} aria-hidden />
          </button>
        </div>
        <div className={styles.student}>STUDENT</div>
        <button className={styles.dashboard}
          aria-current={pathname === paths.dashboard ? 'page' : undefined}
          onClick={() => { if (pathname !== paths.dashboard) navigate(paths.dashboard) }}>
          <span aria-hidden className={styles.gridIcon} />
          {dashboardLabel}
        </button>
        {sections.map(section => (
          <NavigationSection activePath={pathname} section={section} select={select} key={section.label} />
        ))}
      </div>
    </nav>
  )
}
