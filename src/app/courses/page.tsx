import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { createServerClient } from '@/lib/supabase/server'

export default async function CoursesPage() {
  const supabase = await createServerClient()

  const { data: courses } = await supabase.from('courses').select('*').eq('is_published', true)

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Todos los Cursos</h1>
        <p className="text-lg text-muted-foreground">
          Explora nuestra colección completa de cursos de programación
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses?.map((course) => (
          <Card key={course.id} className="flex flex-col">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <span className="text-6xl font-bold text-primary/30">
                {course.lang.toUpperCase()}
              </span>
            </div>
            <CardHeader className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <Badge variant={course.level === 'beginner' ? 'default' : 'secondary'}>
                  {course.level}
                </Badge>
                <span className="text-xs text-muted-foreground">{course.lang}</span>
              </div>
              <CardTitle>{course.title}</CardTitle>
              <CardDescription>{course.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href={`/course/${course.slug}`}>Comenzar</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

