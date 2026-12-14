import { useState } from 'react'
import { doc, getDoc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useAuth } from '../context/AuthContext'

export default function BecomeDonor() {
  const { user } = useAuth()
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    if (!/^\+?[0-9\s-]{10,15}$/.test(f.phone)) return setMessage('Enter a valid phone number.')
    if (![f.name, f.city, f.area].every(v => v.trim())) return setMessage('Please fill all fields.')
    setBusy(true)
    try {
      const ref = doc(db, 'donors', user.uid)
      const old = await getDoc(ref)
      const batch = writeBatch(db)
      batch.set(ref, {
        name: f.name.trim(), bloodGroup: f.bloodGroup, city: f.city.trim(), area: f.area.trim(),
        lastDonation: f.lastDonation, available: f.available === 'true', consent: f.consent === 'on',
        verified: old.data()?.verified ?? false,
      })
      batch.set(doc(db, 'donorContacts', user.uid), { phone: f.phone })
      await batch.commit()
      setMessage('Donor profile saved.')
    } catch {
      setMessage('Could not save. Please try again.')
    }
    setBusy(false)
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-4 px-4 py-10">
      <h1 className="text-2xl">Become a Donor</h1>
      <input className="input" name="name" placeholder="Full name" defaultValue={user.displayName ?? ''} required />
      <input className="input" name="phone" type="tel" placeholder="Phone number" required />
      <select className="input" name="bloodGroup" required>
        <option value="">Blood group</option>
        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => <option key={g}>{g}</option>)}
      </select>
      <input className="input" name="city" placeholder="City" required />
      <input className="input" name="area" placeholder="Area" required />
      <label className="block text-sm">Last donation date (optional)<input className="input" name="lastDonation" type="date" /></label>
      <select className="input" name="available">
        <option value="true">Available</option>
        <option value="false">Not available</option>
      </select>
      <label className="flex gap-2 text-sm"><input type="checkbox" name="consent" /> I agree to share my phone number with logged-in users.</label>
      <button className="btn" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button>
      <p role="status" className="text-sm text-primary">{message}</p>
    </form>
  )
}