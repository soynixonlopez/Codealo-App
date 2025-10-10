# 📊 Base de Datos - Migraciones

## 📁 Estructura

```
supabase/
└── migrations/
    ├── 001_initial_schema.sql      ✅ Base de datos
    ├── 002_rls_policies.sql        ✅ Seguridad
    └── 003_admin_dashboard.sql     ✅ Dashboard profesor
```

---

## 🚀 Cómo Ejecutar

### Opción 1: Manual en Supabase Dashboard (Recomendada)

1. Ve a [supabase.com](https://supabase.com) → Tu proyecto → **SQL Editor**

2. **Ejecuta en orden:**

   **001_initial_schema.sql**
   ```
   - Copia TODO el contenido
   - Pega en SQL Editor
   - Haz clic en "Run" ▶️
   ```

   **002_rls_policies.sql**
   ```
   - Copia TODO el contenido
   - Pega en SQL Editor
   - Haz clic en "Run" ▶️
   ```

   **003_admin_dashboard.sql**
   ```
   - Copia TODO el contenido
   - Pega en SQL Editor
   - Haz clic en "Run" ▶️
   ```

3. **Verifica** en Table Editor que todo esté creado

---

## 📋 Lo que Crea

### Migración 001: Schema Inicial

**9 Tablas:**
- ✅ `profiles` - Usuarios (estudiantes + admin)
- ✅ `courses` - Cursos
- ✅ `lessons` - Lecciones
- ✅ `quizzes` - Evaluaciones
- ✅ `practice_tasks` - Prácticas de código
- ✅ `progress` - Progreso (solo logueados)
- ✅ `enrollments` - Inscripciones (solo logueados)
- ✅ `usage_days` - Días de uso

**Funciones:**
- `update_updated_at()` - Actualiza timestamps
- `handle_new_user()` - Crea perfil automático
- `update_usage_days()` - Registra días activos
- `get_course_progress()` - Calcula progreso

### Migración 002: Seguridad (RLS)

**Roles:**
- 👨‍🏫 `admin` - Profesor (tú)
- 👨‍🎓 `student` - Estudiantes

**Políticas:**
- Admin ve TODO
- Estudiantes solo su progreso
- Contenido público (sin login)
- Progreso solo si está logueado

### Migración 003: Dashboard Admin

**Funciones para ti como profesor:**

```sql
-- Ver todos tus estudiantes
select * from get_all_students();

-- Ver perfil de un estudiante
select * from get_student_details('student-uuid');

-- Estadísticas de la plataforma
select * from get_platform_stats();

-- Actividad reciente
select * from get_recent_activity(20);

-- Buscar estudiante
select * from search_students('Juan');
```

---

## 👨‍🏫 Convertirte en Admin

Después de registrarte en la app:

```sql
-- En SQL Editor de Supabase:
update public.profiles
set role = 'admin'
where id = (
  select id from public.profiles
  order by created_at asc
  limit 1
);
```

✅ Cierra sesión y vuelve a entrar → Ya eres admin!

---

## 🔄 Próximas Migraciones (Futuro)

Cuando quieras agregar algo nuevo:

```
supabase/migrations/
├── 001_initial_schema.sql      ← No tocar
├── 002_rls_policies.sql        ← No tocar
├── 003_admin_dashboard.sql     ← No tocar
└── 004_add_something.sql       ← Crear nuevo archivo
```

**Regla:** NUNCA edites archivos anteriores, crea uno nuevo.

---

## ✅ Checklist de Verificación

Después de ejecutar las migraciones:

- [ ] 9 tablas en Table Editor
- [ ] Cada tabla con candado 🔒 (RLS activo)
- [ ] `pnpm seed` ejecutado
- [ ] Registrado en la app
- [ ] Convertido a admin (SQL)
- [ ] `get_all_students()` funciona

---

## 📚 Documentación Completa

Lee estos archivos en la raíz:
- **`SETUP-SUPABASE.md`** - Setup paso a paso
- **`CONVERTIRME-EN-ADMIN.md`** - Hacerte profesor
- **`GUIA-MIGRACIONES.md`** - Agregar features

---

**🎉 Tienes TODO lo que necesitas como profesor!**

