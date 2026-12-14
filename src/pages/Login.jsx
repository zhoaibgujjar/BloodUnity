import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword, sendPasswordResetEmail, setPersistence, browserLocalPersistence, browserSessionPersistence } from 'firebase/auth'
import { LogIn } from 'lucide-react'
import { auth } from '../firebase/config'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence)
      await signInWithEmailAndPassword(auth, email, password)
      navigate(location.state?.from ?? '/dashboard')
    } catch {
      setMessage('Login failed. Check your email and password.')
      setBusy(false)
    }
  }

  async function reset() {
    if (!email) return setMessage('Enter your email first.')
    try {
      await sendPasswordResetEmail(auth, email)
      setMessage('If this account exists, a reset email has been sent.')
    } catch {
      setMessage('Could not send reset email.')
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-4 px-4 py-12">
      <h1 className="flex items-center gap-2 text-2xl"><LogIn className="text-primary" /> Login</h1>
      <input className="input" type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)} />
      <input className="input" type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} />
      <div className="flex justify-between text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /> Remember me
        </label>
        <button type="button" onClick={reset} className="text-primary">Forgot password?</button>
      </div>
      <button className="btn" disabled={busy}>{busy ? 'Please wait...' : 'Login'}</button>
      <p role="status" className="text-sm text-primary">{message}</p>
      <Link to="/register" className="text-sm">Create a new account</Link>
    </form>
  )
}