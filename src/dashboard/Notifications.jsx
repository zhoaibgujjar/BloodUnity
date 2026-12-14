import { Bell, BellOff } from 'lucide-react'
import { useLive } from '../firebase/useLive'
import { useAuth } from '../context/AuthContext'

export default function Notifications() {
  const { user } = useAuth()
  const [rows, note] = useLive('notifications', 'userId', user.uid)

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl">Notifications</h1>
          <p className="text-sm text-muted">Updates about your blood requests.</p>
        </div>
        <span className="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-white">{rows.length}</span>
      </div>

      {!rows.length && (
        <div className="rounded-2xl border-2 border-dashed border-line bg-white px-6 py-16 text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-red-50 text-primary">
            <BellOff size={30} />
          </span>
          <h2 className="mt-4 text-lg">{note === 'Nothing here yet.' ? 'No notifications yet' : note}</h2>
          <p className="mt-1 text-sm text-muted">You will be notified when your request status changes.</p>
        </div>
      )}

      <div className="space-y-3">
        {rows.map(n => (
          <div key={n.id} className="flex items-center gap-4 rounded-xl border border-line border-l-4 border-l-primary bg-white p-4 shadow-sm">
            <span className="rounded-full bg-red-50 p-2 text-primary"><Bell size={20} /></span>
            <p>{n.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}