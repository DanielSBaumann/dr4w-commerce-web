import { apiClient } from './client'
import type { Order, Page } from '../types/api'

export async function placeOrder(paymentMethod: string): Promise<Order> {
  const { data } = await apiClient.post<Order>('/orders', { paymentMethod })
  return data
}

export async function getOrder(orderId: string): Promise<Order> {
  const { data } = await apiClient.get<Order>(`/orders/${orderId}`)
  return data
}

export async function listOrders(page = 0): Promise<Page<Order>> {
  const { data } = await apiClient.get<Page<Order>>('/orders', { params: { page, size: 10 } })
  return data
}
