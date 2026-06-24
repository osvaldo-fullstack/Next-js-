import { CheckCircle2, Clock3, ShieldCheck } from 'lucide-react'

const items = [
  { icon: ShieldCheck, title: 'Preparado para Turnstile', text: 'Estrutura pronta para validar o token no backend quando avançarmos para produção.' },
  { icon: CheckCircle2, title: 'Validação no Frontend', text: 'Campos obrigatórios, email válido, consentimento e mensagem mínima.' },
  { icon: Clock3, title: 'Estados de Envio', text: 'Loading, erro e sucesso para simular e orientar o fluxo real do formulário.' },
]

export default function SecurityHighlights() {
  return (
    <section className="bg-slate-950 px-5 py-14 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <article key={title} className="card-dark p-7">
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-teal-400/15 text-teal-300">
              <Icon size={26} />
            </div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-3 leading-7 text-slate-400">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
