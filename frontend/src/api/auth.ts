import { apiGet, apiPost } from './client'

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResult {
  accessToken: string
}

export interface CurrentAdmin {
  id: number
  email: string
}

export function login(payload: LoginPayload) {
  return apiPost<LoginResult>('/auth/login', payload)
}

export function fetchMe() {
  return apiGet<CurrentAdmin>('/auth/me')
}
