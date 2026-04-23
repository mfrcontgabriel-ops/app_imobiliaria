'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Property } from '@/lib/types'
import { Upload, X, Loader2, GripVertical } from 'lucide-react'

interface Props {
  property?: Property
}

const defaultForm = {
  title: '',
  description: '',
  price: '',
  type: 'venda' as 'venda' | 'aluguel',
  category: 'casa' as Property['category'],
  city: '',
  neighborhood: '',
  area: '',
  bedrooms: '',
  bathrooms: '',
  parking: '',
  featured: false,
}

export default function PropertyForm({ property }: Props) {
  const router = useRouter()
  const fileRef = useRef<HTMLInputElement>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [images, setImages] = useState<string[]>(property?.images || [])
  const [uploading, setUploading] = useState(false)

  const [form, setForm] = useState(
    property
      ? {
          title: property.title,
          description: property.description,
          price: String(property.price),
          type: property.type,
          category: property.category,
          city: property.city,
          neighborhood: property.neighborhood,
          area: property.area ? String(property.area) : '',
          bedrooms: property.bedrooms != null ? String(property.bedrooms) : '',
          bathrooms: property.bathrooms != null ? String(property.bathrooms) : '',
          parking: property.parking != null ? String(property.parking) : '',
          featured: property.featured,
        }
      : defaultForm
  )

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  async function uploadImages(files: FileList) {
    setUploading(true)
    const supabase = createClient()
    const uploaded: string[] = []

    for (const file of Array.from(files)) {
      const ext = file.name.split('.').pop()
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
      const { error } = await supabase.storage.from('property-images').upload(path, file)
      if (!error) {
        const { data } = supabase.storage.from('property-images').getPublicUrl(path)
        uploaded.push(data.publicUrl)
      }
    }

    setImages(prev => [...prev, ...uploaded])
    setUploading(false)
  }

  function removeImage(url: string) {
    setImages(prev => prev.filter(i => i !== url))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)

    const payload = {
      title: form.title,
      description: form.description,
      price: Number(form.price),
      type: form.type,
      category: form.category,
      city: form.city,
      neighborhood: form.neighborhood,
      area: form.area ? Number(form.area) : null,
      bedrooms: form.bedrooms !== '' ? Number(form.bedrooms) : null,
      bathrooms: form.bathrooms !== '' ? Number(form.bathrooms) : null,
      parking: form.parking !== '' ? Number(form.parking) : null,
      featured: form.featured,
      images,
    }

    const supabase = createClient()

    if (property) {
      const { error } = await supabase.from('properties').update(payload).eq('id', property.id)
      if (error) { setError(error.message); setSaving(false); return }
    } else {
      const { error } = await supabase.from('properties').insert(payload)
      if (error) { setError(error.message); setSaving(false); return }
    }

    router.push('/admin')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">{error}</div>
      )}

      {/* Basic info */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        <h2 className="font-semibold text-gray-900 text-lg">Informações básicas</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Título *</label>
          <input
            required
            value={form.title}
            onChange={e => set('title', e.target.value)}
            placeholder="Ex: Casa com 3 quartos em Alphaville"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo *</label>
            <select
              value={form.type}
              onChange={e => set('type', e.target.value as 'venda' | 'aluguel')}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 bg-white"
            >
              <option value="venda">Venda</option>
              <option value="aluguel">Aluguel</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Categoria *</label>
            <select
              value={form.category}
              onChange={e => set('category', e.target.value as Property['category'])}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 bg-white"
            >
              <option value="casa">Casa</option>
              <option value="apartamento">Apartamento</option>
              <option value="terreno">Terreno</option>
              <option value="comercial">Comercial</option>
              <option value="chácara">Chácara</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Preço (R$) *</label>
          <input
            required
            type="number"
            min="0"
            value={form.price}
            onChange={e => set('price', e.target.value)}
            placeholder="350000"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            id="featured"
            type="checkbox"
            checked={form.featured}
            onChange={e => set('featured', e.target.checked)}
            className="w-4 h-4 rounded text-blue-600"
          />
          <label htmlFor="featured" className="text-sm font-medium text-gray-700">
            Marcar como destaque
          </label>
        </div>
      </section>

      {/* Location */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        <h2 className="font-semibold text-gray-900 text-lg">Localização</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cidade *</label>
            <input
              required
              value={form.city}
              onChange={e => set('city', e.target.value)}
              placeholder="São Paulo"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bairro</label>
            <input
              value={form.neighborhood}
              onChange={e => set('neighborhood', e.target.value)}
              placeholder="Moema"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            />
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        <h2 className="font-semibold text-gray-900 text-lg">Características</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { key: 'area', label: 'Área (m²)', placeholder: '120' },
            { key: 'bedrooms', label: 'Quartos', placeholder: '3' },
            { key: 'bathrooms', label: 'Banheiros', placeholder: '2' },
            { key: 'parking', label: 'Vagas', placeholder: '2' },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input
                type="number"
                min="0"
                value={form[key as keyof typeof form] as string}
                onChange={e => set(key as keyof typeof form, e.target.value as never)}
                placeholder={placeholder}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Description */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900 text-lg">Descrição</h2>
        <textarea
          required
          rows={5}
          value={form.description}
          onChange={e => set('description', e.target.value)}
          placeholder="Descreva o imóvel em detalhes..."
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 resize-none"
        />
      </section>

      {/* Images */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900 text-lg">Fotos</h2>

        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
        >
          {uploading ? (
            <Loader2 className="w-8 h-8 mx-auto text-blue-500 animate-spin" />
          ) : (
            <>
              <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
              <p className="text-gray-600 font-medium">Clique para enviar fotos</p>
              <p className="text-gray-400 text-sm mt-1">JPG, PNG, WEBP até 10MB cada</p>
            </>
          )}
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={e => e.target.files && uploadImages(e.target.files)}
        />

        {images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {images.map((url, i) => (
              <div key={url} className="relative group aspect-square rounded-xl overflow-hidden bg-gray-100">
                <Image src={url} alt={`Foto ${i + 1}`} fill className="object-cover" sizes="120px" />
                {i === 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-blue-600/80 text-white text-xs text-center py-0.5">
                    Principal
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(url)}
                  className="absolute top-1.5 right-1.5 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
        {images.length > 0 && (
          <p className="text-xs text-gray-400">A primeira foto será usada como imagem principal.</p>
        )}
      </section>

      {/* Submit */}
      <div className="flex gap-3 justify-end">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors font-medium"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 bg-blue-700 text-white px-8 py-2.5 rounded-xl hover:bg-blue-800 transition-colors font-medium disabled:opacity-60"
        >
          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
          {property ? 'Salvar alterações' : 'Cadastrar imóvel'}
        </button>
      </div>
    </form>
  )
}
