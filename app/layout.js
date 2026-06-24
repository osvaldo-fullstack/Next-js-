import '../app/globals.css'

export const metadata = {
  title: 'Turnstile Site',
  description: 'Migrated from React to Next.js'
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  )
}
