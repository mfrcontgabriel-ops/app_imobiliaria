import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import PropertyCard from '@/components/PropertyCard'
import SearchFilters from '@/components/SearchFilters'
import { Property, PropertyType } from '@/lib/types'

interface PageProps {
  searchParams: Promise<Record<string, string>>
}

async function getProperties(filters: Record<string, string>): Promise<Property[]> {
  const supabase = await createClient()

  let query = supabase
    .from('properties')
    .select('*')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })

  if (filters.type) query = query.eq('type', filters.type)
  if (filters.category) query = query.eq('category', filters.category)
  if (filters.city) query = query.ilike('city', `%${filters.city}%`)
  if (filters.minPrice) query = query.gte('price', Number(filters.minPrice))
  if (filters.maxPrice) query = query.lte('price', Number(filters.maxPrice))
  if (filters.bedrooms) query = query.gte('bedrooms', Number(filters.bedrooms))
  if (filters.q) {
    query = query.or(`title.ilike.%${filters.q}%,description.ilike.%${filters.q}%,city.ilike.%${filters.q}%`)
  }

  const { data } = await query
  return (data as Property[]) || []
}

function EmptyState() {
  return (
    <div className="text-center py-20">
      <div className="text-6xl mb-4">🏠</div>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">Nenhum imóvel encontrado</h3>
      <p className="text-gray-500">Tente ajustar os filtros ou remover alguns critérios.</p>
    </div>
  )
}

export default async function HomePage({ searchParams }: PageProps) {
  const filters = await searchParams
  const properties = await getProperties(filters)

  const activeType = filters.type as PropertyType | undefined
  const title =
    activeType === 'venda'
      ? 'Imóveis à Venda'
      : activeType === 'aluguel'
      ? 'Imóveis para Alugar'
      : 'Todos os Imóveis'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
          Encontre o imóvel <span className="text-blue-700">ideal</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Casas, apartamentos e muito mais. Fale diretamente com o corretor via WhatsApp.
        </p>
      </div>

      {/* Filters */}
      <Suspense>
        <SearchFilters />
      </Suspense>

      {/* Results */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <span className="text-gray-500 text-sm">
            {properties.length} imóv{properties.length !== 1 ? 'eis' : 'el'}
          </span>
        </div>

        {properties.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
