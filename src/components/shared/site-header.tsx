import Link from 'next/link'
import { Code } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createServerClient } from '@/lib/supabase/server'
import { UserMenu } from './user-menu'
import MobilePublicNav from './mobile-public-nav'

export default async function SiteHeader() {
  const supabase = await createServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  let displayName: string | null = null
  let avatarUrl: string | null = null

  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name, avatar_url')
      .eq('id', user.id)
      .single()
    displayName = profile?.full_name ?? user.user_metadata?.full_name ?? user.email ?? null
    avatarUrl = profile?.avatar_url ?? (user.user_metadata?.avatar_url as string | null) ?? null
  }

  return (
    <header className="site-header fixed top-0 inset-x-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto grid h-16 w-full max-w-screen-2xl grid-cols-[1fr_auto_1fr] items-center px-4">
        <div className="flex items-center gap-2 justify-start">
          <Link href="/" className="flex items-center space-x-2" aria-label="Ir al inicio">
            <Code className="h-6 w-6" />
            <span className="text-xl font-bold">Codealo</span>
          </Link>
          {!user && <MobilePublicNav />}
        </div>
        {/* Centro: navegación pública centrada */}
        <div className="hidden md:flex items-center justify-center">
          {!user && (
            <nav className="flex gap-6" aria-label="Navegación principal">
              <Link href="/#home" className="text-sm font-medium hover:text-primary">
                Home
              </Link>
              <Link href="/#courses" className="text-sm font-medium hover:text-primary">
                Courses
              </Link>
              <Link href="/#about" className="text-sm font-medium hover:text-primary">
                About Us
              </Link>
              <Link href="/#contact" className="text-sm font-medium hover:text-primary">
                Contact
              </Link>
            </nav>
          )}
        </div>
        <div className="flex items-center gap-4 justify-end">
          {user ? (
            <UserMenu displayName={displayName ?? ''} avatarUrl={avatarUrl} email={user.email} />
          ) : (
            <>
              <div className="hidden md:flex items-center gap-2">
                <Button variant="ghost" asChild>
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/auth/register">Register</Link>
                </Button>
              </div>
              <div className="md:hidden">
                <MobilePublicNav includeAuthLinks />
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}


