import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { auth, googleProvider } from '../firebase'

// this is the "box" that holds the logged in user so any component can read it
const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  // the logged in user, or null if nobody is logged in
  const [user, setUser] = useState(null)
  // true until firebase tells us if someone is already logged in
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // firebase calls this when the page loads and every time someone logs in or out
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    // stops listening when the provider is removed
    return unsubscribe
  }, [])

  // opens the google popup
  const loginWithGoogle = () => signInWithPopup(auth, googleProvider)

  // logs out
  const logout = () => signOut(auth)

  return (
    <AuthContext.Provider value={{ user, loading, loginWithGoogle, logout }}>
      {/* wait for firebase to answer first, so a logged in user doesn't see the logged out ui for a split second */}
      {!loading && children}
    </AuthContext.Provider>
  )
}

// shortcut so components can just write: const { user } = useAuth()
export const useAuth = () => useContext(AuthContext)