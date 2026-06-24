import PageHeader from '@/components/PageHeader'
import { DatabaseZap, KeyRound, LockKeyhole, ServerCog, ShieldCheck, UserCheck } from 'lucide-react'

export const metadata = {
  title: 'Segurança | SecureForm',
  description: 'Página sobre segurança, validação e Cloudflare Turnstile.',
}

const steps = [
  ['1', 'Gerar Site Key', 'Criar o widget Turnstile no painel da Cloudflare.'],
  ['2', 'Renderizar no Cliente', 'Carregar o script e mostrar o desafio no formulário.'],
  ['3', 'Validar no Servidor', 'Enviar o token para uma API route e confirmar com a Cloudflare.'],
]

export default function SecurityPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="Segurança"
        title="Proteção contra spam com validação progressiva."
        description="O Turnstile foi mantido no formulário e a estrutura está preparada para a próxima etapa: validação server-side em API route."
      />
      <section className="bg-white px-5 py-20 text-slate-950 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft">
            <div className="mb-6 grid h-16 w-16 place-items-center rounded-3xl bg-teal-400 text-slate-950">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-3xl font-black">Estado atual</h2>
            <p className="mt-4 leading-7 text-slate-300">
              A página de contacto já carrega o widget do Turnstile no cliente. Para produção real, ainda é recomendado validar o token no backend antes de aceitar o envio.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              [LockKeyhole, 'Widget no Frontend', 'Mostra o desafio e gera token para a submissão.'],
              [ServerCog, 'API Route', 'Próxima etapa para validar o token fora do browser.'],
              [DatabaseZap, 'Submissão Segura', 'Depois da validação, o envio pode ir para email, CRM ou base de dados.'],
              [UserCheck, 'Melhor UX', 'Proteção sem CAPTCHA pesado e sem atrito desnecessário.'],
              [KeyRound, 'Site Key', 'A chave pública fica no frontend; a secret key fica no servidor.'],
            ].map(([Icon, title, text]) => (
              <article key={title} className="rounded-3xl border border-slate-200 p-6 shadow-sm">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon /></div>
                <h3 className="text-lg font-black">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl">
          <h2 className="text-4xl font-black tracking-tight">Como ligar corretamente depois</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map(([step, title, text]) => (
              <article key={step} className="rounded-3xl border border-slate-200 p-7 shadow-sm">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-lg font-black text-white">{step}</span>
                <h3 className="mt-6 text-xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
