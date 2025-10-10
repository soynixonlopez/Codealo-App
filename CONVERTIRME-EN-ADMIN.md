# 👨‍🏫 Cómo Convertirte en Administrador (Profesor)

## 🎯 Objetivo
Necesitas ser **admin** para ver a tus estudiantes y gestionar la plataforma.

---

## 📝 Pasos Simples

### Opción 1: Al Registrarte (Recomendada)

#### Paso 1: Regístrate normalmente
```
1. Ve a http://localhost:3000/auth/register
2. Completa el formulario
3. Regístrate
```

#### Paso 2: Conviértete en admin
```
1. Ve a Supabase Dashboard → SQL Editor
2. Pega este código:
```

```sql
-- Cambiar el PRIMER usuario registrado a admin
update public.profiles
set role = 'admin'
where id = (
  select id from public.profiles
  order by created_at asc
  limit 1
);
```

```
3. Haz clic en "Run" ▶️
4. Deberías ver: "1 row updated"
```

#### Paso 3: Verifica
```
1. Cierra sesión en tu app
2. Vuelve a iniciar sesión
3. Ya eres admin! 🎉
```

---

### Opción 2: Usuario Específico

Si ya tienes tu cuenta creada y sabes tu email:

```sql
-- Reemplaza 'tu@email.com' con tu email real
update public.profiles
set role = 'admin'
where id = (
  select id from auth.users
  where email = 'tu@email.com'
);
```

---

### Opción 3: Por ID de Usuario

Si sabes tu user ID:

```sql
-- Reemplaza 'tu-user-id-aqui' con tu UUID real
update public.profiles
set role = 'admin'
where id = 'tu-user-id-aqui';
```

Para saber tu user ID:
```sql
-- Ver todos los usuarios
select id, email, full_name from auth.users;

-- Copia el ID del usuario que quieres hacer admin
```

---

## ✅ Verificar que Funciona

### En SQL Editor:
```sql
-- Ver tu rol actual
select id, full_name, role from public.profiles
where id = auth.uid();

-- Debería mostrar: role = 'admin'
```

### En la App:
Después de hacer login, intenta acceder a funciones de admin:

```sql
-- Probar función de admin
select * from public.get_all_students();

-- Si funciona, eres admin ✅
-- Si dice "Solo los administradores...", no eres admin ❌
```

---

## 🚨 Problema: No Funciona

### Si dice "no rows updated":

**Causa**: El usuario no existe en `public.profiles`

**Solución**:
```sql
-- 1. Verifica que existe en auth.users
select id, email from auth.users where email = 'tu@email.com';

-- 2. Si existe pero no en profiles, créalo:
insert into public.profiles (id, full_name, role)
values (
  (select id from auth.users where email = 'tu@email.com'),
  'Tu Nombre',
  'admin'
);
```

---

## 👥 Agregar Más Admins (Otros Profesores)

Si quieres que otro profesor también sea admin:

```sql
-- Opción 1: Por email
update public.profiles
set role = 'admin'
where id = (
  select id from auth.users
  where email = 'profesor2@email.com'
);

-- Opción 2: Por nombre
update public.profiles
set role = 'admin'
where lower(full_name) like '%juan%';
```

---

## 🔄 Revertir: Volver a Estudiante

Si quieres volver a ser estudiante:

```sql
update public.profiles
set role = 'student'
where id = auth.uid();
```

---

## 📊 Ver Todos los Admins

```sql
select id, full_name, role, created_at
from public.profiles
where role = 'admin'
and is_active = true;
```

---

## 🎯 Una Vez que Seas Admin

Podrás usar estas funciones:

### 1. Ver todos tus estudiantes
```typescript
const { data } = await supabase.rpc('get_all_students')
```

### 2. Ver perfil de un estudiante
```typescript
const { data } = await supabase.rpc('get_student_details', { 
  p_student_id: 'student-uuid' 
})
```

### 3. Ver estadísticas
```typescript
const { data } = await supabase.rpc('get_platform_stats')
```

### 4. Ver actividad reciente
```typescript
const { data } = await supabase.rpc('get_recent_activity', { 
  limit_count: 20 
})
```

### 5. Buscar estudiantes
```typescript
const { data } = await supabase.rpc('search_students', { 
  search_query: 'Juan' 
})
```

---

## 🛡️ Seguridad

**Solo los admins pueden:**
- ✅ Ver lista de estudiantes
- ✅ Ver progreso de cualquier estudiante
- ✅ Ver estadísticas de la plataforma
- ✅ Crear/editar cursos
- ✅ Crear/editar lecciones

**Los estudiantes:**
- ✅ Solo ven su propio progreso
- ❌ NO pueden ver otros estudiantes
- ❌ NO pueden ver estadísticas globales
- ❌ NO pueden crear cursos

---

## ✅ Checklist Final

- [ ] Regístrate en la app
- [ ] Ejecuta SQL para hacerte admin
- [ ] Cierra sesión y vuelve a entrar
- [ ] Prueba `get_all_students()` en SQL Editor
- [ ] Si funciona, eres admin ✅

---

**🎉 ¡Ahora eres administrador de tu plataforma!**

