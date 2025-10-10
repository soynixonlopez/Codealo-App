import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Code, BookOpen, Rocket, Users } from 'lucide-react'
import { createServerClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createServerClient()
  const { data: courses } = await supabase
    .from('courses')
    .select('*')
    .eq('is_published', true)
    .limit(6)

  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-16 w-full max-w-screen-2xl items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center space-x-2">
              <Code className="h-6 w-6" />
              <span className="text-xl font-bold">Codealo</span>
            </Link>
            <nav className="hidden md:flex gap-6">
              <Link href="#home" className="text-sm font-medium hover:text-primary">
                Home
              </Link>
              <Link href="#courses" className="text-sm font-medium hover:text-primary">
                Courses
              </Link>
              <Link href="#about" className="text-sm font-medium hover:text-primary">
                About Us
              </Link>
              <Link href="#contact" className="text-sm font-medium hover:text-primary">
                Contact
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <Button asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/auth/register">Register</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="py-20 md:py-32">
          <div className="mx-auto w-full max-w-screen-2xl px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                Aprende a <span className="text-primary">programar</span> desde cero
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Cursos interactivos de HTML, CSS, JavaScript, Python, React y React Native.
                Practica en tiempo real y construye proyectos reales.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button size="lg" asChild>
                  <Link href="#courses">Ver Cursos</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/courses">Explorar →</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-muted/50">
          <div className="mx-auto w-full max-w-screen-2xl px-4">
            <div className="grid gap-8 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <BookOpen className="h-10 w-10 text-primary" />
                  <CardTitle>Aprende haciendo</CardTitle>
                  <CardDescription>
                    Práctica con ejercicios interactivos y compila código en tiempo real
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <Rocket className="h-10 w-10 text-primary" />
                  <CardTitle>A tu ritmo</CardTitle>
                  <CardDescription>
                    Avanza a tu propio ritmo, repasa cuando quieras y sin presiones
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <Users className="h-10 w-10 text-primary" />
                  <CardTitle>Progreso guardado</CardTitle>
                  <CardDescription>
                    Registra tu avance, completa lecciones y sigue tu evolución
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="py-20">
          <div className="mx-auto w-full max-w-screen-2xl px-4">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold">Nuestros Cursos</h2>
              <p className="mt-4 text-muted-foreground">
                Explora nuestra colección de cursos de programación
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses?.map((course) => (
                <Card key={course.id} className="overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5" />
                  <CardHeader>
                    <CardTitle>{course.title}</CardTitle>
                    <CardDescription>{course.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full">
                      <Link href={`/course/${course.slug}`}>Ver Curso</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-muted/50">
          <div className="mx-auto w-full max-w-screen-2xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold">Sobre Nosotros</h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Codealo es una plataforma educativa diseñada para hacer la programación accesible
                para todos. Creemos que cualquiera puede aprender a programar con las herramientas
                y el contenido adecuados.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="mx-auto w-full max-w-screen-2xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold">Contáctanos</h2>
              <p className="mt-6 text-lg text-muted-foreground">
                ¿Tienes preguntas? Envíanos un email a{' '}
                <a href="mailto:hello@codealo.com" className="text-primary hover:underline">
                  hello@codealo.com
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="mx-auto w-full max-w-screen-2xl px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 Codealo. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

