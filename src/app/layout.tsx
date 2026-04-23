import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const brokerName = process.env.NEXT_PUBLIC_BROKER_NAME || 'ImobiSite'

export const metadata: Metadata = {
  title: `${brokerName} — Imóveis`,
  description: `Encontre o imóvel ideal com ${brokerName}. Venda e aluguel de casas, apartamentos e mais.`,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
