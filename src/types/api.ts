export type Category = 'ELECTRONICS' | 'ACCESSORIES' | 'FASHION' | 'SPORTS' | 'KIDS' | 'BOOKS'
export type UserRole = 'BUYER' | 'VENDOR' | 'ADMIN'
export type OrderStatus = 'PENDING' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'

export interface AuthResponse {
  userId: string
  name: string
  email: string
  role: UserRole
  accessToken: string
}

export interface Product {
  id: string
  vendorId: string
  name: string
  brand: string
  description: string
  category: Category
  price: number
  discountPercentage: number
  finalPrice: number
  stockQuantity: number
  soldQuantity: number
  imageUrl1: string | null
  imageUrl2: string | null
  imageUrl3: string | null
  imageUrl4: string | null
  active: boolean
  createdAt: string
}

export interface Page<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  first: boolean
  last: boolean
}

export interface CartItem {
  productId: string
  quantity: number
  priceSnapshot: number
  subtotal: number
}

export interface Cart {
  id: string
  userId: string
  items: CartItem[]
  total: number
  totalItems: number
}

export interface OrderItem {
  productId: string
  vendorId: string
  quantity: number
  unitPrice: number
  totalPrice: number
}

export interface Order {
  id: string
  buyerId: string
  status: OrderStatus
  items: OrderItem[]
  totalAmount: number
  createdAt: string
}
