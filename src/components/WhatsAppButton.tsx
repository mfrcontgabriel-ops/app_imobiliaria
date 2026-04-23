'use client'

import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '@/lib/utils'
import { Property } from '@/lib/types'
import { formatPrice } from '@/lib/utils'

interface Props {
  property: Property
  className?: string
  variant?: 'full' | 'floating'
}

export default function WhatsAppButton({ property, className = '', variant = 'full' }: Props) {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ''
  const brokerName = process.env.NEXT_PUBLIC_BROKER_NAME || 'corretor'

  const message = `Olá ${brokerName}! Vi o imóvel "${property.title}" em ${property.city} por ${formatPrice(property.price, property.type)} no seu site e tenho interesse. Poderia me dar mais informações?`

  const url = buildWhatsAppUrl(phone, message)

  if (variant === 'floating') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105 font-semibold ${className}`}
      >
        <MessageCircle className="w-5 h-5" />
        <span>Falar no WhatsApp</span>
      </a>
    )
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:shadow-lg hover:scale-[1.02] ${className}`}
    >
      <MessageCircle className="w-6 h-6" />
      <span>Entrar em contato via WhatsApp</span>
    </a>
  )
}
