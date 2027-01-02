import { Megaphone } from 'lucide-react'
import university from '../assets/university.jpg'
import campuslynx from '../assets/campuslynx.png'
import provider from '../assets/provider.jpg'
import { student } from '../data/student'
import styles from './Entry.module.css'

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
              <li>Please use your Enrollment Number as Login ID</li>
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

function Home({ onLogin, unavailable }: Pick<EntryProps, 'onLogin' | 'unavailable'>) {
  return (
    <>
      <h2>SIGN IN TO YOUR ACCOUNT</h2>
      <div role="radiogroup" aria-label="Account type" className={styles.options}>
        <button role="radio" aria-checked="true">Student</button>
        <button role="radio" aria-checked="false" onClick={unavailable}>Parent</button>
      </div>
      <div className={styles.fixedField}>
        <span>USER ID*</span><span>{student.enrollment}</span>
      </div>
      <div className={styles.challenge}>D E M O</div>
      <div className={styles.sample}>Enter the text as shown in the image</div>
      <button className={styles.submit} onClick={onLogin} aria-label="Login to local demo">
        LOGIN
      </button>
    </>
  )
}

function Password({ onContinue, onBack, unavailable }:
  Pick<EntryProps, 'onContinue' | 'onBack' | 'unavailable'>) {
  return (
    <>
      <h2>Enter Password</h2>
      <div className={styles.warning}>
        Account will be locked for 5 minutes after 5 unsuccessful login attempts
      </div>
      <div className={styles.fixedField}>
        <span>Password*</span><span aria-label="Fixed demo sample">••••••••</span>
      </div>
      <div className={styles.links}>
        <button onClick={unavailable}>Forgot Password?</button>
        <button onClick={onBack}>Back</button>
      </div>
      <button className={styles.submit} onClick={onContinue}>CONTINUE DEMO</button>
    </>
  )
}

export default function Entry(props: EntryProps) {
  return (
    <main className={styles.entry + (props.password ? ' ' + styles.password : '')}>
      <Branding password={props.password} />
      <section className={styles.panel} aria-label="Local demo entry">
        {props.password ? <Password {...props} /> : <Home {...props} />}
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
