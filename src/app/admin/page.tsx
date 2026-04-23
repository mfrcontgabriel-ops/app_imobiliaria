import { createClient } from '@/lib/supabase/server'
import { Property } from '@/lib/types'
import { formatPrice } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'
import { Plus, Home, Pencil } from 'lucide-react'
import DeletePropertyButton from './DeletePropertyButton'

async function getProperties(): Promise<Property[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })
  return (data as Property[]) || []
}

export default async function AdminPage() {
  const properties = await getProperties()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-blue-700 text-white p-2 rounded-xl">
            <Home className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Painel Admin</h1>
            <p className="text-sm text-gray-500">{properties.length} imóve{properties.length !== 1 ? 'is' : 'l'} cadastrado{properties.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-blue-700 px-4 py-2 border border-gray-200 rounded-lg transition-colors"
          >
            Ver site
          </Link>
          <Link
            href="/admin/novo"
            className="flex items-center gap-2 bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors font-medium text-sm"
          >
            <Plus className="w-4 h-4" />
            Novo imóvel
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total', value: properties.length, color: 'blue' },
          { label: 'À Venda', value: properties.filter(p => p.type === 'venda').length, color: 'indigo' },
          { label: 'Aluguel', value: properties.filter(p => p.type === 'aluguel').length, color: 'emerald' },
          { label: 'Destaque', value: properties.filter(p => p.featured).length, color: 'amber' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className={`text-3xl font-bold text-${stat.color}-700`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Properties Table */}
      {properties.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="text-5xl mb-4">🏠</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Nenhum imóvel cadastrado</h3>
          <p className="text-gray-500 mb-6">Comece adicionando seu primeiro imóvel.</p>
          <Link
            href="/admin/novo"
            className="inline-flex items-center gap-2 bg-blue-700 text-white px-5 py-2.5 rounded-lg hover:bg-blue-800 transition-colors font-medium"
          >
            <Plus className="w-4 h-4" />
            Adicionar imóvel
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left text-sm font-medium text-gray-500 px-6 py-4">Imóvel</th>
                  <th className="text-left text-sm font-medium text-gray-500 px-4 py-4 hidden sm:table-cell">Tipo</th>
                  <th className="text-left text-sm font-medium text-gray-500 px-4 py-4 hidden md:table-cell">Cidade</th>
                  <th className="text-left text-sm font-medium text-gray-500 px-4 py-4">Preço</th>
                  <th className="text-right text-sm font-medium text-gray-500 px-6 py-4">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {properties.map(property => (
                  <tr key={property.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          {property.images[0] ? (
                            <Image
                              src={property.images[0]}
                              alt={property.title}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-300">
                              <Home className="w-5 h-5" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 truncate max-w-[180px]">{property.title}</p>
                          {property.featured && (
                            <span className="text-xs text-amber-600 font-medium">★ Destaque</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${property.type === 'venda' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {property.type === 'venda' ? 'Venda' : 'Aluguel'}
                      </span>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell text-sm text-gray-600">{property.city}</td>
                    <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                      {formatPrice(property.price, property.type)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/editar/${property.id}`}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <DeletePropertyButton id={property.id} title={property.title} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
