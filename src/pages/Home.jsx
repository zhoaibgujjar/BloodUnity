// import { useEffect, useState } from 'react'
// import { Link } from 'react-router-dom'
// import { collection, getCountFromServer, getDocs, limit, query, where } from 'firebase/firestore'
// import { HeartPulse, Search, UserPlus, ShieldCheck, Droplet, Phone } from 'lucide-react'
// import { db } from '../firebase/config'
// import RequestCard from '../components/RequestCard'

// const groups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
// const steps = [[UserPlus, 'Register', 'Create your account and donor profile.'], [Search, 'Search', 'Find donors by blood group and city.'], [Phone, 'Connect', 'Contact donors who agreed to share their number.']]
// const reasons = [[ShieldCheck, 'Consent first', 'Contacts are shared only with permission.'], [Droplet, 'All blood groups', 'Search all eight groups.'], [HeartPulse, 'Urgent requests', 'Post a request in a few minutes.']]
// const faqs = [['Who can donate blood?', 'A hospital or blood bank decides after medical screening.'], ['Is BloodUnity a blood bank?', 'No. It only helps donors and patients connect.'], ['Is my number public?', 'No. Only logged-in users can see it, and only with your consent.']]

// function Cards({ title, items }) {
//   return (
//     <section className="mx-auto max-w-6xl px-4 py-12">
//       <h2 className="text-2xl">{title}</h2>
//       <div className="mt-6 grid gap-4 md:grid-cols-3">
//         {items.map(([Icon, name, text]) => (
//           <div key={name} className="rounded-xl border border-line p-5 shadow-sm">
//             <Icon className="text-primary" />
//             <h3 className="mt-3">{name}</h3>
//             <p className="text-sm text-muted">{text}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }

// export default function Home() {
//   const [stats, setStats] = useState(['-', '-', '-', '-'])
//   const [requests, setRequests] = useState([])

//   useEffect(() => {
//     const donors = collection(db, 'donors')
//     const reqs = collection(db, 'bloodRequests')
//     Promise.all([donors, reqs, query(reqs, where('status', '==', 'Completed')), query(donors, where('available', '==', true))].map(q => getCountFromServer(q)))
//       .then(all => setStats(all.map(s => s.data().count))).catch(console.error)
//     getDocs(query(reqs, where('status', '==', 'Pending'), limit(3)))
//       .then(s => setRequests(s.docs.map(d => ({ id: d.id, ...d.data() })))).catch(console.error)
//   }, [])

//   return (
//     <>
//       <section className="bg-surface">
//         <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2">
//           <div>
//             <h1 className="text-4xl md:text-5xl">Donate Blood, Save Lives.</h1>
//             <p className="mt-4 text-muted">Your one donation can bring hope to someone in need. Connect with blood donors and help save lives.</p>
//             <div className="mt-6 flex flex-wrap gap-3">
//               <Link to="/donors" className="rounded-lg bg-primary px-5 py-3 font-semibold text-white">Find Blood Donors</Link>
//               <Link to="/become-donor" className="rounded-lg border border-navy px-5 py-3 font-semibold text-navy">Become a Donor</Link>
//             </div>
//           </div>
//           {/* Apni tasveer public/hero.jpg ke naam se rakhein */}
//           {/* <img src="/hero.jpg" alt="Blood donation at a clinic" className="w-full rounded-xl" /> */}
//           <img src="/hero.jpg" alt="Blood donation at a clinic" className="w-full aspect-5/3 object-cover object-top rounded-xl" />
//         </div>
//       </section>

//       <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-10 md:grid-cols-4">
//         {['Registered Donors', 'Blood Requests', 'Successful Connections', 'Available Donors'].map((label, i) => (
//           <div key={label} className="rounded-xl bg-surface p-5 text-center">
//             <p className="text-3xl font-bold text-primary">{stats[i]}</p>
//             <p className="text-sm text-muted">{label}</p>
//           </div>
//         ))}
//       </section>

//       <Cards title="How It Works" items={steps} />

//       <section className="mx-auto max-w-6xl px-4">
//         <h2 className="text-2xl">Blood Groups</h2>
//         <div className="mt-6 grid grid-cols-4 gap-3 md:grid-cols-8">
//           {groups.map(g => <Link key={g} to={`/donors?group=${encodeURIComponent(g)}`} className="rounded-lg border border-line py-4 text-center text-xl font-bold text-primary">{g}</Link>)}
//         </div>
//       </section>

//       <section className="mx-auto max-w-6xl px-4 py-12">
//         <h2 className="text-2xl">Emergency Blood Requests</h2>
//         <div className="mt-6 grid gap-4 md:grid-cols-3">{requests.map(r => <RequestCard key={r.id} request={r} />)}</div>
//         {!requests.length && <p className="mt-4 text-muted">No pending requests.</p>}
//       </section>

//       <Cards title="Why Choose BloodUnity" items={reasons} />

//       <section className="bg-surface px-4 py-12 text-center">
//         <h2 className="text-2xl">Testimonials</h2>
//         <p className="mt-3 text-muted">Real stories from our donors and recipients will appear here.</p>
//       </section>

//       <section className="mx-auto max-w-3xl px-4 py-12">
//         <h2 className="mb-4 text-2xl">FAQ</h2>
//         {faqs.map(([q, a]) => (
//           <details key={q} className="border-b border-line py-3">
//             <summary className="cursor-pointer font-semibold">{q}</summary>
//             <p className="mt-2 text-muted">{a}</p>
//           </details>
//         ))}
//       </section>
//     </>
//   )
// }






import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { collection, getCountFromServer, getDocs, limit, query, where } from 'firebase/firestore'
import { HeartPulse, Search, UserPlus, ShieldCheck, Droplet, Phone } from 'lucide-react'
import { db } from '../firebase/config'
import RequestCard from '../components/RequestCard'

const groups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const steps = [[UserPlus, 'Register', 'Create your account and donor profile.'], [Search, 'Search', 'Find donors by blood group and city.'], [Phone, 'Connect', 'Contact donors who agreed to share their number.']]
const reasons = [[ShieldCheck, 'Consent first', 'Contacts are shared only with permission.'], [Droplet, 'All blood groups', 'Search all eight groups.'], [HeartPulse, 'Urgent requests', 'Post a request in a few minutes.']]
const faqs = [['Who can donate blood?', 'A hospital or blood bank decides after medical screening.'], ['Is BloodUnity a blood bank?', 'No. It only helps donors and patients connect.'], ['Is my number public?', 'No. Only logged-in users can see it, and only with your consent.']]

function Cards({ title, items }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map(([Icon, name, text]) => (
          <div key={name} className="rounded-xl border border-line p-5 shadow-sm">
            <Icon className="text-primary" />
            <h3 className="mt-3">{name}</h3>
            <p className="text-sm text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  const [stats, setStats] = useState(['-', '-', '-', '-'])
  const [requests, setRequests] = useState([])

  useEffect(() => {
    const donors = collection(db, 'donors')
    const reqs = collection(db, 'bloodRequests')
    Promise.all([donors, reqs, query(reqs, where('status', '==', 'Completed')), query(donors, where('available', '==', true))].map(q => getCountFromServer(q)))
      .then(all => setStats(all.map(s => s.data().count))).catch(console.error)
    getDocs(query(reqs, where('status', '==', 'Pending'), limit(3)))
      .then(s => setRequests(s.docs.map(d => ({ id: d.id, ...d.data() })))).catch(console.error)
  }, [])

  return (
    <>
      <section className="relative bg-navy bg-[url('/hero.jpg')] bg-cover bg-position-[center_30%]">
        <div className="absolute inset-0 bg-linear-to-r from-navy/95 via-navy/75 to-navy/20" />
        <div className="relative mx-auto max-w-6xl px-4 py-28">
          <div className="max-w-xl">
            <h1 className="text-4xl text-white! md:text-5xl">Donate Blood, Save Lives.</h1>
            <p className="mt-4 text-white/85">Your one donation can bring hope to someone in need. Connect with blood donors and help save lives.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/donors" className="rounded-lg bg-primary px-5 py-3 font-semibold text-white">Find Blood Donors</Link>
              <Link to="/become-donor" className="rounded-lg border border-white px-5 py-3 font-semibold text-white">Become a Donor</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-10 md:grid-cols-4">
        {['Registered Donors', 'Blood Requests', 'Successful Connections', 'Available Donors'].map((label, i) => (
          <div key={label} className="rounded-xl bg-surface p-5 text-center">
            <p className="text-3xl font-bold text-primary">{stats[i]}</p>
            <p className="text-sm text-muted">{label}</p>
          </div>
        ))}
      </section>

      <Cards title="How It Works" items={steps} />

      <section className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl">Blood Groups</h2>
        <div className="mt-6 grid grid-cols-4 gap-3 md:grid-cols-8">
          {groups.map(g => <Link key={g} to={`/donors?group=${encodeURIComponent(g)}`} className="rounded-lg border border-line py-4 text-center text-xl font-bold text-primary">{g}</Link>)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl">Emergency Blood Requests</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{requests.map(r => <RequestCard key={r.id} request={r} />)}</div>
        {!requests.length && <p className="mt-4 text-muted">No pending requests.</p>}
      </section>

      <Cards title="Why Choose BloodUnity" items={reasons} />

      <section className="bg-surface px-4 py-12 text-center">
        <h2 className="text-2xl">Testimonials</h2>
        <p className="mt-3 text-muted">Real stories from our donors and recipients will appear here.</p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="mb-4 text-2xl">FAQ</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="border-b border-line py-3">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2 text-muted">{a}</p>
          </details>
        ))}
      </section>
    </>
  )
}