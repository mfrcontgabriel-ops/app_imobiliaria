import Link from 'next/link'
import Image from 'next/image'
import { MapPin, BedDouble, Bath, Car, Maximize2 } from 'lucide-react'
import { Property } from '@/lib/types'
import { formatPrice } from '@/lib/utils'

interface Props {
  property: Property
}

const categoryLabel: Record<string, string> = {
  casa: 'Casa',
  apartamento: 'Apartamento',
  terreno: 'Terreno',
  comercial: 'Comercial',
  chácara: 'Chácara',
}

export default function PropertyCard({ property }: Props) {
  const mainImage = property.images[0] || '/placeholder-property.svg'

  return (
    <Link href={`/imoveis/${property.id}`} className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <Image
          src={mainImage}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${property.type === 'venda' ? 'bg-blue-600' : 'bg-emerald-600'}`}>
            {property.type === 'venda' ? 'Venda' : 'Aluguel'}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-gray-800/70">
            {categoryLabel[property.category] ?? property.category}
          </span>
        </div>
        {property.featured && (
          <div className="absolute top-3 right-3">
            <span className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-amber-500">
              Destaque
            </span>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-gray-900 text-lg leading-tight line-clamp-2 group-hover:text-blue-700 transition-colors">
          {property.title}
        </h3>

        <div className="flex items-center gap-1 mt-2 text-gray-500 text-sm">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{property.neighborhood ? `${property.neighborhood}, ` : ''}{property.city}</span>
        </div>

        <div className="flex flex-wrap gap-3 mt-4 text-gray-600 text-sm">
          {property.area && (
            <div className="flex items-center gap-1">
              <Maximize2 className="w-4 h-4" />
              <span>{property.area} m²</span>
            </div>
          )}
          {property.bedrooms != null && (
            <div className="flex items-center gap-1">
              <BedDouble className="w-4 h-4" />
              <span>{property.bedrooms} {property.bedrooms === 1 ? 'quarto' : 'quartos'}</span>
            </div>
          )}
          {property.bathrooms != null && (
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              <span>{property.bathrooms} {property.bathrooms === 1 ? 'banheiro' : 'banheiros'}</span>
            </div>
          )}
          {property.parking != null && (
            <div className="flex items-center gap-1">
              <Car className="w-4 h-4" />
              <span>{property.parking} vaga{property.parking !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-2xl font-bold text-blue-700">
            {formatPrice(property.price, property.type)}
          </p>
        </div>
      </div>
    </Link>
  )
}
