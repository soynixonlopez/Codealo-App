import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { createServerClient, getUser } from '@/lib/supabase/server'
import { logout } from '@/actions/auth/auth-actions'
import { Calendar, BookOpen, Award, Code } from 'lucide-react'

export default async function DashboardPage() {
  const user = await getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const supabase = await createServerClient()

  // Obtener días de uso
  const { data: usageDays } = await supabase
    .from('usage_days')
    .select('*')
    .eq('user_id', user.id)
    .single()

  // Obtener cursos inscritos
  const { data: enrollments } = await supabase
    .from('enrollments')
    .select(
      `
      *,
      courses (*)
    `
    )
    .eq('user_id', user.id)

  // Obtener progreso total
  const { data: progress } = await supabase
    .from('progress')
    .select('*')
    .eq('user_id', user.id)

  const completedLessons = progress?.filter((p) => p.status === 'completed').length || 0
  const totalLessons = progress?.length || 0
  const activeCourses = enrollments?.length || 0

  return (
    <div className="min-h-screen bg-muted/50">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Code className="h-6 w-6" />
            <span className="text-xl font-bold">Codealo</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/courses">
              <Button variant="ghost">Explorar Cursos</Button>
            </Link>
            <form action={logout}>
              <Button variant="outline" type="submit">
                Cerrar Sesión
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Bienvenido de nuevo! 👋</p>
        </div>

        {/* KPIs */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Días de Uso</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usageDays?.days_count || 0}</div>
              <p className="text-xs text-muted-foreground">días activos en la plataforma</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cursos Activos</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeCourses}</div>
              <p className="text-xs text-muted-foreground">cursos en progreso</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lecciones Completadas</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedLessons}</div>
              <p className="text-xs text-muted-foreground">de {totalLessons} total</p>
            </CardContent>
          </Card>
        </div>

        {/* Cursos en Progreso */}
        <Card>
          <CardHeader>
            <CardTitle>Tus Cursos</CardTitle>
            <CardDescription>Continúa donde lo dejaste</CardDescription>
          </CardHeader>
          <CardContent>
            {enrollments && enrollments.length > 0 ? (
              <div className="space-y-4">
                {enrollments.map((enrollment: { id: string; course_id: string; courses: { title: string; slug: string } }) => {
                  const courseProgress = progress?.filter(
                    (p) => p.course_id === enrollment.course_id
                  )
                  const completed =
                    courseProgress?.filter((p) => p.status === 'completed').length || 0
                  const total = courseProgress?.length || 1
                  const percentage = Math.round((completed / total) * 100)

                  return (
                    <div key={enrollment.id} className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{enrollment.courses.title}</h3>
                          <Badge variant="secondary">{percentage}%</Badge>
                        </div>
                        <Progress value={percentage} />
                        <p className="text-sm text-muted-foreground mt-1">
                          {completed} de {total} lecciones completadas
                        </p>
                      </div>
                      <Button asChild>
                        <Link href={`/course/${enrollment.courses.slug}`}>Continuar</Link>
                      </Button>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  Aún no estás inscrito en ningún curso
                </p>
                <Button asChild>
                  <Link href="/courses">Explorar Cursos</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

