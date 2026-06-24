import Link from 'next/link'
import { LockKeyhole, Sparkles } from 'lucide-react'

export default function HeroHome() {
  return (
    <section className="relative flex min-h-[88vh] items-center px-5 pb-16 pt-32 sm:px-8 lg:px-12 mesh-bg">
      <div className="absolute inset-0 opacity-20 grid-bg" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm font-semibold text-teal-200">
            <Sparkles size={16} /> Site migrado corretamente para Next.js
          </span>
          <h1 className="mt-7 max-w-4xl text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
            Formulário seguro, páginas reais e experiência mais profissional.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            O projeto deixou de ser uma landing page única. Agora tem arquitetura Next.js, páginas separadas, navegação real e base preparada para SEO, performance e validação com Cloudflare Turnstile.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="btn-primary">Preencher formulário</Link>
            <Link href="/services" className="btn-secondary">Ver serviços</Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-teal-400/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-soft backdrop-blur">
            <img
              className="h-[420px] w-full rounded-[1.5rem] object-cover"
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80"
              alt="Equipa trabalhando num painel digital seguro"
            />
            <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-slate-950/80 p-5 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-400 text-slate-950"><LockKeyhole /></span>
                <div>
                  <strong className="block">Proteção anti-spam</strong>
                  <p className="text-sm text-slate-300">Componente preparado para Turnstile no Next.js.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
