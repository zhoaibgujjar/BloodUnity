import { addDoc, collection, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useLive } from '../firebase/useLive'
import { useAuth } from '../context/AuthContext'

export default function MyDonations() {
  const { user } = useAuth()
  const [rows, note] = useLive('donations', 'userId', user.uid)
  async function add(e) {
    e.preventDefault()
    const form = e.target
    await addDoc(collection(db, 'donations'), { userId: user.uid, ...Object.fromEntries(new FormData(form)) })
    form.reset()
  }
  return (
    <div className="space-y-3">
      <h1 className="text-2xl">My Donations</h1>
      <form onSubmit={add} className="max-w-sm space-y-2">
        <input className="input" type="date" name="date" required />
        <input className="input" name="hospital" placeholder="Hospital" required />
        <button className="btn">Add</button>
      </form>
      {rows.map(d => <p key={d.id}>{d.date}, {d.hospital} <button className="text-primary" onClick={() => confirm('Delete?') && deleteDoc(doc(db, 'donations', d.id))}>Delete</button></p>)}
      <p className="text-muted">{note}</p>
    </div>
  )
}