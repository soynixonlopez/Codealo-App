import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Auth | Codealo',
}

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="min-h-[calc(100vh)] -mt-16 flex items-center justify-center bg-muted/50 p-4">
      <style>{`.site-header{display:none}.site-footer{display:none}`}</style>
      {children}
    </div>
  )
}


