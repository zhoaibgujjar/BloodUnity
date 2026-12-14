import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { UserPlus } from 'lucide-react'
import { auth, db } from '../firebase/config'

export default function Register() {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function submit(e) {
    e.preventDefault()
    const { name, email, password, confirm, accountType } = Object.fromEntries(new FormData(e.target))
    if (!name.trim()) return setMessage('Name is required.')
    if (password !== confirm) return setMessage('Passwords do not match.')
    setBusy(true)
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(user, { displayName: name.trim() })
      await setDoc(doc(db, 'users', user.uid), {
        name: name.trim(), email, accountType, role: 'user', createdAt: serverTimestamp(),
      })
      navigate('/dashboard')
    } catch (error) {
      setMessage(error.code === 'auth/email-already-in-use' ? 'This email is already registered.' : 'Could not create account.')
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-4 px-4 py-12">
      <h1 className="flex items-center gap-2 text-2xl"><UserPlus className="text-primary" /> Sign Up</h1>
      <input className="input" name="name" placeholder="Full name" required />
      <input className="input" name="email" type="email" placeholder="Email" required />
      <input className="input" name="password" type="password" placeholder="Password" minLength={6} required />
      <input className="input" name="confirm" type="password" placeholder="Confirm password" minLength={6} required />
      <select className="input" name="accountType">
        <option value="donor">Donor</option>
        <option value="recipient">Recipient</option>
      </select>
      <button className="btn" disabled={busy}>{busy ? 'Please wait...' : 'Create account'}</button>
      <p role="status" className="text-sm text-primary">{message}</p>
      <Link to="/login" className="text-sm">Already have an account? Login</Link>
    </form>
  )
}