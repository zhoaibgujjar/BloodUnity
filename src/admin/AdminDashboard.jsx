import { useLive } from '../firebase/useLive'

export default function AdminDashboard() {
  const [users] = useLive('users')
  const [donors] = useLive('donors')
  const [requests] = useLive('bloodRequests')
  const [reports] = useLive('reports')
  const stats = [['Users', users.length], ['Donors', donors.length], ['Requests', requests.length],
    ['Pending', requests.filter(r => r.status === 'Pending').length], ['Verified', donors.filter(d => d.verified).length]]
  return (
    <div>
      <h1 className="text-2xl">Admin Dashboard</h1>
      <div className="my-4 grid grid-cols-2 gap-3 md:grid-cols-5">
        {stats.map(([label, n]) => <div key={label} className="rounded-xl bg-white p-4"><b className="text-2xl">{n}</b><p>{label}</p></div>)}
      </div>
      <h2 className="text-lg">Reports</h2>
      {reports.map(r => <p key={r.id}>{r.name} ({r.email}): {r.message}</p>)}
    </div>
  )
}