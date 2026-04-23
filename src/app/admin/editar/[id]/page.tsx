import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { Property } from '@/lib/types'
import PropertyForm from '@/components/PropertyForm'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function EditPropertyPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase.from('properties').select('*').eq('id', id).single()
  const property = data as Property | null

  if (!property) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/admin" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-700 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Voltar ao painel
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-8">Editar imóvel</h1>

      <PropertyForm property={property} />
    </div>
  )
}
