import { Link } from 'react-router-dom'
import { doc, writeBatch } from 'firebase/firestore'
import { Calendar, Hospital, MapPin, Plus, Trash2 } from 'lucide-react'
import { db } from '../firebase/config'
import { useLive } from '../firebase/useLive'
import { useAuth } from '../context/AuthContext'

export function removeRequest(id) {
  if (!confirm('Delete this request?')) return
  const batch = writeBatch(db)
  ;['requestContacts', 'requestPrivate', 'bloodRequests'].forEach(c => batch.delete(doc(db, c, id)))
  batch.commit().catch(() => alert('Could not delete'))
}

const colors = {
  Pending: 'bg-amber-100 text-amber-700',
  'Donor Found': 'bg-blue-100 text-blue-700',
  Completed: 'bg-green-100 text-green-700',
  Cancelled: 'bg-gray-100 text-gray-600',
}

export default function MyRequests() {
  const { user } = useAuth()
  const [rows, note] = useLive('bloodRequests', 'owner', user.uid)
  const button = 'inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white'

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl">My Blood Requests</h1>
          <p className="text-sm text-muted">Track the status of your requests.</p>
        </div>
        <Link to="/request-blood" className={button}><Plus size={18} /> New Request</Link>
      </div>

      {!rows.length && (
        <div className="rounded-2xl border-2 border-dashed border-line bg-white px-6 py-16 text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-red-50 text-primary">
            <Hospital size={30} />
          </span>
          <h2 className="mt-4 text-lg">{note === 'Nothing here yet.' ? 'No requests yet' : note}</h2>
          <p className="mt-1 text-sm text-muted">Your blood requests will appear here.</p>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {rows.map(r => (
          <article key={r.id} className="rounded-xl border border-line bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-lg bg-red-50 font-bold text-primary">{r.bloodGroup}</span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[r.status]}`}>{r.status}</span>
            </div>
            <h3 className="mt-4">{r.hospital}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted"><MapPin size={16} /> {r.area}, {r.city}</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-muted"><Calendar size={16} /> {r.requiredDate}, {r.units} unit(s)</p>
            <button onClick={() => removeRequest(r.id)} className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
              <Trash2 size={16} /> Delete
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}