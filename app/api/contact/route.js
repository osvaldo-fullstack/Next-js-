import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const body = await request.json()
    const token = body?.turnstileToken
    const secretKey = process.env.TURNSTILE_SECRET_KEY

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Token do Cloudflare Turnstile não recebido.' },
        { status: 400 }
      )
    }

    if (!secretKey || secretKey === 'COLOQUE_AQUI_A_SECRET_KEY_DO_CLOUDFLARE') {
      return NextResponse.json({
        success: true,
        mode: 'local-demo',
        message: 'Token recebido. Validação server-side ainda está em modo local porque falta configurar TURNSTILE_SECRET_KEY.',
      })
    }

    const formData = new FormData()
    formData.append('secret', secretKey)
    formData.append('response', token)

    const cfResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    })

    const verification = await cfResponse.json()

    if (!verification.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'A validação do Cloudflare Turnstile falhou.',
          errors: verification['error-codes'] || [],
        },
        { status: 403 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Formulário validado com sucesso pelo Cloudflare Turnstile.',
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Erro interno ao processar o formulário.' },
      { status: 500 }
    )
  }
}
