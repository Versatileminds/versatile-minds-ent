export interface Product {
  id: string
  title: string
  artist?: string
  price: number
  type: 'digital download' | 'bundle'
  preorder: boolean
  shopifyHandle?: string
}

export const musicProducts: Product[] = [
  { id: 'alb-1', title: 'Southern Mindset', artist: 'Mr. Versatile', price: 9.99, type: 'digital download', preorder: false },
  { id: 'alb-2', title: 'Soul Sessions', artist: 'S.Dot', price: 8.99, type: 'digital download', preorder: false },
  { id: 'alb-3', title: 'No Filter', artist: 'ATF', price: 9.99, type: 'digital download', preorder: true },
  { id: 'alb-4', title: 'VME Bundle', artist: 'All Artists', price: 19.99, type: 'bundle', preorder: false },
]

export interface MerchProduct {
  id: string
  title: string
  price: number
  colors: string[]
  sizes: string[]
  preorder: boolean
  fromShopify?: boolean
  image?: string
}

export const merchProducts: MerchProduct[] = [
  { id: 'tee', title: 'VME Logo Tee', price: 29.99, colors: ['Black', 'Red', 'White'], sizes: ['S', 'M', 'L', 'XL'], preorder: false },
  { id: 'hoodie', title: 'Artist Hoodie', price: 54.99, colors: ['Black', 'Charcoal'], sizes: ['M', 'L', 'XL', 'XXL'], preorder: true },
  { id: 'cap', title: 'Snapback Cap', price: 24.99, colors: ['Black', 'Red'], sizes: ['One size'], preorder: false },
  { id: 'bundle', title: 'Album + Tee Bundle', price: 64.99, colors: ['Black'], sizes: ['S', 'M', 'L', 'XL'], preorder: false },
]
