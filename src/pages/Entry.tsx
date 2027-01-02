import { useRef, useState, type FormEvent } from 'react'
import { Megaphone } from 'lucide-react'
import university from '../assets/university.jpg'
import campuslynx from '../assets/campuslynx.png'
import provider from '../assets/provider.jpg'
import { student } from '../data/student'
import styles from './Entry.module.css'

// Public sample displayed on the Password Page. Never use a real password.
const demoPassphrase = 'CampusLynx-Demo'

interface EntryProps {
  password: boolean
  onLogin: () => void
  onContinue: () => void
  onBack: () => void
  unavailable: () => void
}

function Branding({ password }: Pick<EntryProps, 'password'>) {
  return (
    <section className={styles.intro}>
      <div className={styles.brand}>
        <img src={university} alt="JUET" />
        <div className={styles.name}>
          <div>WELCOME TO</div>
          <h1>JAYPEE UNIVERSITY OF ENGINEERING AND TECHNOLOGY</h1>
        </div>
      </div>
      {!password && (
        <>
          <section className={styles.announcements}>
            <h2><Megaphone aria-hidden size={20} /> ANNOUNCEMENTS</h2>
            <ul>
              <li>Use the sample enrollment number as your demo ID</li>
              <li>Welcome to JUET Guna</li>
            </ul>
          </section>
          <div className={styles.support}>
            Note: Please send your query, if any, regarding pre-registration to{' '}
            <span>support@example.invalid</span>
          </div>
        </>
      )}
    </section>
  )
}

function EntryForm({ password, onLogin, onContinue, onBack, unavailable }: EntryProps) {
  const input = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')
  const label = password ? 'Demo passphrase' : 'Demo student ID'

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const field = input.current
    if (!field) return
    const empty = field.value.length === 0
    const matches = field.value === (password ? demoPassphrase : student.enrollment)
    if (password) field.value = ''
    if (!matches) {
      setError(empty ? 'This field is required.' : 'Use the public sample shown here.')
      field.focus()
      return
    }
    setError('')
    if (password) onContinue()
    else onLogin()
  }

  return (
    <form onSubmit={submit} autoComplete="off" noValidate>
      <h2>{password ? 'Enter demo passphrase' : 'SIGN IN TO THE DEMO'}</h2>
      {password ? (
        <p className={styles.warning}>
          Use the public demo passphrase below. Never enter a real password.
        </p>
      ) : (
        <div role="radiogroup" aria-label="Account type" className={styles.options}>
          <button type="button" role="radio" aria-checked="true">Student</button>
          <button type="button" role="radio" aria-checked="false" onClick={unavailable}>Parent</button>
        </div>
      )}
      <label className={styles.field}>
        <input
          ref={input}
          type={password ? 'password' : 'text'}
          required
          autoFocus={password}
          autoCapitalize="none"
          spellCheck={false}
          placeholder=" "
          aria-invalid={!!error}
          aria-describedby={error ? 'demo-hint demo-error' : 'demo-hint'}
          onChange={() => setError('')}
        />
        <span>{label}<span aria-hidden="true"> *</span></span>
      </label>
      <div className={styles.hint} id="demo-hint">
        Public sample <strong>{password ? demoPassphrase : student.enrollment}</strong>
      </div>
      {error && <div className={styles.error} id="demo-error" role="alert">{error}</div>}
      {password ? (
        <div className={styles.links}>
          <button type="button" onClick={unavailable}>Forgot Password?</button>
          <button type="button" onClick={onBack}>Back</button>
        </div>
      ) : (
        <>
          <div className={styles.challenge}>D E M O</div>
          <div className={styles.sample}>Sample challenge only</div>
        </>
      )}
      <button className={styles.submit} type="submit">
        {password ? 'ACCESS DEMO' : 'CONTINUE TO DEMO'}
      </button>
    </form>
  )
}

export default function Entry(props: EntryProps) {
  return (
    <main className={styles.entry + (props.password ? ' ' + styles.password : '')}>
      <Branding password={props.password} />
      <section className={styles.panel} aria-label="Local demo entry">
        <EntryForm key={props.password ? 'passphrase' : 'student'} {...props} />
        <footer className={styles.footer}>
          <img src={campuslynx} alt="CampusLynx" />
          <div>
            <img src={provider} alt="JILIT" />
            <span>Powered By : JIL Information Technology Ltd.</span>
          </div>
        </footer>
      </section>
    </main>
  )
}
