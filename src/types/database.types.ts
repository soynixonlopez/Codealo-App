export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          avatar_url: string | null
          bio: string | null
          role: 'student' | 'instructor' | 'admin'
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name: string
          avatar_url?: string | null
          bio?: string | null
          role?: 'student' | 'instructor' | 'admin'
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          avatar_url?: string | null
          bio?: string | null
          role?: 'student' | 'instructor' | 'admin'
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      courses: {
        Row: {
          id: string
          slug: string
          title: string
          description: string | null
          thumbnail_url: string | null
          level: 'beginner' | 'intermediate' | 'advanced'
          lang: 'html' | 'css' | 'javascript' | 'python' | 'react' | 'react-native'
          is_published: boolean
          is_featured: boolean
          author_id: string | null
          price: number
          duration_hours: number | null
          students_count: number
          rating: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          description?: string | null
          thumbnail_url?: string | null
          level?: 'beginner' | 'intermediate' | 'advanced'
          lang: 'html' | 'css' | 'javascript' | 'python' | 'react' | 'react-native'
          is_published?: boolean
          is_featured?: boolean
          author_id?: string | null
          price?: number
          duration_hours?: number | null
          students_count?: number
          rating?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          description?: string | null
          thumbnail_url?: string | null
          level?: 'beginner' | 'intermediate' | 'advanced'
          lang?: 'html' | 'css' | 'javascript' | 'python' | 'react' | 'react-native'
          is_published?: boolean
          is_featured?: boolean
          author_id?: string | null
          price?: number
          duration_hours?: number | null
          students_count?: number
          rating?: number
          created_at?: string
          updated_at?: string
        }
      }
      lessons: {
        Row: {
          id: string
          course_id: string
          title: string
          order: number
          video_url: string | null
          content_md: string | null
          kind: 'video' | 'text' | 'quiz' | 'practice'
          duration_minutes: number | null
          is_free: boolean
          is_published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          course_id: string
          title: string
          order: number
          video_url?: string | null
          content_md?: string | null
          kind: 'video' | 'text' | 'quiz' | 'practice'
          duration_minutes?: number | null
          is_free?: boolean
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          course_id?: string
          title?: string
          order?: number
          video_url?: string | null
          content_md?: string | null
          kind?: 'video' | 'text' | 'quiz' | 'practice'
          duration_minutes?: number | null
          is_free?: boolean
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      quizzes: {
        Row: {
          id: string
          lesson_id: string
          question: string
          options: Json
          correct_index: number
          explanation: string | null
          points: number
          created_at: string
        }
        Insert: {
          id?: string
          lesson_id: string
          question: string
          options: Json
          correct_index: number
          explanation?: string | null
          points?: number
          created_at?: string
        }
        Update: {
          id?: string
          lesson_id?: string
          question?: string
          options?: Json
          correct_index?: number
          explanation?: string | null
          points?: number
          created_at?: string
        }
      }
      practice_tasks: {
        Row: {
          id: string
          lesson_id: string
          instructions_md: string
          starter_code: string | null
          solution_code: string | null
          hints: Json | null
          language: 'html' | 'css' | 'javascript' | 'python' | 'react' | 'react-native'
          compiler_url: string | null
          difficulty: 'easy' | 'medium' | 'hard'
          created_at: string
        }
        Insert: {
          id?: string
          lesson_id: string
          instructions_md: string
          starter_code?: string | null
          solution_code?: string | null
          hints?: Json | null
          language: 'html' | 'css' | 'javascript' | 'python' | 'react' | 'react-native'
          compiler_url?: string | null
          difficulty?: 'easy' | 'medium' | 'hard'
          created_at?: string
        }
        Update: {
          id?: string
          lesson_id?: string
          instructions_md?: string
          starter_code?: string | null
          solution_code?: string | null
          hints?: Json | null
          language?: 'html' | 'css' | 'javascript' | 'python' | 'react' | 'react-native'
          compiler_url?: string | null
          difficulty?: 'easy' | 'medium' | 'hard'
          created_at?: string
        }
      }
      progress: {
        Row: {
          id: string
          user_id: string
          course_id: string
          lesson_id: string
          status: 'not_started' | 'in_progress' | 'completed'
          score: number
          attempts: number
          completed_at: string | null
          last_viewed_at: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          lesson_id: string
          status?: 'not_started' | 'in_progress' | 'completed'
          score?: number
          attempts?: number
          completed_at?: string | null
          last_viewed_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          lesson_id?: string
          status?: 'not_started' | 'in_progress' | 'completed'
          score?: number
          attempts?: number
          completed_at?: string | null
          last_viewed_at?: string
          created_at?: string
        }
      }
      enrollments: {
        Row: {
          id: string
          user_id: string
          course_id: string
          enrolled_at: string
          completed_at: string | null
          progress_percentage: number
          is_active: boolean
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          enrolled_at?: string
          completed_at?: string | null
          progress_percentage?: number
          is_active?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          enrolled_at?: string
          completed_at?: string | null
          progress_percentage?: number
          is_active?: boolean
        }
      }
      usage_days: {
        Row: {
          user_id: string
          first_seen: string
          last_seen: string
          days_count: number
          total_minutes: number
        }
        Insert: {
          user_id: string
          first_seen?: string
          last_seen?: string
          days_count?: number
          total_minutes?: number
        }
        Update: {
          user_id?: string
          first_seen?: string
          last_seen?: string
          days_count?: number
          total_minutes?: number
        }
      }
      reviews: {
        Row: {
          id: string
          user_id: string
          course_id: string
          rating: number
          comment: string | null
          is_published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          rating: number
          comment?: string | null
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          rating?: number
          comment?: string | null
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      certificates: {
        Row: {
          id: string
          user_id: string
          course_id: string
          certificate_code: string
          issued_at: string
          is_valid: boolean
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          certificate_code: string
          issued_at?: string
          is_valid?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          certificate_code?: string
          issued_at?: string
          is_valid?: boolean
        }
      }
    }
    Functions: {
      is_admin: {
        Args: Record<string, never>
        Returns: boolean
      }
      is_instructor: {
        Args: Record<string, never>
        Returns: boolean
      }
      is_course_author: {
        Args: { p_course_id: string }
        Returns: boolean
      }
      update_usage_days: {
        Args: { p_user_id: string }
        Returns: void
      }
      get_course_progress: {
        Args: { p_user_id: string; p_course_id: string }
        Returns: {
          total_lessons: number
          completed_lessons: number
          in_progress_lessons: number
          progress_percentage: number
        }[]
      }
      get_user_dashboard_stats: {
        Args: { p_user_id: string }
        Returns: Json
      }
      search_courses: {
        Args: { search_query: string }
        Returns: {
          id: string
          slug: string
          title: string
          description: string
          level: string
          lang: string
          students_count: number
          rating: number
          rank: number
        }[]
      }
      get_popular_courses: {
        Args: { limit_count?: number }
        Returns: {
          id: string
          slug: string
          title: string
          description: string
          thumbnail_url: string
          level: string
          lang: string
          students_count: number
          rating: number
        }[]
      }
      get_recommended_courses: {
        Args: { p_user_id: string; limit_count?: number }
        Returns: {
          id: string
          slug: string
          title: string
          description: string
          thumbnail_url: string
          level: string
          lang: string
          students_count: number
          rating: number
          match_score: number
        }[]
      }
      get_next_lesson: {
        Args: { p_user_id: string; p_course_id: string }
        Returns: string
      }
      generate_certificate: {
        Args: { p_user_id: string; p_course_id: string }
        Returns: string
      }
      get_leaderboard: {
        Args: { limit_count?: number }
        Returns: {
          user_id: string
          full_name: string
          avatar_url: string
          total_score: number
          completed_lessons: number
          certificates_count: number
          rank: number
        }[]
      }
      get_instructor_stats: {
        Args: { p_instructor_id: string }
        Returns: Json
      }
    }
  }
}
