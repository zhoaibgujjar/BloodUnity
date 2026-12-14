import { Routes, Route, Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import FindDonors from './pages/FindDonors'
import BecomeDonor from './pages/BecomeDonor'
import RequestBlood from './pages/RequestBlood'
import BloodRequests from './pages/BloodRequests'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import UserDashboard from './dashboard/UserDashboard'
import MyProfile from './dashboard/MyProfile'
import MyDonations from './dashboard/MyDonations'
import MyRequests from './dashboard/MyRequests'
import Notifications from './dashboard/Notifications'
import AdminDashboard from './admin/AdminDashboard'
import ManageUsers from './admin/ManageUsers'
import ManageDonors from './admin/ManageDonors'
import ManageRequests from './admin/ManageRequests'

const Panel = ({ admin }) => (
  <div className="panel flex flex-1 flex-col md:flex-row">
    <Sidebar admin={admin} />
    <div className="flex-1 bg-surface p-6"><Outlet /></div>
  </div>
)

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 has-[>.panel]:flex has-[>.panel]:flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donors" element={<FindDonors />} />
          <Route path="/requests" element={<BloodRequests />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/become-donor" element={<BecomeDonor />} />
            <Route path="/request-blood" element={<RequestBlood />} />
            <Route path="/dashboard" element={<Panel />}>
              <Route index element={<UserDashboard />} />
              <Route path="profile" element={<MyProfile />} />
              <Route path="donations" element={<MyDonations />} />
              <Route path="requests" element={<MyRequests />} />
              <Route path="notifications" element={<Notifications />} />
            </Route>
          </Route>
          <Route element={<ProtectedRoute adminOnly />}>
            <Route path="/admin" element={<Panel admin />}>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<ManageUsers />} />
              <Route path="donors" element={<ManageDonors />} />
              <Route path="requests" element={<ManageRequests />} />
            </Route>
          </Route>
        </Routes>
      </main>
      <Footer />
    </div>
  )
}