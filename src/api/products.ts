import { apiClient } from './client'
import type { Category, Page, Product } from '../types/api'

export interface SearchParams {
  term?: string
  category?: Category
  page?: number
  size?: number
}

export async function searchProducts(params: SearchParams = {}): Promise<Page<Product>> {
  const { data } = await apiClient.get<Page<Product>>('/products', { params })
  return data
}

export async function getProduct(id: string): Promise<Product> {
  const { data } = await apiClient.get<Product>(`/products/${id}`)
  return data
}
