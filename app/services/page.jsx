import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import { CheckCircle2, Code2, FileCheck2, LayoutDashboard, ShieldCheck, Workflow } from 'lucide-react'

export const metadata = {
  title: 'Serviços | SecureForm',
  description: 'Serviços e capacidades do site SecureForm em Next.js.',
}

const services = [
  { icon: LayoutDashboard, title: 'Interface de Formulário', text: 'Experiência visual moderna, clara e orientada ao preenchimento rápido.' },
  { icon: ShieldCheck, title: 'Proteção Anti-spam', text: 'Estrutura preparada para Cloudflare Turnstile e validação segura.' },
  { icon: Workflow, title: 'Fluxo de Submissão', text: 'Estados de erro, loading e sucesso para orientar o utilizador.' },
  { icon: FileCheck2, title: 'Validação de Dados', text: 'Campos obrigatórios, email válido, mensagem mínima e consentimento.' },
  { icon: Code2, title: 'Base Next.js', text: 'Projeto reorganizado para páginas reais, SEO e manutenção futura.' },
  { icon: CheckCircle2, title: 'Preparado para Produção', text: 'Base limpa, sem duplicações e com comandos npm tradicionais.' },
]

export default function ServicesPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="Serviços"
        title="O projeto deixou de ser uma landing page única."
        description="Agora os serviços e recursos ficam numa página própria, com conteúdo organizado e pronto para crescer sem poluir a Home."
      />
      <section className="bg-white px-5 py-20 text-slate-950 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-teal-400 hover:shadow-soft">
              <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-slate-950 text-teal-300">
                <Icon size={26} />
              </div>
              <h2 className="text-xl font-black">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-7xl rounded-[2rem] bg-slate-950 p-8 text-white md:p-10">
          <h2 className="text-3xl font-black">Pronto para avançar?</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-300">A próxima evolução natural é ligar a submissão do formulário a uma API route real e validar o token Turnstile no servidor.</p>
          <Link href="/contact" className="mt-7 inline-flex rounded-full bg-teal-400 px-7 py-4 font-black text-slate-950 transition hover:-translate-y-1 hover:bg-teal-300">Testar formulário</Link>
        </div>
      </section>
    </main>
  )
}
