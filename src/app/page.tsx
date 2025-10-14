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
    .in('lang', ['html', 'css', 'python'])
    .limit(3)

  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen">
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
            <div className="mb-12 flex items-start justify-between">
              <div>
                <h2 className="text-3xl font-bold">Nuestros Cursos</h2>
                <p className="mt-4 text-muted-foreground">
                  Explora nuestra colección de cursos de programación
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/courses">Ver más cursos →</Link>
              </Button>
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

      {/* Footer ahora global en layout */}
    </div>
  )
}

