import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { MarkdownRenderer } from '@/components/shared/markdown-renderer'
import { createServerClient, getUser } from '@/lib/supabase/server'
import { markLessonComplete } from '@/actions/course/progress-actions'
import { getCompilerUrl, getAlternativeCompilers } from '@/lib/utils'
import { ExternalLink, Check } from 'lucide-react'

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>
}) {
  const { slug, lessonId } = await params
  const supabase = await createServerClient()
  const user = await getUser()

  // Obtener curso
  const { data: course } = await supabase.from('courses').select('*').eq('slug', slug).single()

  if (!course) {
    redirect('/courses')
  }

  // Obtener lección
  const { data: lesson } = await supabase
    .from('lessons')
    .select('*')
    .eq('id', lessonId)
    .eq('course_id', course.id)
    .single()

  if (!lesson) {
    redirect(`/course/${slug}`)
  }

  // Obtener datos específicos según el tipo de lección
  let quiz = null
  let practice = null

  if (lesson.kind === 'quiz') {
    const { data } = await supabase.from('quizzes').select('*').eq('lesson_id', lesson.id)
    quiz = data?.[0]
  }

  if (lesson.kind === 'practice') {
    const { data } = await supabase.from('practice_tasks').select('*').eq('lesson_id', lesson.id)
    practice = data?.[0]
  }

  // Obtener progreso
  let isCompleted = false
  if (user) {
    const { data: progress } = await supabase
      .from('progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('lesson_id', lesson.id)
      .single()

    isCompleted = progress?.status === 'completed'
  }

  // Función para marcar como completado
  async function handleComplete() {
    'use server'
    const { lessonId, slug } = await params
    const supabase = await createServerClient()
    const { data: course } = await supabase.from('courses').select('id').eq('slug', slug).single()
    if (course) {
      await markLessonComplete(lessonId, course.id)
    }
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header de la lección */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">{lesson.title}</h1>
          {user && (
            <form action={handleComplete}>
              <Button type="submit" disabled={isCompleted} variant={isCompleted ? 'outline' : 'default'}>
                {isCompleted ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Completado
                  </>
                ) : (
                  'Marcar como Hecho'
                )}
              </Button>
            </form>
          )}
        </div>
        <Badge>{lesson.kind}</Badge>
      </div>

      {/* Contenido según el tipo */}
      <Tabs defaultValue={lesson.kind} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="video">Video</TabsTrigger>
          <TabsTrigger value="text">Texto</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
          <TabsTrigger value="practice">Práctica</TabsTrigger>
        </TabsList>

        <TabsContent value="video">
          <Card>
            <CardContent className="p-6">
              {lesson.video_url ? (
                <div className="aspect-video">
                  <iframe
                    src={lesson.video_url}
                    className="w-full h-full rounded-lg"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              ) : (
                <p className="text-muted-foreground">No hay video disponible para esta lección</p>
              )}
              {lesson.content_md && (
                <div className="mt-6">
                  <MarkdownRenderer content={lesson.content_md} />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="text">
          <Card>
            <CardContent className="p-6">
              {lesson.content_md ? (
                <MarkdownRenderer content={lesson.content_md} />
              ) : (
                <p className="text-muted-foreground">
                  No hay contenido de texto para esta lección
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quiz">
          <Card>
            <CardContent className="p-6">
              {quiz ? (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">{quiz.question}</h3>
                  <div className="space-y-2">
                    {(JSON.parse(quiz.options as string) as string[]).map((option, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="w-full justify-start text-left h-auto py-3 px-4"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                  {quiz.explanation && (
                    <div className="mt-6 p-4 bg-muted rounded-lg">
                      <p className="text-sm font-medium mb-2">Explicación:</p>
                      <p className="text-sm text-muted-foreground">{quiz.explanation}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-muted-foreground">No hay quiz para esta lección</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="practice">
          <Card>
            <CardContent className="p-6">
              {practice ? (
                <div className="space-y-6">
                  <MarkdownRenderer content={practice.instructions_md} />

                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4">Compila tu código online:</h3>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild>
                        <a
                          href={getCompilerUrl(practice.language)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          Abrir en Programiz
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>

                      {getAlternativeCompilers(practice.language).map((compiler) => (
                        <Button key={compiler.name} variant="outline" asChild>
                          <a
                            href={compiler.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2"
                          >
                            {compiler.name}
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      ))}
                    </div>
                  </div>

                  {practice.starter_code && (
                    <div>
                      <h4 className="font-medium mb-2">Código inicial:</h4>
                      <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                        <code>{practice.starter_code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No hay práctica disponible para esta lección
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

