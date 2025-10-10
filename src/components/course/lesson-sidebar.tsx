'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { CheckCircle2, Circle, PlayCircle, FileText, HelpCircle, Code } from 'lucide-react'

interface Lesson {
  id: string
  title: string
  order: number
  kind: 'video' | 'text' | 'quiz' | 'practice'
}

interface LessonSidebarProps {
  courseSlug: string
  lessons: Lesson[]
  progress: Record<string, string>
}

const kindIcons = {
  video: PlayCircle,
  text: FileText,
  quiz: HelpCircle,
  practice: Code,
}

export function LessonSidebar({ courseSlug, lessons, progress }: LessonSidebarProps) {
  const pathname = usePathname()

  return (
    <div className="w-80 border-r bg-muted/30 p-6 overflow-y-auto">
      <h2 className="font-bold text-lg mb-4">Lecciones</h2>
      <nav className="space-y-2">
        {lessons.map((lesson) => {
          const isActive = pathname.includes(`/lesson/${lesson.id}`)
          const status = progress[lesson.id] || 'not_started'
          const Icon = kindIcons[lesson.kind]

          return (
            <Link
              key={lesson.id}
              href={`/course/${courseSlug}/lesson/${lesson.id}`}
              className={cn(
                'block p-3 rounded-lg border transition-colors hover:bg-accent',
                isActive && 'bg-accent border-primary'
              )}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {status === 'completed' ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="text-sm font-medium truncate">{lesson.title}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {lesson.kind}
                  </Badge>
                </div>
              </div>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

