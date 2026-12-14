import { Link } from 'react-router-dom'
import { Target, Eye, Flag, Droplet, Search, Hospital, HeartHandshake } from 'lucide-react'

const values = [
  [Target, 'Our Mission', 'Make finding a willing donor faster and safer.'],
  [Eye, 'Our Vision', 'No patient left waiting for want of a donor.'],
  [Flag, 'Our Goals', 'Grow a consent-based donor community.'],
]

const helps = [
  [Search, 'Search donors', 'Find donors by blood group, city and area.'],
  [HeartHandshake, 'Post and connect', 'Post a request and connect with willing donors.'],
  [Hospital, 'Confirm safely', 'Hospitals confirm compatibility and eligibility.'],
]

export default function About() {
  return (
    <>
      <section className="bg-navy px-4 py-16 text-center">
        <h1 className="text-4xl text-white!">About BloodUnity</h1>
        <p className="mx-auto mt-3 max-w-xl text-white/80">A platform that connects blood donors with patients and families.</p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-12 md:grid-cols-3">
        {values.map(([Icon, title, text]) => (
          <div key={title} className="rounded-xl border border-line border-t-4 border-t-primary p-6 shadow-sm transition hover:shadow-md">
            <Icon size={32} className="text-primary" />
            <h2 className="mt-4 text-xl">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
          </div>
        ))}
      </section>

      <section className="bg-surface px-4 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <Droplet size={40} className="mx-auto text-primary" />
          <h2 className="mt-3 text-2xl">Why Blood Donation Matters</h2>
          <p className="mt-3 text-muted">Blood cannot be manufactured; patients depend on donors.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 text-center">
        <h2 className="text-2xl">How It Helps</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {helps.map(([Icon, title, text]) => (
            <div key={title}>
              <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary text-white">
                <Icon size={28} />
              </span>
              <h3 className="mt-4">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
        <Link to="/become-donor" className="mt-10 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-white">Become a Donor</Link>
      </section>
    </>
  )
}