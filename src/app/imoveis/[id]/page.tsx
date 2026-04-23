import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Property } from '@/lib/types'
import { formatPrice } from '@/lib/utils'
import ImageGallery from '@/components/ImageGallery'
import WhatsAppButton from '@/components/WhatsAppButton'
import { MapPin, BedDouble, Bath, Car, Maximize2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ id: string }>
}

async function getProperty(id: string): Promise<Property | null> {
  const supabase = await createClient()
  const { data } = await supabase.from('properties').select('*').eq('id', id).single()
  return data as Property | null
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const property = await getProperty(id)
  if (!property) return { title: 'Imóvel não encontrado' }
  return {
    title: `${property.title} — ${property.city}`,
    description: property.description.slice(0, 160),
  }
}

const categoryLabel: Record<string, string> = {
  casa: 'Casa',
  apartamento: 'Apartamento',
  terreno: 'Terreno',
  comercial: 'Comercial',
  chácara: 'Chácara',
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { id } = await params
  const property = await getProperty(id)

  if (!property) notFound()

  const specs = [
    property.area && { icon: <Maximize2 className="w-5 h-5" />, label: 'Área', value: `${property.area} m²` },
    property.bedrooms != null && { icon: <BedDouble className="w-5 h-5" />, label: 'Quartos', value: property.bedrooms },
    property.bathrooms != null && { icon: <Bath className="w-5 h-5" />, label: 'Banheiros', value: property.bathrooms },
    property.parking != null && { icon: <Car className="w-5 h-5" />, label: 'Vagas', value: property.parking },
  ].filter(Boolean) as { icon: React.ReactNode; label: string; value: string | number }[]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back link */}
      <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-700 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar para listagem</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Gallery */}
        <div className="lg:col-span-2">
          <ImageGallery images={property.images} title={property.title} />
        </div>

        {/* Right: Info */}
        <div className="space-y-6">
          {/* Type + Category badges */}
          <div className="flex gap-2 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${property.type === 'venda' ? 'bg-blue-600' : 'bg-emerald-600'}`}>
              {property.type === 'venda' ? 'Venda' : 'Aluguel'}
            </span>
            <span className="px-3 py-1 rounded-full text-sm font-semibold text-gray-700 bg-gray-100">
              {categoryLabel[property.category] ?? property.category}
            </span>
            {property.featured && (
              <span className="px-3 py-1 rounded-full text-sm font-semibold text-white bg-amber-500">
                Destaque
              </span>
            )}
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">{property.title}</h1>
            <div className="flex items-center gap-1 mt-2 text-gray-500">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span>{property.neighborhood ? `${property.neighborhood}, ` : ''}{property.city}</span>
            </div>
          </div>

          {/* Price */}
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-sm text-blue-600 font-medium mb-1">
              {property.type === 'venda' ? 'Valor de venda' : 'Valor do aluguel'}
            </p>
            <p className="text-3xl font-bold text-blue-700">
              {formatPrice(property.price, property.type)}
            </p>
          </div>

          {/* Specs */}
          {specs.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {specs.map(spec => (
                <div key={spec.label} className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3">
                  <span className="text-gray-500">{spec.icon}</span>
                  <div>
                    <p className="text-xs text-gray-500">{spec.label}</p>
                    <p className="font-semibold text-gray-900">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* WhatsApp CTA */}
          <WhatsAppButton property={property} />

          <p className="text-xs text-gray-400 text-center">
            Ao clicar, você será redirecionado para o WhatsApp do corretor
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="mt-10 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Descrição</h2>
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{property.description}</p>
      </div>

      {/* Floating WhatsApp button (mobile) */}
      <WhatsAppButton property={property} variant="floating" className="lg:hidden" />
    </div>
  )
}
