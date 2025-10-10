import { z } from 'zod'

export const progressSchema = z.object({
  lessonId: z.string().uuid(),
  courseId: z.string().uuid(),
  status: z.enum(['not_started', 'in_progress', 'completed']),
})

export type ProgressInput = z.infer<typeof progressSchema>

