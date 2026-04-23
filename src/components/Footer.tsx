import { Home } from 'lucide-react'

export default function Footer() {
  const brokerName = process.env.NEXT_PUBLIC_BROKER_NAME || 'ImobiSite'
  const creci = process.env.NEXT_PUBLIC_BROKER_CRECI || ''

  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Home className="w-5 h-5 text-blue-400" />
            <span>{brokerName}</span>
          </div>
          {creci && <p className="text-sm">{creci}</p>}
          <p className="text-sm">© {new Date().getFullYear()} Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
