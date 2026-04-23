'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Home } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const brokerName = process.env.NEXT_PUBLIC_BROKER_NAME || 'ImobiSite'

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-700">
            <Home className="w-6 h-6" />
            <span>{brokerName}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">
              Imóveis
            </Link>
            <Link href="/?type=venda" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">
              Venda
            </Link>
            <Link href="/?type=aluguel" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">
              Aluguel
            </Link>
            <Link
              href="/admin"
              className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors font-medium text-sm"
            >
              Admin
            </Link>
          </nav>

          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-blue-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <Link href="/" onClick={() => setOpen(false)} className="block text-gray-700 font-medium py-2">
            Imóveis
          </Link>
          <Link href="/?type=venda" onClick={() => setOpen(false)} className="block text-gray-700 font-medium py-2">
            Venda
          </Link>
          <Link href="/?type=aluguel" onClick={() => setOpen(false)} className="block text-gray-700 font-medium py-2">
            Aluguel
          </Link>
          <Link href="/admin" onClick={() => setOpen(false)} className="block text-blue-700 font-medium py-2">
            Admin
          </Link>
        </div>
      )}
    </header>
  )
}
