import { useState } from 'react'
import { addDoc, collection } from 'firebase/firestore'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { db } from '../firebase/config'

export default function Contact() {
  const [message, setMessage] = useState('')
  async function submit(e) {
    e.preventDefault()
    const form = e.target
    try {
      await addDoc(collection(db, 'reports'), Object.fromEntries(new FormData(form)))
      setMessage('Message sent.')
      form.reset()
    } catch {
      setMessage('Could not send.')
    }
  }
  return (
    <div className="mx-auto grid max-w-4xl gap-8 px-4 py-10 md:grid-cols-2">
      <form onSubmit={submit} className="space-y-3">
        <h1 className="text-2xl">Contact</h1>
        <input className="input" name="name" placeholder="Name" maxLength={80} required />
        <input className="input" name="email" type="email" placeholder="Email" maxLength={100} required />
        <textarea className="input" name="message" placeholder="Message or report" maxLength={1000} required />
        <button className="btn">Send</button>
        <p role="status" className="text-sm text-primary">{message}</p>
      </form>
      <div className="space-y-3">
        <p className="flex gap-2"><Mail /> your-email@example.com</p>
        <p className="flex gap-2"><Phone /> Your phone number</p>
        <p className="flex gap-2"><MapPin /> Your location</p>
        {/* 92XXXXXXXXXX ki jagah apna number likhein */}
        <a className="flex gap-2 text-primary" href="https://wa.me/92XXXXXXXXXX"><MessageCircle /> WhatsApp</a>
        <details><summary>Is this a blood bank?</summary><p>No, it only connects people.</p></details>
      </div>
    </div>
  )
}