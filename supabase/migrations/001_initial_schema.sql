-- ==========================================
-- MIGRACIÓN 001: Schema Inicial
-- Fecha: 2024-12-10
-- Descripción: Estructura base de la plataforma
-- ==========================================

-- EXTENSIONES
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- TABLA: PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  avatar_url text,
  bio text,
  role text not null default 'student' check (role in ('student', 'admin')),
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

comment on table public.profiles is 'Perfiles de usuario (estudiantes y admin)';
comment on column public.profiles.role is 'student = estudiante, admin = profesor/administrador';

-- TABLA: COURSES
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  thumbnail_url text,
  level text not null default 'beginner' check (level in ('beginner', 'intermediate', 'advanced')),
  lang text not null check (lang in ('html', 'css', 'javascript', 'python', 'react', 'react-native')),
  is_published boolean default true,
  students_count int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  constraint slug_format check (slug ~ '^[a-z0-9-]+$'),
  constraint title_length check (length(title) >= 3 and length(title) <= 200)
);

comment on table public.courses is 'Cursos disponibles en la plataforma';

-- TABLA: LESSONS
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  "order" int not null,
  video_url text,
  content_md text,
  kind text not null check (kind in ('video', 'text', 'quiz', 'practice')),
  duration_minutes int,
  is_published boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(course_id, "order"),
  constraint title_length check (length(title) >= 1 and length(title) <= 200)
);

comment on table public.lessons is 'Lecciones de cada curso';

-- TABLA: QUIZZES
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  question text not null,
  options jsonb not null,
  correct_index int not null,
  explanation text,
  created_at timestamptz default now(),
  constraint valid_correct_index check (correct_index >= 0)
);

comment on table public.quizzes is 'Preguntas de evaluación para lecciones';

-- TABLA: PRACTICE_TASKS
create table if not exists public.practice_tasks (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  instructions_md text not null,
  starter_code text,
  solution_code text,
  language text not null check (language in ('html', 'css', 'javascript', 'python', 'react', 'react-native')),
  compiler_url text,
  created_at timestamptz default now()
);

comment on table public.practice_tasks is 'Ejercicios prácticos de código';

-- TABLA: PROGRESS (Solo para usuarios logueados)
create table if not exists public.progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  status text not null check (status in ('not_started', 'in_progress', 'completed')) default 'not_started',
  score int default 0,
  completed_at timestamptz,
  last_viewed_at timestamptz default now(),
  created_at timestamptz default now(),
  unique(user_id, lesson_id),
  constraint valid_score check (score >= 0 and score <= 100)
);

comment on table public.progress is 'Progreso de estudiantes (SOLO si están logueados)';

-- TABLA: ENROLLMENTS
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  enrolled_at timestamptz default now(),
  completed_at timestamptz,
  progress_percentage int default 0,
  is_active boolean default true,
  unique(user_id, course_id),
  constraint valid_progress check (progress_percentage >= 0 and progress_percentage <= 100)
);

comment on table public.enrollments is 'Inscripciones de estudiantes a cursos';

-- TABLA: USAGE_DAYS
create table if not exists public.usage_days (
  user_id uuid primary key references auth.users(id) on delete cascade,
  first_seen date default current_date,
  last_seen date default current_date,
  days_count int default 1,
  total_minutes int default 0,
  constraint valid_days check (days_count >= 1)
);

comment on table public.usage_days is 'Días de uso de cada estudiante';

-- ÍNDICES PARA PERFORMANCE
create index if not exists idx_profiles_role on public.profiles(role) where is_active = true;
create index if not exists idx_courses_published on public.courses(is_published);
create index if not exists idx_courses_lang on public.courses(lang, level) where is_published = true;
create index if not exists idx_lessons_course_order on public.lessons(course_id, "order") where is_published = true;
create index if not exists idx_quizzes_lesson on public.quizzes(lesson_id);
create index if not exists idx_practice_lesson on public.practice_tasks(lesson_id);
create index if not exists idx_progress_user_course on public.progress(user_id, course_id, status);
create index if not exists idx_progress_lesson on public.progress(lesson_id, status);
create index if not exists idx_enrollments_user_active on public.enrollments(user_id) where is_active = true;
create index if not exists idx_enrollments_course on public.enrollments(course_id) where is_active = true;

-- FUNCIONES
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'Usuario'),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace function public.update_usage_days(p_user_id uuid)
returns void as $$
begin
  insert into public.usage_days (user_id, first_seen, last_seen, days_count)
  values (p_user_id, current_date, current_date, 1)
  on conflict (user_id) do update
  set 
    last_seen = current_date,
    days_count = case
      when usage_days.last_seen < current_date then usage_days.days_count + 1
      else usage_days.days_count
    end;
end;
$$ language plpgsql security definer;

create or replace function public.get_course_progress(p_user_id uuid, p_course_id uuid)
returns table(
  total_lessons int,
  completed_lessons int,
  in_progress_lessons int,
  progress_percentage numeric
) as $$
begin
  return query
  select 
    count(l.id)::int as total_lessons,
    count(p.id) filter (where p.status = 'completed')::int as completed_lessons,
    count(p.id) filter (where p.status = 'in_progress')::int as in_progress_lessons,
    round(
      (count(p.id) filter (where p.status = 'completed')::numeric / nullif(count(l.id), 0)) * 100,
      2
    ) as progress_percentage
  from public.lessons l
  left join public.progress p on p.lesson_id = l.id and p.user_id = p_user_id
  where l.course_id = p_course_id and l.is_published = true;
end;
$$ language plpgsql security definer;

-- TRIGGERS
drop trigger if exists set_updated_at on public.profiles;
create trigger set_updated_at
  before update on public.profiles
  for each row
  execute function public.update_updated_at();

drop trigger if exists set_updated_at on public.courses;
create trigger set_updated_at
  before update on public.courses
  for each row
  execute function public.update_updated_at();

drop trigger if exists set_updated_at on public.lessons;
create trigger set_updated_at
  before update on public.lessons
  for each row
  execute function public.update_updated_at();

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ==========================================
-- ✅ MIGRACIÓN 001 COMPLETADA
-- ==========================================

