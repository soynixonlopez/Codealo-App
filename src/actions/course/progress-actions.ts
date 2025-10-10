'use server'

import { createServerClient, getUser } from '@/lib/supabase/server'
import { progressSchema } from '@/lib/validations/course'
import { revalidatePath } from 'next/cache'

export async function updateProgress(data: {
  lessonId: string
  courseId: string
  status: 'not_started' | 'in_progress' | 'completed'
}) {
  const result = progressSchema.safeParse(data)

  if (!result.success) {
    return {
      success: false,
      error: result.error.errors[0].message,
    }
  }

  const user = await getUser()

  if (!user) {
    return {
      success: false,
      error: 'Debes iniciar sesión para guardar tu progreso',
    }
  }

  const supabase = await createServerClient()

  const { error } = await supabase.from('progress').upsert(
    {
      user_id: user.id,
      course_id: result.data.courseId,
      lesson_id: result.data.lessonId,
      status: result.data.status,
      completed_at: result.data.status === 'completed' ? new Date().toISOString() : null,
      last_viewed_at: new Date().toISOString(),
    },
    {
      onConflict: 'user_id,lesson_id',
    }
  )

  if (error) {
    return {
      success: false,
      error: 'Error al actualizar progreso',
    }
  }

  revalidatePath('/dashboard')
  revalidatePath(`/course/[slug]`, 'page')

  return {
    success: true,
  }
}

export async function markLessonComplete(lessonId: string, courseId: string) {
  return updateProgress({
    lessonId,
    courseId,
    status: 'completed',
  })
}

export async function enrollInCourse(courseId: string) {
  const user = await getUser()

  if (!user) {
    return {
      success: false,
      error: 'Debes iniciar sesión para inscribirte',
    }
  }

  const supabase = await createServerClient()

  const { error } = await supabase.from('enrollments').upsert(
    {
      user_id: user.id,
      course_id: courseId,
    },
    {
      onConflict: 'user_id,course_id',
    }
  )

  if (error) {
    return {
      success: false,
      error: 'Error al inscribirse en el curso',
    }
  }

  revalidatePath('/dashboard')

  return {
    success: true,
  }
}

