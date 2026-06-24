import Link from 'next/link'
import { Globe2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-5 py-10 text-slate-400 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Globe2 className="text-teal-300" />
          <span>SecureForm — Site multi-página para teste de formulário seguro.</span>
        </div>
        <div className="flex flex-wrap gap-5 text-sm font-semibold">
          <Link className="text-teal-300" href="/contact">Contacto</Link>
          <Link className="hover:text-white" href="/services">Serviços</Link>
          <Link className="hover:text-white" href="/about">Sobre</Link>
        </div>
      </div>
    </footer>
  )
}
