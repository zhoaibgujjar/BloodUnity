import { Link } from 'react-router-dom'
import { doc, updateDoc } from 'firebase/firestore'
import { Droplet, Hospital, UserRound, Search, Plus, Activity } from 'lucide-react'
import { db } from '../firebase/config'
import { useLive } from '../firebase/useLive'
import { useAuth } from '../context/AuthContext'

export default function UserDashboard() {
  const { user, profile } = useAuth()
  const [donors] = useLive('donors')
  const [requests] = useLive('bloodRequests', 'owner', user.uid)
  const [donations] = useLive('donations', 'userId', user.uid)
  const donor = donors.find(d => d.id === user.uid)
  const active = requests.filter(r => ['Pending', 'Donor Found'].includes(r.status))
  const percent = donor ? 100 : 50
  const card = 'rounded-xl border border-line bg-white p-5 shadow-sm'

  const stats = [
    [Droplet, 'My Donations', donations.length],
    [Hospital, 'Active Requests', active.length],
    [UserRound, 'Blood Group', donor?.bloodGroup ?? '-'],
  ]

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-2xl bg-navy p-6 text-white">
        <h1 className="text-2xl text-white!">Welcome, {profile?.name || user.displayName || user.email}</h1>
        <p className="mt-1 text-sm text-white/75">Manage your donor profile and blood requests.</p>
        <div className="mt-5 flex justify-between text-sm">
          <span>Profile completion</span><span>{percent}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-white/20">
          <div className="h-2 rounded-full bg-primary" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map(([Icon, label, value]) => (
          <div key={label} className={`${card} flex items-center gap-4`}>
            <span className="rounded-lg bg-red-50 p-3 text-primary"><Icon /></span>
            <div>
              <p className="text-2xl font-bold text-navy">{value}</p>
              <p className="text-sm text-muted">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {donor ? (
          <button onClick={() => updateDoc(doc(db, 'donors', user.uid), { available: !donor.available }).catch(() => alert('Could not update'))}
            className={`rounded-lg px-4 py-2 font-semibold text-white ${donor.available ? 'bg-green-600' : 'bg-gray-500'}`}>
            {donor.available ? 'Available (click to turn off)' : 'Not available (click to turn on)'}
          </button>
        ) : (
          <Link to="/become-donor" className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-semibold text-white"><Plus size={18} /> Complete donor profile</Link>
        )}
        <Link to="/request-blood" className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2"><Hospital size={18} /> Request Blood</Link>
        <Link to="/donors" className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2"><Search size={18} /> Find Donors</Link>
      </div>

      <div className={card}>
        <h2 className="flex items-center gap-2 text-lg"><Activity size={20} className="text-primary" /> Recent activity</h2>
        {requests.slice(0, 5).map(r => (
          <p key={r.id} className="flex justify-between border-b border-line py-3 text-sm last:border-0">
            <span>{r.bloodGroup} at {r.hospital}</span><b className="text-navy">{r.status}</b>
          </p>
        ))}
        {!requests.length && <p className="py-6 text-center text-sm text-muted">No activity yet.</p>}
      </div>
    </div>
  )
}