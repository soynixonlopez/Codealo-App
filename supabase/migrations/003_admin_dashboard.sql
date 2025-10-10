-- ==========================================
-- MIGRACIÓN 003: Dashboard del Administrador (Profesor)
-- Fecha: 2024-12-10
-- Descripción: Vistas y funciones para que el admin vea a sus estudiantes
-- ==========================================

-- FUNCIÓN: Obtener todos los estudiantes con sus estadísticas
create or replace function public.get_all_students()
returns table(
  id uuid,
  full_name text,
  avatar_url text,
  days_count int,
  active_courses int,
  completed_lessons int,
  last_seen date,
  created_at timestamptz
) as $$
begin
  -- Solo admins pueden ejecutar esta función
  if not public.is_admin() then
    raise exception 'Solo los administradores pueden ver esta información';
  end if;

  return query
  select 
    p.id,
    p.full_name,
    p.avatar_url,
    coalesce(ud.days_count, 0) as days_count,
    coalesce((select count(*) from public.enrollments where user_id = p.id and is_active = true), 0)::int as active_courses,
    coalesce((select count(*) from public.progress where user_id = p.id and status = 'completed'), 0)::int as completed_lessons,
    ud.last_seen,
    p.created_at
  from public.profiles p
  left join public.usage_days ud on ud.user_id = p.id
  where p.role = 'student'
  and p.is_active = true
  order by ud.last_seen desc nulls last, p.created_at desc;
end;
$$ language plpgsql security definer;

comment on function public.get_all_students is 'Admin: Ver lista de todos los estudiantes con estadísticas';

-- FUNCIÓN: Ver progreso detallado de un estudiante específico
create or replace function public.get_student_details(p_student_id uuid)
returns jsonb as $$
declare
  v_result jsonb;
begin
  -- Solo admins pueden ejecutar esta función
  if not public.is_admin() then
    raise exception 'Solo los administradores pueden ver esta información';
  end if;

  select jsonb_build_object(
    'profile', (
      select jsonb_build_object(
        'id', p.id,
        'full_name', p.full_name,
        'avatar_url', p.avatar_url,
        'created_at', p.created_at
      )
      from public.profiles p
      where p.id = p_student_id
    ),
    'usage', (
      select jsonb_build_object(
        'days_count', coalesce(days_count, 0),
        'total_minutes', coalesce(total_minutes, 0),
        'first_seen', first_seen,
        'last_seen', last_seen
      )
      from public.usage_days
      where user_id = p_student_id
    ),
    'enrollments', (
      select jsonb_agg(
        jsonb_build_object(
          'course_title', c.title,
          'course_slug', c.slug,
          'enrolled_at', e.enrolled_at,
          'progress_percentage', e.progress_percentage,
          'completed_at', e.completed_at
        )
      )
      from public.enrollments e
      join public.courses c on c.id = e.course_id
      where e.user_id = p_student_id
      and e.is_active = true
    ),
    'recent_activity', (
      select jsonb_agg(
        jsonb_build_object(
          'lesson_title', l.title,
          'course_title', c.title,
          'status', pr.status,
          'last_viewed_at', pr.last_viewed_at,
          'completed_at', pr.completed_at
        )
      )
      from public.progress pr
      join public.lessons l on l.id = pr.lesson_id
      join public.courses c on c.id = l.course_id
      where pr.user_id = p_student_id
      order by pr.last_viewed_at desc
      limit 10
    )
  ) into v_result;

  return v_result;
end;
$$ language plpgsql security definer;

comment on function public.get_student_details is 'Admin: Ver perfil completo y actividad de un estudiante';

-- FUNCIÓN: Estadísticas generales de la plataforma
create or replace function public.get_platform_stats()
returns jsonb as $$
declare
  v_result jsonb;
begin
  -- Solo admins pueden ejecutar esta función
  if not public.is_admin() then
    raise exception 'Solo los administradores pueden ver esta información';
  end if;

  select jsonb_build_object(
    'total_students', (select count(*) from public.profiles where role = 'student' and is_active = true),
    'active_students_today', (select count(*) from public.usage_days where last_seen = current_date),
    'total_courses', (select count(*) from public.courses where is_published = true),
    'total_lessons', (select count(*) from public.lessons where is_published = true),
    'total_enrollments', (select count(*) from public.enrollments where is_active = true),
    'lessons_completed_today', (
      select count(*) 
      from public.progress 
      where status = 'completed' 
      and date(completed_at) = current_date
    ),
    'most_popular_courses', (
      select jsonb_agg(
        jsonb_build_object(
          'title', c.title,
          'students_count', c.students_count
        )
      )
      from (
        select title, students_count
        from public.courses
        where is_published = true
        order by students_count desc
        limit 5
      ) c
    )
  ) into v_result;

  return v_result;
end;
$$ language plpgsql security definer;

comment on function public.get_platform_stats is 'Admin: Estadísticas generales de la plataforma';

-- FUNCIÓN: Ver actividad reciente de todos los estudiantes
create or replace function public.get_recent_activity(limit_count int default 20)
returns table(
  student_name text,
  student_id uuid,
  course_title text,
  lesson_title text,
  action text,
  created_at timestamptz
) as $$
begin
  -- Solo admins pueden ejecutar esta función
  if not public.is_admin() then
    raise exception 'Solo los administradores pueden ver esta información';
  end if;

  return query
  select 
    p.full_name as student_name,
    p.id as student_id,
    c.title as course_title,
    l.title as lesson_title,
    case 
      when pr.status = 'completed' then 'Completó lección'
      when pr.status = 'in_progress' then 'Inició lección'
      else 'Visitó lección'
    end as action,
    pr.last_viewed_at as created_at
  from public.progress pr
  join public.profiles p on p.id = pr.user_id
  join public.lessons l on l.id = pr.lesson_id
  join public.courses c on c.id = l.course_id
  where p.role = 'student'
  order by pr.last_viewed_at desc
  limit limit_count;
end;
$$ language plpgsql security definer;

comment on function public.get_recent_activity is 'Admin: Ver actividad reciente de los estudiantes';

-- FUNCIÓN: Buscar estudiantes
create or replace function public.search_students(search_query text)
returns table(
  id uuid,
  full_name text,
  avatar_url text,
  days_count int,
  active_courses int,
  completed_lessons int
) as $$
begin
  -- Solo admins pueden ejecutar esta función
  if not public.is_admin() then
    raise exception 'Solo los administradores pueden ver esta información';
  end if;

  return query
  select 
    p.id,
    p.full_name,
    p.avatar_url,
    coalesce(ud.days_count, 0) as days_count,
    coalesce((select count(*) from public.enrollments where user_id = p.id and is_active = true), 0)::int as active_courses,
    coalesce((select count(*) from public.progress where user_id = p.id and status = 'completed'), 0)::int as completed_lessons
  from public.profiles p
  left join public.usage_days ud on ud.user_id = p.id
  where p.role = 'student'
  and p.is_active = true
  and lower(p.full_name) like lower('%' || search_query || '%')
  order by p.full_name;
end;
$$ language plpgsql security definer;

comment on function public.search_students is 'Admin: Buscar estudiantes por nombre';

-- ==========================================
-- ✅ MIGRACIÓN 003 COMPLETADA
-- Dashboard del admin listo para usar
-- ==========================================

