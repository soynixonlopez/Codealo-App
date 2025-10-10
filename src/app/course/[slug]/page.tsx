import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createServerClient()

  // Obtener curso
  const { data: course } = await supabase.from('courses').select('*').eq('slug', slug).single()

  if (!course) {
    redirect('/courses')
  }

  // Obtener primera lección
  const { data: firstLesson } = await supabase
    .from('lessons')
    .select('*')
    .eq('course_id', course.id)
    .order('order', { ascending: true })
    .limit(1)
    .single()

  if (firstLesson) {
    redirect(`/course/${slug}/lesson/${firstLesson.id}`)
  }

  // Si no hay lecciones, mostrar mensaje
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Este curso aún no tiene lecciones</h2>
        <p className="text-muted-foreground">Pronto agregaremos contenido</p>
      </div>
    </div>
  )
}

