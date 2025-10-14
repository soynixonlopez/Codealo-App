import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import SiteHeader from '@/components/shared/site-header'
import SiteFooter from '@/components/shared/site-footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Codealo - Plataforma de Cursos',
  description: 'Aprende programación: HTML, CSS, JavaScript, Python, React y React Native',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <SiteHeader />
          <main className="flex-1 pt-16">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}

