import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'
import DonorCard from '../components/DonorCard'

const empty = { group: '', city: '', area: '', availability: '' }

export default function FindDonors() {
  const [params] = useSearchParams()
  const start = { ...empty, group: params.get('group') ?? '' }
  const [form, setForm] = useState(start)
  const [filters, setFilters] = useState(start)
  const [donors, setDonors] = useState([])
  const [status, setStatus] = useState('Loading...')

  useEffect(() => {
    getDocs(collection(db, 'donors'))
      .then(s => { setDonors(s.docs.map(d => ({ id: d.id, ...d.data() }))); setStatus('') })
      .catch(() => setStatus('Could not load donors.'))
  }, [])

  const has = (value, text) => value.toLowerCase().includes(text.trim().toLowerCase())
  const list = donors.filter(d =>
    (!filters.group || d.bloodGroup === filters.group) && has(d.city, filters.city) && has(d.area, filters.area) &&
    (!filters.availability || String(d.available) === filters.availability))
  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl">Find Blood Donors</h1>
      <form onSubmit={e => { e.preventDefault(); setFilters(form) }} className="mt-6 grid gap-3 md:grid-cols-6">
        <select className="input" name="group" value={form.group} onChange={change}>
          <option value="">All groups</option>
          {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => <option key={g}>{g}</option>)}
        </select>
        <input className="input" name="city" placeholder="City" value={form.city} onChange={change} />
        <input className="input" name="area" placeholder="Area" value={form.area} onChange={change} />
        <select className="input" name="availability" value={form.availability} onChange={change}>
          <option value="">Any availability</option>
          <option value="true">Available</option>
          <option value="false">Not available</option>
        </select>
        <button className="btn">Search</button>
        <button type="button" onClick={() => { setForm(empty); setFilters(empty) }} className="rounded-lg border border-line px-4 py-2">Clear</button>
      </form>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{list.map(d => <DonorCard key={d.id} donor={d} />)}</div>
      <p className="mt-4 text-muted">{status || (!list.length && 'No donors found.')}</p>
    </div>
  )
}