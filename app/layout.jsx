import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'SecureForm | Next.js + Turnstile',
  description: 'Site multi-página em Next.js para formulário seguro com Cloudflare Turnstile.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
