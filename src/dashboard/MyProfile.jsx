import { useState } from 'react'
import { Link } from 'react-router-dom'
import { doc, updateDoc, writeBatch } from 'firebase/firestore'
import { Pencil, Trash2 } from 'lucide-react'
import { db } from '../firebase/config'
import { useLive } from '../firebase/useLive'
import { useAuth } from '../context/AuthContext'

export default function MyProfile() {
  const { user, profile } = useAuth()
  const [donors] = useLive('donors')
  const [name, setName] = useState(profile?.name ?? '')
  const [message, setMessage] = useState('')
  const donor = donors.find(d => d.id === user.uid)
  const card = 'rounded-xl border border-line bg-white p-5 shadow-sm'

  function save(e) {
    e.preventDefault()
    updateDoc(doc(db, 'users', user.uid), { name })
      .then(() => setMessage('Saved.'), () => setMessage('Could not save.'))
  }

  async function deleteCard() {
    if (!confirm('Delete your donor card? Your account will remain.')) return
    const batch = writeBatch(db)
    batch.delete(doc(db, 'donorContacts', user.uid))
    batch.delete(doc(db, 'donors', user.uid))
    try {
      await batch.commit()
      setMessage('Donor card deleted.')
    } catch {
      setMessage('Could not delete.')
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl">My Profile</h1>

      <form onSubmit={save} className={`${card} space-y-3`}>
        <input className="input" value={name} onChange={e => setName(e.target.value)} required />
        <p className="text-sm text-muted">{user.email}</p>
        <button className="btn">Save</button>
      </form>

      <div className={card}>
        <h2 className="text-lg">My Donor Card</h2>
        <p className="mt-1 text-sm text-muted">
          {donor ? `${donor.bloodGroup}, ${donor.area}, ${donor.city}` : 'You have no donor card.'}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/become-donor" className="flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm">
            <Pencil size={16} /> {donor ? 'Edit card' : 'Create card'}
          </Link>
          {donor && (
            <button onClick={deleteCard} className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">
              <Trash2 size={16} /> Delete card
            </button>
          )}
        </div>
      </div>

      <p role="status" className="text-sm text-primary">{message}</p>
    </div>
  )
}