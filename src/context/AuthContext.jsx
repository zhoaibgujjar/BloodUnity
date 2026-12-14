import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, onSnapshot } from 'firebase/firestore'
import { auth, db } from '../firebase/config'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, profile: null, loading: true })

  useEffect(() => {
    let stopProfile = () => {}
    const stopAuth = onAuthStateChanged(auth, user => {
      stopProfile()
      if (!user) return setState({ user: null, profile: null, loading: false })
      setState({ user, profile: null, loading: true })
      stopProfile = onSnapshot(
        doc(db, 'users', user.uid),
        snap => setState({ user, profile: snap.data() ?? null, loading: false }),
        () => setState({ user, profile: null, loading: false })
      )
    })
    return () => { stopProfile(); stopAuth() }
  }, [])

  const value = { ...state, isAdmin: state.profile?.role === 'admin', logout: () => signOut(auth) }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
