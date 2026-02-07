import { useState } from 'react'
import { AuthContext } from './AuthContext'
import { authService } from '../services/auth.service'

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState(null)

  const login = async (email, password) => {
    const result = await authService.login(email, password)
    if (result.success) {
      setIsAuthenticated(true)
      setUsername(result.user.username)
      return { success: true }
    }
    return { success: false, error: result.error }
  }

  const logout = async () => {
    await authService.logout()
    setIsAuthenticated(false)
    setUsername(null)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
