# SecureForm Next.js

Projeto migrado para Next.js App Router, com páginas reais e formulário protegido por Cloudflare Turnstile.

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra:

```text
http://localhost:3000
```

## Cloudflare Turnstile

O widget usa a variável:

```text
NEXT_PUBLIC_TURNSTILE_SITE_KEY
```

A mensagem **"For testing only. If seen, report to site owner"** aparece quando o site usa uma Site Key de teste da Cloudflare, como `3x00000000000000000000FF`.

Nesta versão, essa chave de teste foi removida. O projeto agora usa a chave real configurada em `.env.local`.

Para funcionar em produção, no painel do Cloudflare Turnstile, adicione o domínio onde o site estiver hospedado, por exemplo:

```text
localhost
seu-projeto.vercel.app
seu-projeto.pages.dev
seudominio.com
www.seudominio.com
```

Se abrir pelo IP da rede, por exemplo `192.168.0.101`, também precisa adicionar esse hostname no widget; caso contrário, o Turnstile pode bloquear.

## Validação server-side

A API `/api/contact` já está criada.

Para validação real no servidor, configure também:

```text
TURNSTILE_SECRET_KEY
```

No Cloudflare Turnstile, copie a Secret Key do mesmo widget e coloque na variável de ambiente local e no host de produção.
