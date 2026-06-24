import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Serviços' },
  { href: '/security', label: 'Segurança' },
  { href: '/about', label: 'Sobre' },
  { href: '/contact', label: 'Contacto' },
]

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <nav className="container-pad flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-400 text-slate-950 shadow-lg shadow-teal-400/20">
            <ShieldCheck size={24} />
          </span>
          <span>
            <strong className="block text-lg leading-none">SecureForm</strong>
            <small className="text-xs text-slate-400">Next.js + Turnstile</small>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className="hidden rounded-full bg-teal-400 px-5 py-2.5 text-sm font-black text-slate-950 shadow-lg shadow-teal-400/20 transition hover:-translate-y-0.5 hover:bg-teal-300 sm:inline-flex">
          Testar Formulário
        </Link>
      </nav>
    </header>
  )
}
