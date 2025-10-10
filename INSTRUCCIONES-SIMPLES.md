# 🎯 Instrucciones Ultra Simples

## ✅ Ya está todo limpio

Ahora solo tienes **UNA carpeta** con **3 archivos**:

```
supabase/
└── migrations/          ← SOLO ESTA CARPETA
    ├── 001_initial_schema.sql
    ├── 002_rls_policies.sql
    └── 003_admin_dashboard.sql
```

---

## 📝 Pasos para Configurar (5 minutos)

### 1️⃣ Configura .env.local

Crea el archivo `.env.local` en la raíz:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tuproyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
TESTS=false
```

**¿Dónde conseguir las keys?**
- Supabase Dashboard → Settings → API

---

### 2️⃣ Ejecuta los 3 SQL (Manual)

**Ve a Supabase Dashboard → SQL Editor**

**Archivo 1:**
```
1. Abre: supabase/migrations/001_initial_schema.sql
2. Selecciona TODO (Ctrl+A)
3. Copia (Ctrl+C)
4. Pega en Supabase SQL Editor
5. Clic en "Run" ▶️
```

**Archivo 2:**
```
1. Abre: supabase/migrations/002_rls_policies.sql
2. Selecciona TODO → Copia → Pega
3. Clic en "Run" ▶️
```

**Archivo 3:**
```
1. Abre: supabase/migrations/003_admin_dashboard.sql
2. Selecciona TODO → Copia → Pega
3. Clic en "Run" ▶️
```

---

### 3️⃣ Pobla los datos

En tu terminal:

```bash
pnpm seed
```

Deberías ver:
```
✅ 6 cursos insertados
✅ 30 lecciones insertadas
✅ 12 quizzes insertados
✅ 6 tareas de práctica insertadas
```

---

### 4️⃣ Inicia la app

```bash
pnpm dev
```

Abre: http://localhost:3000

---

### 5️⃣ Regístrate y conviértete en admin

**A) Regístrate normalmente en la app**

**B) Ve a Supabase → SQL Editor y ejecuta:**

```sql
update public.profiles
set role = 'admin'
where id = (
  select id from public.profiles
  order by created_at asc
  limit 1
);
```

**C) Cierra sesión en la app y vuelve a entrar**

✅ ¡Ya eres admin (profesor)!

---

## 🎓 Funciones de Admin

Como admin puedes:

### Ver todos tus estudiantes:
```sql
select * from get_all_students();
```

### Ver perfil de un estudiante:
```sql
select * from get_student_details('student-uuid-aqui');
```

### Ver estadísticas:
```sql
select * from get_platform_stats();
```

---

## ✅ Checklist

- [ ] `.env.local` configurado
- [ ] 3 archivos SQL ejecutados
- [ ] `pnpm seed` ejecutado
- [ ] App corriendo en localhost:3000
- [ ] Registrado en la app
- [ ] Convertido a admin
- [ ] Funciona `get_all_students()`

---

## ❓ Si algo no funciona

1. **Lee**: `SETUP-SUPABASE.md` (más detallado)
2. **Lee**: `CONVERTIRME-EN-ADMIN.md` (troubleshooting)
3. **Lee**: `GUIA-MIGRACIONES.md` (entender migraciones)

---

**🚀 ¡Listo! Tu plataforma está funcionando.**

