import { doc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useLive } from '../firebase/useLive'

export default function ManageDonors() {
  const [rows, note] = useLive('donors')
  return (
    <div className="space-y-2">
      <h1 className="text-2xl">Manage Donors</h1>
      {rows.map(d => <p key={d.id}>{d.name}, {d.bloodGroup}, {d.city} <button className="text-primary" onClick={() => updateDoc(doc(db, 'donors', d.id), { verified: !d.verified })}>{d.verified ? 'Unverify' : 'Verify'}</button></p>)}
      <p>{note}</p>
    </div>
  )
}