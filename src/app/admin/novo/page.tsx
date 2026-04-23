import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import PropertyForm from '@/components/PropertyForm'

export default function NewPropertyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/admin" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-700 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Voltar ao painel
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-8">Novo imóvel</h1>

      <PropertyForm />
    </div>
  )
}
