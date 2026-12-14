import { useState } from 'react'
import { Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { MapPin, Phone, ShieldCheck, MessageSquare, MessageCircle } from 'lucide-react'
import { db } from '../firebase/config'
import { useAuth } from '../context/AuthContext'

function ContactOptions({ phone }) {
  const number = phone.replace(/[^\d+]/g, '')
  if (!number) return <p className="py-2 text-center text-sm text-muted">{phone}</p>

  const whatsapp = number.replace('+', '').replace(/^0/, '92')
  const style = 'flex flex-col items-center gap-1 rounded-lg border border-line py-2 text-xs font-semibold text-navy hover:border-primary hover:text-primary'

  return (
    <div>
      <a href={`tel:${number}`} className="mb-3 block text-center font-semibold text-navy">{phone}</a>
      <div className="grid grid-cols-3 gap-2">
        <a href={`tel:${number}`} className={style}><Phone size={18} /> Call</a>
        <a href={`sms:${number}`} className={style}><MessageSquare size={18} /> SMS</a>
        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className={style}><MessageCircle size={18} /> WhatsApp</a>
      </div>
    </div>
  )
}

export default function DonorCard({ donor }) {
  const { user } = useAuth()
  const [contact, setContact] = useState('')

  async function showContact() {
    try {
      const snap = await getDoc(doc(db, 'donorContacts', donor.id))
      setContact(snap.data()?.phone ?? 'Not shared')
    } catch {
      setContact('Could not load contact')
    }
  }

  const button = 'flex w-full items-center justify-center gap-2 rounded-lg border border-primary py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white'

  return (
    <article className="rounded-xl border border-line bg-white p-5 transition hover:border-primary/40 hover:shadow-md">
      <div className="flex gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-xl font-bold text-primary">
          {donor.bloodGroup}
        </span>
        <div className="min-w-0">
          <h3 className="flex items-center gap-1.5 text-lg">
            {donor.name}
            {donor.verified && <ShieldCheck size={16} className="text-primary" aria-label="Verified" />}
          </h3>
          <p className="flex items-center gap-1 text-sm text-muted"><MapPin size={14} /> {donor.area}, {donor.city}</p>
        </div>
      </div>

      <p className="my-4 flex items-center gap-2 border-t border-line pt-4 text-sm text-muted">
        <span className={`size-2 rounded-full ${donor.available ? 'bg-green-500' : 'bg-gray-300'}`} />
        {donor.available ? 'Available to donate' : 'Not available'}
      </p>

      {!user ? <Link to="/login" className={button}>Login to contact</Link>
        : !donor.consent ? <p className="py-2 text-center text-sm text-muted">Contact not shared</p>
        : contact ? <ContactOptions phone={contact} />
        : <button onClick={showContact} className={button}><Phone size={16} /> Show contact</button>}
    </article>
  )
}