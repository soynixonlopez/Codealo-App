import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { createServerClient, getUser } from '@/lib/supabase/server'
import { Calendar, BookOpen, Award, Flame } from 'lucide-react'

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

  // Cursos disponibles (publicados)
  const { data: availableCourses } = await supabase
    .from('courses')
    .select('*')
    .eq('is_published', true)
    .limit(6)

  return (
    <div className="min-h-screen bg-muted/50">
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Bienvenido de nuevo! 👋</p>
        </div>

        {/* KPIs */}
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Racha</CardTitle>
              <Flame className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usageDays?.days_count || 0} días</div>
              <p className="text-xs text-muted-foreground">actividad reciente</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Días de uso</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usageDays?.days_count || 0}</div>
              <p className="text-xs text-muted-foreground">días activos en la plataforma</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cursos en progreso</CardTitle>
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

        {/* Cursos disponibles */}
        <div className="mt-8">
          <div className="mb-4">
            <h2 className="text-xl font-semibold">Cursos disponibles</h2>
            <p className="text-sm text-muted-foreground">Explora lo más reciente</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {availableCourses?.map((course) => (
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
      </main>
    </div>
  )
}

