import PageHeader from '@/components/PageHeader'
import ContactForm from '@/components/ContactForm'

export const metadata = {
  title: 'Contacto | SecureForm',
  description: 'Formulário seguro com Cloudflare Turnstile em Next.js.',
}

export default function ContactPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="Contacto seguro"
        title="Formulário de contacto com validação e Turnstile."
        description="Esta página mantém o formulário principal do projeto original, agora numa rota própria do Next.js."
      />
      <ContactForm />
    </main>
  )
}
