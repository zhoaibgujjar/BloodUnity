import { useState } from 'react'
import { Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { Calendar, Droplet, Hospital, MapPin, Phone } from 'lucide-react'
import { db } from '../firebase/config'
import { useAuth } from '../context/AuthContext'

export default function RequestCard({ request }) {
  const { user } = useAuth()
  const [contact, setContact] = useState('')

  async function respond() {
    try {
      const snap = await getDoc(doc(db, 'requestContacts', request.id))
      setContact(snap.data()?.phone ?? 'Not available')
    } catch {
      setContact('Could not load contact')
    }
  }

  return (
    <article className="rounded-xl border border-line bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 text-2xl font-bold text-primary"><Droplet /> {request.bloodGroup}</span>
        <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-navy">{request.status}</span>
      </div>
      <h3 className="mt-3">Patient: {request.patientInitials}</h3>
      <div className="mt-2 space-y-1 text-sm text-muted">
        <p className="flex items-center gap-2"><Hospital size={16} /> {request.hospital}</p>
        <p className="flex items-center gap-2"><MapPin size={16} /> {request.area}, {request.city}</p>
        <p className="flex items-center gap-2"><Calendar size={16} /> {request.requiredDate}</p>
        <p>Units required: {request.units}</p>
      </div>
      {!user ? <Link to="/login" className="mt-4 block text-sm font-semibold text-primary">Login to respond</Link>
        : contact ? <p className="mt-4 font-semibold">{contact}</p>
        : <button onClick={respond} className="mt-4 flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-white"><Phone size={16} /> Respond</button>}
    </article>
  )
}