import Link from 'next/link'
import HeroHome from '@/components/HeroHome'
import SecurityHighlights from '@/components/SecurityHighlights'
import { ArrowRight, FileText, Layers3, LockKeyhole, ShieldCheck } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="page-shell">
      <HeroHome />
      <SecurityHighlights />

      <section className="bg-white px-5 py-20 text-slate-950 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600">Nova arquitetura</span>
              <h2 className="mt-5 text-4xl font-black tracking-tight">Agora o site tem páginas reais.</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Em vez de concentrar tudo numa única landing page, o conteúdo foi separado por intenção: apresentação, serviços, segurança, sobre e contacto.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {[
                ['/', 'Home', 'Entrada institucional mais limpa, sem excesso de secções.'],
                ['/services', 'Serviços', 'Página própria para explicar o que o sistema oferece.'],
                ['/security', 'Segurança', 'Página focada em Turnstile, validação e proteção.'],
                ['/contact', 'Contacto', 'Formulário original preservado e melhor organizado.'],
              ].map(([href, title, text]) => (
                <Link key={href} href={href} className="rounded-3xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-teal-400 hover:shadow-soft">
                  <h3 className="text-xl font-black">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-black text-teal-700">Abrir <ArrowRight size={16} /></span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              [Layers3, 'Next.js App Router', 'Rotas por pasta e estrutura preparada para SEO.'],
              [FileText, 'Formulário preservado', 'Validação e fluxo visual do projeto original mantidos.'],
              [LockKeyhole, 'Turnstile pronto', 'Widget mantido no lado cliente para funcionar no browser.'],
              [ShieldCheck, 'Design melhorado', 'Visual mais profissional sem voltar para tela azul básica.'],
            ].map(([Icon, title, text]) => (
              <article key={title}>
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-teal-400 text-slate-950"><Icon /></div>
                <h3 className="font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
