import { useState } from 'react'
import { DIARY_PASSWORD_HASH } from '../data.js'

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

const KEY = 'diary-unlocked'

export function isDiaryUnlocked() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

// Front-end only password prompt. Not real security (see data.js).
export default function DiaryGate({ onUnlock }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if ((await sha256(value)) === DIARY_PASSWORD_HASH) {
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {}
      onUnlock()
    } else {
      setError(true)
    }
  }

  return (
    <div className="section">
      <form
        onSubmit={submit}
        style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '0.75em' }}
      >
        <div className="ui-20">This diary is private</div>
        <input
          type="password"
          autoFocus
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setError(false)
          }}
          placeholder="Password"
          aria-label="Diary password"
          className="ui-16"
          style={{
            background: 'transparent',
            color: 'var(--color--foreground)',
            border: '1px solid var(--color--hover)',
            borderRadius: '.25em',
            padding: '.75em',
            font: 'inherit',
            textAlign: 'center',
          }}
        />
        <button
          type="submit"
          className="ui-16"
          style={{
            background: 'var(--color--blur)',
            color: 'var(--color--foreground)',
            border: 0,
            borderRadius: '.25em',
            padding: '.75em 1.5em',
            font: 'inherit',
            cursor: 'pointer',
          }}
        >
          Enter
        </button>
        {error && <div className="ui-12 is--opct-70">Wrong password</div>}
      </form>
    </div>
  )
}
