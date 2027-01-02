// A timestamp is the entire demo session. No entry field is persisted.
const storageKey = 'campuslynx.demo.lastActivity'
const inactivityLimit = 15 * 60 * 1000

function saveActivity(time: number) {
  try {
    sessionStorage.setItem(storageKey, String(time))
  } catch {
    // Private browsing or blocked storage can limit the session to this page.
  }
}

export function clearDemoSession() {
  try {
    sessionStorage.removeItem(storageKey)
  } catch {
    // In-memory logout still completes when storage is unavailable.
  }
}

export function restoreDemoSession(): number | 'expired' | null {
  try {
    const stored = sessionStorage.getItem(storageKey)
    if (!stored || !/^[1-9]\d*$/.test(stored)) return null
    const time = Number(stored)
    const now = Date.now()
    if (!Number.isSafeInteger(time) || time > now) return null
    return now - time >= inactivityLimit ? 'expired' : time
  } catch {
    return null
  }
}

export function beginDemoSession() {
  const time = Date.now()
  saveActivity(time)
  return time
}

export function trackInactivity(start: number, expire: () => void) {
  let lastActivity = start
  let lastSaved = start
  let timer: number
  let ended = false

  function flush() {
    if (ended || lastSaved === lastActivity) return
    saveActivity(lastActivity)
    lastSaved = lastActivity
  }

  function check() {
    if (!ended && Date.now() - lastActivity >= inactivityLimit) {
      ended = true
      expire()
    }
    return ended
  }

  // Recheck at the previous deadline, without starting a timer per pointer move.
  function schedule() {
    if (!check()) {
      timer = window.setTimeout(schedule, inactivityLimit - (Date.now() - lastActivity))
    }
  }

  function activity(event: Event) {
    if (!event.isTrusted || document.hidden || check()) return
    lastActivity = Date.now()
    if (lastActivity - lastSaved >= 1000) flush()
  }

  function visibilityChanged() {
    if (document.hidden) flush()
    else check()
  }

  // Track actual scroll input instead of programmatic scrolling or animations.
  const events = ['keydown', 'pointerdown', 'pointermove', 'touchstart', 'touchmove', 'wheel']
  for (const name of events) {
    window.addEventListener(name, activity, { capture: true, passive: true })
  }
  document.addEventListener('visibilitychange', visibilityChanged)
  window.addEventListener('focus', check)
  window.addEventListener('pageshow', check)
  window.addEventListener('pagehide', flush)
  schedule()

  return () => {
    ended = true
    window.clearTimeout(timer)
    for (const name of events) window.removeEventListener(name, activity, true)
    document.removeEventListener('visibilitychange', visibilityChanged)
    window.removeEventListener('focus', check)
    window.removeEventListener('pageshow', check)
    window.removeEventListener('pagehide', flush)
  }
}
