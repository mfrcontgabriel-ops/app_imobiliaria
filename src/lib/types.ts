export type PropertyType = 'venda' | 'aluguel'
export type PropertyCategory = 'casa' | 'apartamento' | 'terreno' | 'comercial' | 'chácara'

export interface Property {
  id: string
  title: string
  description: string
  price: number
  type: PropertyType
  category: PropertyCategory
  city: string
  neighborhood: string
  area: number | null
  bedrooms: number | null
  bathrooms: number | null
  parking: number | null
  featured: boolean
  images: string[]
  created_at: string
  updated_at: string
}

export interface PropertyFilters {
  type?: PropertyType | ''
  category?: PropertyCategory | ''
  city?: string
  minPrice?: number | ''
  maxPrice?: number | ''
  bedrooms?: number | ''
}
