import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import {
  ChartNoAxesColumn, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Save, Search,
} from 'lucide-react'
import ExamCodePicker from '../components/ExamCodePicker'
import { gradeCardResults, type SemesterCode, type SubjectRecord } from '../data/gradeCard'
import { student } from '../data/student'
import styles from './GradeCard.module.css'

interface GradeCardProps {
  unavailable: () => void
  dismiss: () => void
  processing: boolean
  setProcessing: (active: boolean) => void
}

const pageSize = 10

function Results({ records, page, onPageChange, unavailable }: {
  records: readonly SubjectRecord[]
  page: number
  onPageChange: (page: number) => void
  unavailable: () => void
}) {
  const pageCount = Math.ceil(records.length / pageSize)
  const start = (page - 1) * pageSize
  const visible = records.slice(start, start + pageSize)

  return (
    <section className={styles.card} aria-label="Grade Card results">
      <button type="button" className={styles.action} onClick={unavailable}>
        <Save size={14} aria-hidden />
        Print Report
      </button>
      <div className={styles.tableWrap} style={{ '--page-size': pageSize } as CSSProperties}>
        <table className={styles.results} aria-label="Academic results">
          <thead>
            <tr>
              <th scope="col">Sl.No</th>
              <th scope="col">Subject Code</th>
              <th scope="col">Subject Description</th>
              <th scope="col">Grade Awarded</th>
              <th scope="col">Course Credit</th>
              <th scope="col">Grade Points</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((record, index) => (
              <tr key={record.code}>
                <td>{start + index + 1}</td>
                <td>{record.code}</td>
                <td>{record.description}</td>
                <td>{record.grade ?? '—'}</td>
                <td>{record.credit ?? '—'}</td>
                <td>{record.points ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <nav aria-label="Grade Card pagination" className={styles.pager}>
        <span className={styles.pageStatus} role="status">Page {page} of {pageCount}</span>
        <button disabled={page === 1} aria-label="First page" onClick={() => onPageChange(1)}>
          <ChevronsLeft aria-hidden />
        </button>
        <button disabled={page === 1} aria-label="Previous page" onClick={() => onPageChange(page - 1)}>
          <ChevronLeft aria-hidden />
        </button>
        {Array.from({ length: pageCount }, (_, i) => i + 1).map(number => (
          <button key={number} aria-label={`Page ${number}`}
            aria-current={page === number ? 'page' : undefined} onClick={() => onPageChange(number)}>
            {number}
          </button>
        ))}
        <button disabled={page === pageCount} aria-label="Next page" onClick={() => onPageChange(page + 1)}>
          <ChevronRight aria-hidden />
        </button>
        <button disabled={page === pageCount} aria-label="Last page" onClick={() => onPageChange(pageCount)}>
          <ChevronsRight aria-hidden />
        </button>
      </nav>
      <p className={styles.legend}>Minor Subject</p>
    </section>
  )
}

export default function GradeCard({ dismiss, unavailable, processing, setProcessing }: GradeCardProps) {
  const [semester, setSemester] = useState<SemesterCode | null>(null)
  const [resultPage, setResultPage] = useState<number | null>(null)
  const records = semester ? gradeCardResults[semester] : undefined
  const [pickerOpen, setPickerOpen] = useState(false)
  const [missingSemester, setMissingSemester] = useState(false)
  const search = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!processing || !semester) return
    const timer = window.setTimeout(() => {
      setResultPage(1)
      setProcessing(false)
    }, 650)
    return () => window.clearTimeout(timer)
  }, [processing, semester, setProcessing])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (processing) return
    if (!semester) {
      setMissingSemester(true)
      search.current?.focus()
      return
    }
    if (!records) {
      unavailable()
      return
    }
    dismiss()
    setProcessing(true)
  }

  function choose(code: SemesterCode) {
    if (code !== semester) setResultPage(null)
    setSemester(code)
    setMissingSemester(false)
    setPickerOpen(false)
    dismiss()
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>
        <ChartNoAxesColumn size={18} strokeWidth={3} aria-hidden />
        Student Grade Card
      </h1>
      <div className={styles.content}>
        <form className={styles.card} onSubmit={submit}>
          <label htmlFor="student-name">Student Name</label>
          <div className={styles.fields}>
            <input id="student-name" value={student.name} readOnly />
            <div className={styles.semester} data-selected={!!semester} data-open={pickerOpen}>
              <label htmlFor="semester-code">
                Semester Code<span aria-hidden>*</span>
              </label>
              <input id="semester-code" value={semester ?? ''} readOnly
                aria-required="true" aria-invalid={missingSemester} aria-haspopup="dialog"
                aria-describedby={missingSemester ? 'semester-error' : undefined}
                onClick={() => setPickerOpen(true)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setPickerOpen(true)
                  }
                }} />
              <button type="button" aria-label="Select Exam Code" aria-haspopup="dialog"
                aria-describedby={missingSemester ? 'semester-error' : undefined}
                ref={search} onClick={() => setPickerOpen(true)}>
                <Search size={22} aria-hidden />
              </button>
              {missingSemester && (
                <span className={styles.error} id="semester-error" role="alert">Select a semester.</span>
              )}
            </div>
          </div>
          <button type="submit" className={styles.action} disabled={processing}>
            <Save size={14} aria-hidden />
            Show Student Grade Card
          </button>
        </form>
        {records && resultPage !== null && (
          <Results records={records} page={resultPage} onPageChange={setResultPage}
            unavailable={unavailable} />
        )}
      </div>
      {pickerOpen && (
        <ExamCodePicker onSelect={choose} onCancel={() => setPickerOpen(false)}
          returnFocus={search} />
      )}
    </main>
  )
}
