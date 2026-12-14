import { useState } from 'react'
import { collection, doc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useAuth } from '../context/AuthContext'

export default function RequestBlood() {
  const { user } = useAuth()
  const [message, setMessage] = useState('')

  async function submit(e) {
    e.preventDefault()
    const form = e.target
    const f = Object.fromEntries(new FormData(form))
    if (!/^\+?[0-9\s-]{10,15}$/.test(f.phone)) return setMessage('Enter a valid phone number.')
    const ref = doc(collection(db, 'bloodRequests'))
    const batch = writeBatch(db)
    batch.set(ref, {
      owner: user.uid, status: 'Pending', bloodGroup: f.bloodGroup, hospital: f.hospital, city: f.city, area: f.area,
      requiredDate: f.requiredDate, units: Number(f.units),
      patientInitials: f.patient.trim().split(/\s+/).map(w => w[0]).join('.').toUpperCase(),
    })
    batch.set(doc(db, 'requestContacts', ref.id), { phone: f.phone })
    batch.set(doc(db, 'requestPrivate', ref.id), { patient: f.patient, description: f.description })
    try {
      await batch.commit()
      setMessage('Request submitted.')
      form.reset()
    } catch {
      setMessage('Could not submit. Please try again.')
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-3 px-4 py-10">
      <h1 className="text-2xl">Request Blood</h1>
      <input className="input" name="patient" placeholder="Patient name" required />
      <select className="input" name="bloodGroup" required>
        <option value="">Blood group</option>
        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => <option key={g}>{g}</option>)}
      </select>
      <input className="input" name="hospital" placeholder="Hospital" required />
      <input className="input" name="city" placeholder="City" required />
      <input className="input" name="area" placeholder="Area" required />
      <input className="input" name="requiredDate" type="date" required />
      <input className="input" name="units" type="number" min="1" max="20" placeholder="Units" required />
      <input className="input" name="phone" type="tel" placeholder="Contact number" required />
      <textarea className="input" name="description" placeholder="Emergency description" required />
      <button className="btn">Submit request</button>
      <p role="status" className="text-sm text-primary">{message}</p>
    </form>
  )
}