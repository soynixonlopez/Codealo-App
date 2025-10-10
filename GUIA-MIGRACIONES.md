# 📚 Guía de Migraciones SQL - Cómo Actualizar sin Romper Nada

## 🎯 Para tu caso específico (Profesor + Estudiantes)

### Lo que NECESITAS (Ya está listo):
✅ **Tú como Admin** - Ver todos tus estudiantes  
✅ **Estudiantes** - Tomar cursos  
✅ **Progreso guardado SOLO si están logueados**  
✅ **Dashboard del profesor** - Ver estadísticas de estudiantes  

---

## 🚫 Problema Común (Lo que te pasa)

### ❌ Lo que NO debes hacer:
```
supabase/sql/
├── schema.sql
├── schema_v2.sql         ← Creaste esto porque el anterior no funcionó
├── schema_v3.sql         ← Y este porque v2 tampoco funcionó
├── schema_FINAL.sql      ← Y este...
└── schema_FINAL_real.sql ← 😱 Esto es un desastre
```

**Problemas:**
- No sabes cuál es el "bueno"
- Tienes código duplicado
- Conflictos al ejecutar
- Imposible de mantener

---

## ✅ Solución: Sistema de Migraciones

### Estructura correcta:
```
supabase/
└── migrations/
    ├── 001_initial_schema.sql      ← Base (se ejecuta UNA VEZ)
    ├── 002_rls_policies.sql        ← Seguridad (se ejecuta UNA VEZ)
    ├── 003_admin_dashboard.sql     ← Dashboard admin (se ejecuta UNA VEZ)
    └── 004_add_something.sql       ← Futura feature (cuando la necesites)
```

### Reglas:
1. **Cada archivo se ejecuta UNA SOLA VEZ**
2. **Los archivos se ejecutan EN ORDEN** (001, 002, 003...)
3. **NUNCA modificas archivos anteriores** (creas uno nuevo)
4. **Cada archivo debe ser idempotente** (puede ejecutarse múltiples veces)

---

## 📝 Cómo Funciona

### Primera vez (Setup inicial):
```bash
# 1. Ejecutas los 3 archivos base
001_initial_schema.sql    → Crea tablas
002_rls_policies.sql      → Añade seguridad
003_admin_dashboard.sql   → Dashboard del profesor

# ✅ Tu base de datos está lista
```

### Cuando quieres agregar algo nuevo:
```bash
# 2. Creas un NUEVO archivo
004_add_reviews.sql       → Añade sistema de reseñas

# 3. Lo ejecutas
# 4. NO tocas los archivos anteriores
```

---

## 🎓 Ejemplo Real: Agregar Reviews

### ❌ FORMA INCORRECTA:
```sql
-- Abres 001_initial_schema.sql y agregas:
create table reviews (...)  ← NO! Ya ejecutaste este archivo
```

**Problema**: El archivo ya se ejecutó, agregarlo romperá todo.

### ✅ FORMA CORRECTA:
```sql
-- Creas nuevo archivo: 004_add_reviews.sql

-- ==========================================
-- MIGRACIÓN 004: Sistema de Reseñas
-- Fecha: 2024-12-15
-- Descripción: Permite a estudiantes calificar cursos
-- ==========================================

-- Crear tabla (solo si no existe)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  rating int not null check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamptz default now(),
  unique(user_id, course_id)
);

-- Habilitar RLS
alter table public.reviews enable row level security;

-- Política: Los estudiantes pueden crear reseñas
create policy "reviews_insert_own"
  on public.reviews for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Política: Todos pueden leer reseñas
create policy "reviews_select_all"
  on public.reviews for select
  using (true);

-- ✅ Migración completada
```

**Ventajas:**
- ✅ No tocaste archivos anteriores
- ✅ Puedes ejecutarlo sin romper nada
- ✅ Si falla, solo afecta a reviews (no a todo)
- ✅ Fácil de revertir (solo eliminas la tabla reviews)

---

## 🔧 Palabras Clave Importantes

### `create table if not exists`
```sql
-- ✅ BIEN: Se puede ejecutar múltiples veces
create table if not exists public.reviews (...);

-- ❌ MAL: Falla si ya existe
create table public.reviews (...);
```

### `create or replace function`
```sql
-- ✅ BIEN: Actualiza la función si existe
create or replace function public.get_students()
returns table(...) as $$ ... $$;

-- ❌ MAL: Falla si ya existe
create function public.get_students()
returns table(...) as $$ ... $$;
```

### `create index if not exists`
```sql
-- ✅ BIEN
create index if not exists idx_reviews_course 
  on public.reviews(course_id);

-- ❌ MAL
create index idx_reviews_course 
  on public.reviews(course_id);
```

---

## 📋 Tu Setup Actual (Ya está listo)

### Archivo 001: Schema Inicial
```
✅ 9 tablas creadas
✅ profiles (con rol: student/admin)
✅ courses
✅ lessons  
✅ quizzes
✅ practice_tasks
✅ progress (solo para logueados)
✅ enrollments (solo para logueados)
✅ usage_days
```

### Archivo 002: Seguridad
```
✅ RLS habilitado en todas las tablas
✅ Admin puede ver todo
✅ Estudiantes solo ven su data
✅ Contenido público sin login
✅ Progreso solo si está logueado
```

### Archivo 003: Dashboard Admin
```
✅ get_all_students() - Lista de estudiantes
✅ get_student_details() - Perfil de estudiante
✅ get_platform_stats() - Estadísticas generales
✅ get_recent_activity() - Actividad reciente
✅ search_students() - Buscar estudiantes
```

---

## 🚀 Cómo Ejecutar las Migraciones

### Opción 1: Manual (Recomendada)

1. **Ve a Supabase Dashboard → SQL Editor**
2. **Copia y pega cada archivo EN ORDEN:**
   ```
   ▶️ 001_initial_schema.sql
   ▶️ 002_rls_policies.sql
   ▶️ 003_admin_dashboard.sql
   ```
3. **Ejecuta cada uno con "Run"**
4. **Verifica en Table Editor** que todo esté creado

### Opción 2: Automática (Avanzada)

```bash
# Si tienes la función exec_sql configurada:
pnpm db:push
```

---

## 🎯 Ejemplos de Migraciones Futuras

### Ejemplo 1: Agregar certificados
```sql
-- 004_add_certificates.sql

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  certificate_code text unique not null,
  issued_at timestamptz default now(),
  unique(user_id, course_id)
);

-- RLS: Solo el dueño ve su certificado
alter table public.certificates enable row level security;

create policy "certificates_select_own"
  on public.certificates for select
  using (auth.uid() = user_id or public.is_admin());
```

### Ejemplo 2: Agregar campo a tabla existente
```sql
-- 005_add_course_thumbnail.sql

-- Agregar campo (solo si no existe)
alter table public.courses 
  add column if not exists thumbnail_url text;

-- Crear índice
create index if not exists idx_courses_thumbnail 
  on public.courses(thumbnail_url) 
  where thumbnail_url is not null;

comment on column public.courses.thumbnail_url is 'URL de la imagen del curso';
```

### Ejemplo 3: Modificar función existente
```sql
-- 006_update_student_stats.sql

-- Actualizar función (or replace permite sobreescribir)
create or replace function public.get_student_details(p_student_id uuid)
returns jsonb as $$
begin
  if not public.is_admin() then
    raise exception 'Solo admins';
  end if;

  -- Nueva versión con más datos
  return jsonb_build_object(
    'profile', ...,
    'usage', ...,
    'certificates', (  ← Nuevo campo
      select count(*) from public.certificates
      where user_id = p_student_id
    )
  );
end;
$$ language plpgsql security definer;
```

---

## ⚠️ Errores Comunes y Soluciones

### Error: "relation already exists"
```sql
-- ❌ Problema:
create table public.reviews (...);

-- ✅ Solución:
create table if not exists public.reviews (...);
```

### Error: "function already exists"
```sql
-- ❌ Problema:
create function public.get_students() ...

-- ✅ Solución:
create or replace function public.get_students() ...
```

### Error: "column already exists"
```sql
-- ❌ Problema:
alter table courses add column thumbnail_url text;

-- ✅ Solución:
alter table courses 
  add column if not exists thumbnail_url text;
```

---

## 🔄 Cómo Revertir una Migración

Si agregaste algo y quieres quitarlo:

```sql
-- Ejemplo: Revertir 004_add_reviews.sql

-- 1. Crear archivo: 005_rollback_reviews.sql

-- Eliminar tabla
drop table if exists public.reviews cascade;

-- Eliminar funciones relacionadas
drop function if exists public.get_course_reviews(uuid);

-- ✅ Listo, reviews eliminados
```

---

## 📊 Tu Flujo de Trabajo Ideal

### 1. Necesitas nueva feature:
```
Quiero agregar certificados
```

### 2. Creas nueva migración:
```
supabase/migrations/004_add_certificates.sql
```

### 3. Escribes el SQL:
```sql
-- Usa: if not exists, or replace, etc.
create table if not exists certificates (...)
```

### 4. Ejecutas en Supabase:
```
SQL Editor → Pega el código → Run
```

### 5. Verificas:
```
Table Editor → Ver tabla certificates ✅
```

### 6. NO tocas archivos anteriores:
```
001, 002, 003 → NUNCA los modificas
```

---

## 🎓 Reglas de Oro

1. ✅ **Un archivo por feature** (no mezcles todo)
2. ✅ **Nombres descriptivos** (004_add_reviews.sql, no 004.sql)
3. ✅ **Comenta cada migración** (fecha, descripción)
4. ✅ **Usa `if not exists`** siempre
5. ✅ **Usa `or replace`** en funciones
6. ✅ **NUNCA edites archivos anteriores**
7. ✅ **Ejecuta EN ORDEN** (001, 002, 003...)
8. ✅ **Prueba en desarrollo primero**

---

## 📱 Para tu Plataforma (Profesor)

### Lo que ya tienes configurado:

#### Como Admin (Profesor):
```sql
-- Ver todos tus estudiantes
select * from public.get_all_students();

-- Ver perfil de un estudiante específico
select * from public.get_student_details('student-uuid-here');

-- Ver estadísticas de la plataforma
select * from public.get_platform_stats();

-- Ver actividad reciente
select * from public.get_recent_activity(20);

-- Buscar estudiante
select * from public.search_students('Juan');
```

#### Como Estudiante:
```sql
-- Solo ven su propio progreso ✅
-- Solo si están logueados ✅
-- Pueden navegar cursos sin login ✅
-- Pero progreso no se guarda sin login ✅
```

---

## ✅ Checklist de Verificación

Después de ejecutar las migraciones:

- [ ] ✅ 9 tablas creadas en Table Editor
- [ ] ✅ Todas las tablas tienen RLS activo (🔒)
- [ ] ✅ Puedes hacer login
- [ ] ✅ Dashboard funciona
- [ ] ✅ Progreso se guarda (solo logueados)
- [ ] ✅ Sin login puedes ver cursos
- [ ] ✅ Como admin puedes ver estudiantes

---

## 🚀 Siguiente Paso

1. **Ejecuta las 3 migraciones** en Supabase SQL Editor
2. **Ejecuta el seed**: `pnpm seed`
3. **Crea tu cuenta de admin**:
   ```sql
   -- En SQL Editor después de registrarte:
   update public.profiles
   set role = 'admin'
   where id = 'tu-user-id-aqui';
   ```
4. **¡Listo! Ya eres admin**

---

**🎉 Ahora sabes cómo agregar features sin romper nada!**

