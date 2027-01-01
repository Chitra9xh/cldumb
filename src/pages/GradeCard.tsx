import { ChartColumn, Search, TableProperties } from 'lucide-react'
import { student } from '../data/student'
import styles from './GradeCard.module.css'

interface GradeCardProps {
  unavailable: () => void
  dismiss: () => void
  leaving: boolean
}

export default function GradeCard({ unavailable }: GradeCardProps) {
  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>
        <ChartColumn size={20} aria-hidden />
        Student Grade Card
      </h1>
      <div className={styles.content}>
        <form className={styles.card} onSubmit={event => event.preventDefault()}>
          <label htmlFor="student-name">Student Name</label>
          <div className={styles.fields}>
            <input id="student-name" value={student.name} readOnly />
            <div className={styles.semester}>
              <label htmlFor="semester-code">
                Semester Code<span aria-hidden>*</span>
              </label>
              <input id="semester-code" value="" readOnly aria-required="true" />
              <button type="button" aria-label="Select Exam Code" onClick={unavailable}>
                <Search size={17} aria-hidden />
              </button>
            </div>
          </div>
          <button type="submit" className={styles.action}>
            <TableProperties size={13} aria-hidden />
            Show Student Grade Card
          </button>
        </form>
      </div>
    </main>
  )
}
