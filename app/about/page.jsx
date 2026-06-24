import PageHeader from '@/components/PageHeader'
import { Layers3, Route, Sparkles, Wand2 } from 'lucide-react'

export const metadata = {
  title: 'Sobre | SecureForm',
  description: 'Sobre a migração do SecureForm para Next.js.',
}

export default function AboutPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="Sobre o projeto"
        title="React/Vite convertido para Next.js sem ficar preso a uma landing page."
        description="A ideia principal foi preservar o formulário original, melhorar a apresentação e preparar o projeto para crescer com páginas separadas."
      />
      <section className="bg-white px-5 py-20 text-slate-950 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <img
              className="h-[440px] w-full rounded-[2rem] object-cover shadow-soft"
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
              alt="Equipa a planear arquitetura de produto digital"
            />
          </div>
          <div>
            <span className="rounded-full bg-teal-50 px-4 py-2 text-sm font-black text-teal-700">Migração corrigida</span>
            <h2 className="mt-5 text-4xl font-black tracking-tight">O projeto agora tem uma base organizada.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              A versão anterior ficou como tela azul porque era apenas um placeholder. Nesta versão, o layout real foi reconstruído, o formulário original foi preservado e o conteúdo foi distribuído em páginas próprias.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                [Layers3, 'Sem duplicações', 'ZIP limpo, sem node_modules e sem pastas repetidas.'],
                [Route, 'Rotas reais', 'Home, serviços, segurança, sobre e contacto.'],
                [Sparkles, 'Design melhorado', 'Visual mais completo que o template vazio.'],
                [Wand2, 'Pronto para evoluir', 'Base preparada para API, SEO e deploy.'],
              ].map(([Icon, title, text]) => (
                <article key={title} className="rounded-3xl border border-slate-200 p-6">
                  <Icon className="text-teal-700" />
                  <h3 className="mt-4 font-black">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
