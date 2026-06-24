'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertCircle,
  Building2,
  FileText,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  requestType: 'Teste de Segurança',
  priority: 'Normal',
  message: '',
  consent: false,
}

function Field({ label, error, icon: Icon, children }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">
        {Icon && <Icon size={16} />} {label}
      </span>
      {children}
      {error && <span className="mt-2 flex items-center gap-1 text-sm font-semibold text-red-600"><AlertCircle size={14} /> {error}</span>}
    </label>
  )
}

function TurnstileWidget({ token, error, onVerify }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const containerRef = useRef(null)
  const widgetIdRef = useRef(null)
  const [widgetStatus, setWidgetStatus] = useState(
    siteKey
      ? 'A carregar script do Cloudflare...'
      : 'Chave pública do Turnstile não configurada. Verifique o ficheiro .env.local.'
  )

  useEffect(() => {
    let cancelled = false

    if (!siteKey) return

    function renderWidget() {
      if (cancelled || !containerRef.current || !window.turnstile) return

      containerRef.current.innerHTML = ''
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: 'light',
        appearance: 'always',
        callback: (generatedToken) => {
          onVerify(generatedToken)
          setWidgetStatus('Verificação concluída. Token gerado no frontend.')
        },
        'expired-callback': () => {
          onVerify('')
          setWidgetStatus('A verificação expirou. Faça novamente.')
        },
        'error-callback': () => {
          onVerify('')
          setWidgetStatus('Erro ao carregar o Turnstile. Verifique internet, bloqueadores ou domínio.')
        },
      })

      setWidgetStatus('Widget carregado. Complete a verificação para enviar.')
    }

    if (window.turnstile) {
      renderWidget()
      return () => {
        cancelled = true
        if (window.turnstile && widgetIdRef.current) window.turnstile.remove(widgetIdRef.current)
      }
    }

    const existingScript = document.querySelector('script[data-turnstile-script="true"]')
    const script = existingScript || document.createElement('script')

    function handleLoad() {
      setWidgetStatus('Script carregado. A renderizar widget...')
      renderWidget()
    }

    function handleError() {
      setWidgetStatus('Não foi possível carregar o script do Cloudflare Turnstile.')
    }

    if (!existingScript) {
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.dataset.turnstileScript = 'true'
      document.head.appendChild(script)
    }

    script.addEventListener('load', handleLoad)
    script.addEventListener('error', handleError)

    return () => {
      cancelled = true
      script.removeEventListener('load', handleLoad)
      script.removeEventListener('error', handleError)
      if (window.turnstile && widgetIdRef.current) window.turnstile.remove(widgetIdRef.current)
    }
  }, [onVerify, siteKey])

  return (
    <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-5 text-slate-800">
      <div className="mb-4 flex items-start gap-3">
        <ShieldCheck className="mt-1 shrink-0 text-teal-600" />
        <div>
          <strong>Cloudflare Turnstile ativo</strong>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            Esta verificação usa a Site Key real configurada no .env.local. A mensagem de teste só aparece quando se usa uma chave de teste da Cloudflare.
          </p>
        </div>
      </div>
      {siteKey ? (
        <div ref={containerRef} className="min-h-[78px]" />
      ) : (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold text-amber-800">
          Configure NEXT_PUBLIC_TURNSTILE_SITE_KEY no ficheiro .env.local para carregar o widget real.
        </div>
      )}
      <p className={`mt-3 rounded-2xl px-4 py-3 text-sm font-semibold ${token ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
        Status: {widgetStatus}
      </p>
      {error && <p className="mt-2 flex items-center gap-2 text-sm font-bold text-red-600"><AlertCircle size={15} /> {error}</p>}
    </div>
  )
}

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [turnstileToken, setTurnstileToken] = useState('')

  const completion = useMemo(() => {
    const required = ['name', 'email', 'subject', 'message']
    const filled = required.filter((key) => String(formData[key]).trim().length > 0).length
    return Math.round((filled / required.length) * 100)
  }, [formData])

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setFormData((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function validate() {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Informe o seu nome.'
    if (!formData.email.trim()) nextErrors.email = 'Informe o seu email.'
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Informe um email válido.'
    if (!formData.subject.trim()) nextErrors.subject = 'Informe o assunto.'
    if (formData.message.trim().length < 20) nextErrors.message = 'A mensagem deve ter pelo menos 20 caracteres.'
    if (!turnstileToken) nextErrors.turnstile = 'Complete a verificação Cloudflare Turnstile antes de enviar.'
    if (!formData.consent) nextErrors.consent = 'Confirme que aceita o tratamento dos dados para este teste.'
    return nextErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      return
    }

    try {
      setStatus('loading')
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, turnstileToken }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        setErrors((current) => ({
          ...current,
          turnstile: result.message || 'Não foi possível validar o Turnstile.',
        }))
        setStatus('error')
        return
      }

      setStatus('success')
      setFormData(initialForm)
      setTurnstileToken('')

      if (window.turnstile) {
        window.turnstile.reset()
      }
    } catch (error) {
      setErrors((current) => ({
        ...current,
        turnstile: 'Erro ao comunicar com a API do formulário.',
      }))
      setStatus('error')
    }
  }

  return (
    <section className="relative bg-slate-50 px-5 py-20 text-slate-950 sm:px-8 lg:px-12">
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <aside className="sticky top-28 rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft">
          <img
            className="mb-7 h-56 w-full rounded-3xl object-cover"
            src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1100&q=80"
            alt="Pessoa preenchendo formulário seguro no computador"
          />
          <span className="rounded-full bg-teal-400/15 px-4 py-2 text-sm font-semibold text-teal-200">Formulário principal</span>
          <h2 className="mt-5 text-3xl font-black">Envie uma solicitação de teste</h2>
          <p className="mt-4 leading-7 text-slate-300">
            O formulário original foi mantido, mas agora está dentro de uma página real do Next.js, com melhor organização e navegação própria.
          </p>
          <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-slate-300">Campos principais preenchidos</span>
              <strong className="text-teal-300">{completion}%</strong>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-teal-400 transition-all" style={{ width: `${completion}%` }} />
            </div>
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:p-8 lg:p-10">
          <div className="mb-8 flex items-start justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-slate-950">Formulário de contacto seguro</h2>
              <p className="mt-2 text-slate-500">Preencha os dados para simular uma submissão protegida.</p>
            </div>
            <span className="hidden rounded-2xl bg-teal-50 px-4 py-3 text-sm font-bold text-teal-700 sm:inline-flex">Demo</span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Nome completo" error={errors.name} icon={User}>
              <input className="input-field" name="name" value={formData.name} onChange={handleChange} placeholder="Ex: Osvaldo Manuel" />
            </Field>
            <Field label="Email" error={errors.email} icon={Mail}>
              <input className="input-field" name="email" value={formData.email} onChange={handleChange} placeholder="exemplo@email.com" />
            </Field>
            <Field label="Telefone" icon={Phone}>
              <input className="input-field" name="phone" value={formData.phone} onChange={handleChange} placeholder="+258 84 000 0000" />
            </Field>
            <Field label="Empresa / Organização" icon={Building2}>
              <input className="input-field" name="company" value={formData.company} onChange={handleChange} placeholder="Nome da empresa" />
            </Field>
            <Field label="Tipo de pedido" icon={FileText}>
              <select className="input-field" name="requestType" value={formData.requestType} onChange={handleChange}>
                <option>Teste de Segurança</option>
                <option>Contacto Comercial</option>
                <option>Suporte Técnico</option>
                <option>Pedido de Demonstração</option>
              </select>
            </Field>
            <Field label="Prioridade" icon={AlertCircle}>
              <select className="input-field" name="priority" value={formData.priority} onChange={handleChange}>
                <option>Baixa</option>
                <option>Normal</option>
                <option>Alta</option>
              </select>
            </Field>
          </div>

          <div className="mt-5">
            <Field label="Assunto" error={errors.subject} icon={MessageSquare}>
              <input className="input-field" name="subject" value={formData.subject} onChange={handleChange} placeholder="Assunto do pedido" />
            </Field>
          </div>
          <div className="mt-5">
            <Field label="Mensagem" error={errors.message} icon={MessageSquare}>
              <textarea className="input-field min-h-36 resize-y" name="message" value={formData.message} onChange={handleChange} placeholder="Escreva uma mensagem com pelo menos 20 caracteres..." />
            </Field>
          </div>

          <TurnstileWidget token={turnstileToken} error={errors.turnstile} onVerify={setTurnstileToken} />

          <label className="mt-6 flex items-start gap-3 text-sm font-medium text-slate-600">
            <input className="mt-1 h-5 w-5 rounded border-slate-300 text-teal-600 focus:ring-teal-500" type="checkbox" name="consent" checked={formData.consent} onChange={handleChange} />
            <span>Aceito que os meus dados sejam usados apenas para este teste de formulário.</span>
          </label>
          {errors.consent && <p className="mt-2 text-sm font-semibold text-red-600">{errors.consent}</p>}

          <button disabled={status === 'loading'} className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-950 px-7 py-4 text-base font-black text-white shadow-xl shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70" type="submit">
            {status === 'loading' ? 'A enviar...' : 'Enviar formulário'} <Send size={18} />
          </button>

          {status === 'success' && <p className="mt-5 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700">Formulário validado e enviado com sucesso.</p>}
          {status === 'error' && <p className="mt-5 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">Verifique os campos destacados antes de enviar.</p>}
        </form>
      </div>
    </section>
  )
}
