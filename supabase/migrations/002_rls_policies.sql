-- ==========================================
-- MIGRACIÓN 002: Row Level Security (RLS)
-- Fecha: 2024-12-10
-- Descripción: Políticas de seguridad y roles
-- ==========================================

-- HABILITAR RLS EN TODAS LAS TABLAS
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.quizzes enable row level security;
alter table public.practice_tasks enable row level security;
alter table public.progress enable row level security;
alter table public.enrollments enable row level security;
alter table public.usage_days enable row level security;

-- FUNCIONES HELPER
create or replace function public.is_admin()
returns boolean as $$
begin
  return exists (
    select 1 from public.profiles
    where id = auth.uid()
    and role = 'admin'
    and is_active = true
  );
end;
$$ language plpgsql security definer;

comment on function public.is_admin is 'Verifica si el usuario actual es administrador (profesor)';

-- ==========================================
-- POLÍTICAS PARA PROFILES
-- ==========================================

-- Los admins pueden ver todos los perfiles
create policy "profiles_select_admin"
  on public.profiles for select
  using (public.is_admin());

-- Los usuarios pueden ver su propio perfil
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

-- Los usuarios pueden actualizar su propio perfil (sin cambiar rol)
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id 
    and role = (select role from public.profiles where id = auth.uid())
  );

-- Los usuarios pueden insertar su propio perfil
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id and role = 'student');

-- Los admins pueden actualizar cualquier perfil
create policy "profiles_update_admin"
  on public.profiles for update
  using (public.is_admin());

-- ==========================================
-- POLÍTICAS PARA COURSES (Públicos)
-- ==========================================

-- Cualquiera puede leer cursos publicados (incluso sin login)
create policy "courses_select_all"
  on public.courses for select
  using (is_published = true);

-- Solo admins pueden crear/editar cursos
create policy "courses_all_admin"
  on public.courses for all
  using (public.is_admin())
  with check (public.is_admin());

-- ==========================================
-- POLÍTICAS PARA LESSONS (Públicas)
-- ==========================================

-- Cualquiera puede leer lecciones (incluso sin login)
create policy "lessons_select_all"
  on public.lessons for select
  using (
    exists (
      select 1 from public.courses
      where courses.id = lessons.course_id
      and courses.is_published = true
    )
  );

-- Solo admins pueden crear/editar lecciones
create policy "lessons_all_admin"
  on public.lessons for all
  using (public.is_admin())
  with check (public.is_admin());

-- ==========================================
-- POLÍTICAS PARA QUIZZES (Públicos)
-- ==========================================

-- Cualquiera puede leer quizzes
create policy "quizzes_select_all"
  on public.quizzes for select
  using (
    exists (
      select 1 from public.lessons l
      join public.courses c on c.id = l.course_id
      where l.id = quizzes.lesson_id
      and c.is_published = true
    )
  );

-- Solo admins pueden crear/editar quizzes
create policy "quizzes_all_admin"
  on public.quizzes for all
  using (public.is_admin())
  with check (public.is_admin());

-- ==========================================
-- POLÍTICAS PARA PRACTICE_TASKS (Públicas)
-- ==========================================

-- Cualquiera puede leer tareas de práctica
create policy "practice_tasks_select_all"
  on public.practice_tasks for select
  using (
    exists (
      select 1 from public.lessons l
      join public.courses c on c.id = l.course_id
      where l.id = practice_tasks.lesson_id
      and c.is_published = true
    )
  );

-- Solo admins pueden crear/editar tareas
create policy "practice_tasks_all_admin"
  on public.practice_tasks for all
  using (public.is_admin())
  with check (public.is_admin());

-- ==========================================
-- POLÍTICAS PARA PROGRESS (Solo usuario logueado)
-- ==========================================

-- Los estudiantes solo pueden ver su propio progreso
create policy "progress_select_own"
  on public.progress for select
  using (auth.uid() = user_id);

-- Los admins pueden ver el progreso de todos
create policy "progress_select_admin"
  on public.progress for select
  using (public.is_admin());

-- Solo usuarios autenticados pueden insertar/actualizar su progreso
create policy "progress_insert_own"
  on public.progress for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "progress_update_own"
  on public.progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ==========================================
-- POLÍTICAS PARA ENROLLMENTS (Solo usuario logueado)
-- ==========================================

-- Los estudiantes solo pueden ver sus inscripciones
create policy "enrollments_select_own"
  on public.enrollments for select
  using (auth.uid() = user_id);

-- Los admins pueden ver todas las inscripciones
create policy "enrollments_select_admin"
  on public.enrollments for select
  using (public.is_admin());

-- Solo usuarios autenticados pueden inscribirse
create policy "enrollments_insert_own"
  on public.enrollments for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "enrollments_update_own"
  on public.enrollments for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ==========================================
-- POLÍTICAS PARA USAGE_DAYS
-- ==========================================

-- Los usuarios solo ven sus propios días
create policy "usage_days_select_own"
  on public.usage_days for select
  using (auth.uid() = user_id);

-- Los admins pueden ver todos los días de uso
create policy "usage_days_select_admin"
  on public.usage_days for select
  using (public.is_admin());

-- Solo usuarios autenticados pueden actualizar
create policy "usage_days_insert_own"
  on public.usage_days for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "usage_days_update_own"
  on public.usage_days for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ==========================================
-- ✅ MIGRACIÓN 002 COMPLETADA
-- ==========================================

