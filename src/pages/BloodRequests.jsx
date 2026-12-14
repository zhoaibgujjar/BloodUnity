import { useState } from 'react'
import { useLive } from '../firebase/useLive'
import RequestCard from '../components/RequestCard'

export default function BloodRequests() {
  const [rows, note] = useLive('bloodRequests')
  const [group, setGroup] = useState('')
  const [city, setCity] = useState('')
  const [status, setStatus] = useState('')
  const list = rows.filter(r => (!group || r.bloodGroup === group) && (!status || r.status === status) && r.city.toLowerCase().includes(city.toLowerCase()))
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl">Blood Requests</h1>
      <div className="my-6 grid gap-3 md:grid-cols-3">
        <select className="input" value={group} onChange={e => setGroup(e.target.value)}>
          <option value="">All groups</option>
          {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => <option key={g}>{g}</option>)}
        </select>
        <input className="input" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
        <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {['Pending', 'Donor Found', 'Completed', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="grid gap-4 md:grid-cols-3">{list.map(r => <RequestCard key={r.id} request={r} />)}</div>
      <p className="mt-4 text-muted">{note || (!list.length && 'No matching requests.')}</p>
    </div>
  )
}