import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { HeartPulse, Menu, X, LogOut, LayoutDashboard, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const links = [
  ['/', 'Home'],
  ['/donors', 'Find Donors'],
  ['/become-donor', 'Become a Donor'],
  ['/request-blood', 'Request Blood'],
  ['/requests', 'Blood Requests'],
  ['/about', 'About Us'],
  ['/contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, isAdmin, logout } = useAuth()
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-20 bg-navy text-white">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-3">
        <Link to="/" onClick={close} className="flex items-center gap-2 text-xl font-bold">
          <HeartPulse className="text-primary" /> BloodUnity
        </Link>

        <button className="xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>

        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 xl:flex xl:w-auto xl:flex-row xl:items-center xl:pt-0`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={close}
              className={({ isActive }) => `text-sm ${isActive ? 'underline underline-offset-8' : 'text-white/75 hover:text-white'}`}>
              {label}
            </NavLink>
          ))}

          {user ? (
            <>
              <Link to="/dashboard" onClick={close} className="flex items-center gap-2 text-sm">
                <LayoutDashboard size={18} /> Dashboard
              </Link>
              {isAdmin && (
                <Link to="/admin" onClick={close} className="flex items-center gap-2 text-sm">
                  <ShieldCheck size={18} /> Admin
                </Link>
              )}
              <button onClick={() => { close(); logout() }} className="flex items-center gap-2 text-sm">
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={close} className="text-sm">Login</Link>
              <Link to="/register" onClick={close} className="rounded-lg bg-primary px-4 py-2 text-center text-sm font-semibold">Sign Up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}