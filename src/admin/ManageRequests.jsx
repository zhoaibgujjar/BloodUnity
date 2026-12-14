import { collection, doc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useLive } from '../firebase/useLive'
import { removeRequest } from '../dashboard/MyRequests'

export default function ManageRequests() {
  const [rows, note] = useLive('bloodRequests')
  function change(r, status) {
    const batch = writeBatch(db)
    batch.update(doc(db, 'bloodRequests', r.id), { status })
    batch.set(doc(collection(db, 'notifications')), { userId: r.owner, text: `Your ${r.bloodGroup} request is now: ${status}` })
    batch.commit().catch(() => alert('Could not update'))
  }
  return (
    <div className="space-y-2">
      <h1 className="text-2xl">Manage Requests</h1>
      {rows.map(r => (
        <div key={r.id} className="flex flex-wrap gap-3">
          <span>{r.bloodGroup}, {r.hospital}</span>
          <select value={r.status} onChange={e => change(r, e.target.value)}>
            {['Pending', 'Donor Found', 'Completed', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="text-primary" onClick={() => removeRequest(r.id)}>Delete</button>
        </div>
      ))}
      <p>{note}</p>
    </div>
  )
}