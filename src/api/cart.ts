import { apiClient } from './client'
import type { Cart } from '../types/api'

export async function getCart(): Promise<Cart> {
  const { data } = await apiClient.get<Cart>('/cart')
  return data
}

export async function addToCart(productId: string, quantity: number): Promise<Cart> {
  const { data } = await apiClient.post<Cart>('/cart/items', { productId, quantity })
  return data
}

export async function removeFromCart(productId: string): Promise<Cart> {
  const { data } = await apiClient.delete<Cart>(`/cart/items/${productId}`)
  return data
}
