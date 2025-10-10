import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { LessonSidebar } from '@/components/course/lesson-sidebar'
import { createServerClient, getUser } from '@/lib/supabase/server'
import { ArrowLeft, Code } from 'lucide-react'

export default async function CourseLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createServerClient()
  const user = await getUser()

  // Obtener curso
  const { data: course } = await supabase.from('courses').select('*').eq('slug', slug).single()

  if (!course) {
    redirect('/courses')
  }

  // Obtener lecciones
  const { data: lessons } = await supabase
    .from('lessons')
    .select('*')
    .eq('course_id', course.id)
    .order('order', { ascending: true })

  // Obtener progreso del usuario
  let progressMap: Record<string, string> = {}
  if (user) {
    const { data: progress } = await supabase
      .from('progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('course_id', course.id)

    progressMap =
      progress?.reduce(
        (acc, p) => {
          acc[p.lesson_id] = p.status
          return acc
        },
        {} as Record<string, string>
      ) || {}
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/courses">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <Link href="/" className="flex items-center gap-2">
              <Code className="h-6 w-6" />
              <span className="text-xl font-bold">Codealo</span>
            </Link>
            <span className="text-sm text-muted-foreground">/ {course.title}</span>
          </div>
          <Button asChild variant="ghost">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </div>
      </header>

      {/* Layout con sidebar */}
      <div className="flex flex-1 overflow-hidden">
        <LessonSidebar
          courseSlug={course.slug}
          lessons={lessons || []}
          progress={progressMap}
        />
        <main className="flex-1 min-w-0 overflow-y-auto">{children}</main>
      </div>
    </div>
  )
}

