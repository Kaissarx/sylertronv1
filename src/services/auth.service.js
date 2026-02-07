const DEMO = { email: 'admin@admin.com', password: 'admin1234', username: 'Syler' }

export const login = async (email, password) => {
  await new Promise((r) => setTimeout(r, 500))
  if (email === DEMO.email && password === DEMO.password)
    return { success: true, user: { username: DEMO.username, email } }
  return { success: false, error: 'Invalid email or password' }
}

export const logout = async () => {
  await new Promise((r) => setTimeout(r, 300))
  return { success: true }
}

export const authService = { login, logout }
