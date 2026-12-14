import { NavLink } from 'react-router-dom'

export default function Sidebar({ admin }) {
  const links = admin
    ? [['/admin', 'Statistics'], ['/admin/users', 'Users'], ['/admin/donors', 'Donors'], ['/admin/requests', 'Requests']]
    : [['/dashboard', 'Overview'], ['/dashboard/profile', 'My Profile'], ['/dashboard/donations', 'My Donations'], ['/dashboard/requests', 'My Requests'], ['/dashboard/notifications', 'Notifications']]
  return (
    <aside className="flex gap-2 overflow-x-auto bg-navy p-3 text-white md:w-56 md:flex-col">
      {links.map(([to, label]) => (
        <NavLink key={to} to={to} end className={({ isActive }) => `whitespace-nowrap rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-primary' : ''}`}>{label}</NavLink>
      ))}
    </aside>
  )
}