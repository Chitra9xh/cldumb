import { Square, UserRound } from 'lucide-react'
import { student } from '../data/student'
import styles from './Dashboard.module.css'

const counters = [
  ['required', 'Total Credits Required for Degree'],
  ['earned', 'Credits Earned Till Last Semester'],
  ['registered', 'Current Sem Registered Credits'],
  ['balance', 'Balance Credits'],
] as const

function StudentDetails() {
  return (
    <dl className={styles.details}>
      {[
        ['Enrollment', student.enrollment],
        ['Name', student.name],
        ['Current Semester', student.semester],
      ].map(([label, value]) => (
        <div key={label}>
          <dt>
            {label === 'Current Semester'
              ? <Square size={17} aria-hidden />
              : <UserRound size={22} strokeWidth={0} fill="currentColor" aria-hidden />}
            {label}
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function CreditProgress() {
  return (
    <section className={styles.card} aria-labelledby="credit-title">
      <h2 id="credit-title">Academic Credit Progress</h2>
      <StudentDetails />
      <div className={styles.content}>
        <div className={styles.counters}>
          {counters.map(([key, label]) => (
            <div key={key} className={styles.counter + ' ' + styles[key]}>
              <span>{label}</span>
              <strong>{student.credits[key]}</strong>
            </div>
          ))}
        </div>
        <div className={styles.chart}>
          <div className={styles.legend}>
            <span className={styles.balance}>Balance</span>
            <span className={styles.earned}>Earned</span>
            <span className={styles.registered}>Registered</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Dashboard() {
  return (
    <main className={styles.dashboard}>
      <header className={styles.banner}>
        <h1>WELCOME TO JAYPEE UNIVERSITY OF ENGINEERING AND TECHNOLOGY</h1>
      </header>
      <div className={styles.grid}>
        <CreditProgress />
      </div>
    </main>
  )
}
