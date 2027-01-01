import { useRef, useState } from 'react'
import { ChartColumn, Search, TableProperties } from 'lucide-react'
import ExamCodePicker from '../components/ExamCodePicker'
import type { SemesterCode } from '../data/gradeCard'
import { student } from '../data/student'
import styles from './GradeCard.module.css'

interface GradeCardProps {
  unavailable: () => void
  dismiss: () => void
  leaving: boolean
}

export default function GradeCard({ dismiss }: GradeCardProps) {
  const [semester, setSemester] = useState<SemesterCode | null>(null)
  const [pickerOpen, setPickerOpen] = useState(false)
  const search = useRef<HTMLButtonElement>(null)

  function choose(code: SemesterCode) {
    setSemester(code)
    setPickerOpen(false)
    dismiss()
  }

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
            <div className={styles.semester} data-raised={!!semester || pickerOpen}>
              <label htmlFor="semester-code">
                Semester Code<span aria-hidden>*</span>
              </label>
              <input id="semester-code" value={semester ?? ''} readOnly
                aria-required="true" aria-invalid={!semester} />
              <button type="button" aria-label="Select Exam Code" aria-haspopup="dialog"
                ref={search} onClick={() => setPickerOpen(true)}>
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
      {pickerOpen && (
        <ExamCodePicker onSelect={choose} onCancel={() => setPickerOpen(false)}
          returnFocus={search} />
      )}
    </main>
  )
}
