import { doc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useLive } from '../firebase/useLive'

export default function ManageUsers() {
  const [rows, note] = useLive('users')
  function remove(id) {
    if (!confirm('Remove this account data?')) return
    const batch = writeBatch(db)
    ;['users', 'donors', 'donorContacts'].forEach(c => batch.delete(doc(db, c, id)))
    batch.commit().catch(() => alert('Could not remove'))
  }
  return (
    <div className="space-y-2">
      <h1 className="text-2xl">Manage Users</h1>
      {rows.map(u => <p key={u.id}>{u.name}, {u.email} {u.role !== 'admin' && <button className="text-primary" onClick={() => remove(u.id)}>Remove</button>}</p>)}
      <p>{note}</p>
    </div>
  )
}