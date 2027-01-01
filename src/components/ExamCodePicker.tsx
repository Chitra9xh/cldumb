import { useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { Search } from 'lucide-react'
import { semesters, type SemesterCode } from '../data/gradeCard'
import styles from './ExamCodePicker.module.css'

interface PickerProps {
  onSelect: (code: SemesterCode) => void
  onCancel: () => void
  returnFocus: RefObject<HTMLButtonElement | null>
}

export default function ExamCodePicker({ onSelect, onCancel, returnFocus }: PickerProps) {
  const modal = useRef<HTMLDialogElement>(null)
  const filter = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const options = semesters.filter(({ code, description }) =>
    code.toLowerCase().includes(term) || description.toLowerCase().includes(term),
  )

  useLayoutEffect(() => {
    const dialog = modal.current!
    const page = dialog.parentElement!
    const trigger = returnFocus.current

    // Follow the workspace edge even during a sidebar width transition.
    function align() {
      dialog.style.setProperty('--sidebar', page.getBoundingClientRect().left + 'px')
    }
    align()
    const observer = new ResizeObserver(align)
    observer.observe(page)
    dialog.showModal()
    filter.current?.focus()
    return () => {
      observer.disconnect()
      dialog.close()
      trigger?.focus({ preventScroll: true })
    }
  }, [returnFocus])

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    const rows = Array.from(event.currentTarget.querySelectorAll<HTMLTableRowElement>('tbody tr'))
    const index = rows.findIndex(row => row === event.target)
    const last = rows.length - 1

    if (event.key === 'Tab') {
      if (!rows.length || (event.shiftKey && index < 0) || (!event.shiftKey && index === last)) {
        event.preventDefault()
        if (event.shiftKey && rows.length) rows[last].focus()
        else filter.current?.focus()
      }
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next = event.key === 'ArrowDown' ? Math.min(index + 1, last) : index - 1
      if (next < 0) filter.current?.focus()
      else rows[next].focus()
    } else if (event.key === 'Enter' || (event.key === ' ' && index >= 0)) {
      event.preventDefault()
      const option = options[Math.max(index, 0)]
      if (option) onSelect(option.code)
    }
  }

  return (
    <dialog className={styles.dialog} ref={modal} aria-labelledby="exam-code-title"
      onKeyDown={handleKey} onCancel={event => {
        event.preventDefault()
        onCancel()
      }}>
      <h2 id="exam-code-title">Select Exam Code</h2>
      <div className={styles.content}>
        <label className={styles.search}>
          <Search size={15} aria-hidden />
          <input ref={filter} aria-label="Global filter" placeholder="Global filter..."
            autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <hr />
        <div className={styles.grid}>
          <table aria-label="Semester options">
            <thead>
              <tr>
                <th scope="col">Registration Code</th>
                <th scope="col">Registration Description</th>
              </tr>
            </thead>
            <tbody>
              {options.map(({ code, description }) => (
                <tr key={code} tabIndex={0} onClick={() => onSelect(code)}>
                  <td>{code}</td>
                  <td>{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </dialog>
  )
}
