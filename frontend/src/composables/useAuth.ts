import { ref } from 'vue'
import { login as loginRequest } from '../api/auth'

const TOKEN_KEY = 'eventflow_token'

const token = ref<string | null>(localStorage.getItem(TOKEN_KEY))

export function useAuth() {
  const isAuthenticated = () => token.value !== null

  async function login(email: string, password: string) {
    const result = await loginRequest({ email, password })
    token.value = result.accessToken
    localStorage.setItem(TOKEN_KEY, result.accessToken)
  }

  function logout() {
    token.value = null
    localStorage.removeItem(TOKEN_KEY)
  }

  return { token, isAuthenticated, login, logout }
}
