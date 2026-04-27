import { apiClient } from './client'
import type { AuthResponse } from '../types/api'

export interface RegisterPayload {
  name: string
  email: string
  password: string
  role: 'BUYER' | 'VENDOR'
}

export interface LoginPayload {
  email: string
  password: string
}

export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/register', payload)
  return data
}

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', payload)
  return data
}
