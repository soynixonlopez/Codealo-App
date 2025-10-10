# 🚀 Guía de Setup de Supabase - Paso a Paso

## 📋 Resumen

Tienes **dos opciones** para ejecutar los archivos SQL:
- ✅ **Opción A: Manual** (Recomendada - 100% confiable)
- ⚙️ **Opción B: Automática** (Requiere configuración extra)

---

## ✅ OPCIÓN A: Manual (RECOMENDADA)

### ⏱️ Tiempo estimado: 5 minutos

### Paso 1: Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Inicia sesión o regístrate
3. Haz clic en **"New Project"**
4. Completa:
   - **Name**: `codealo-platform` (o el que prefieras)
   - **Database Password**: Guárdala bien (ej: `TuPassword123!`)
   - **Region**: Elige la más cercana a ti
5. Haz clic en **"Create new project"**
6. ⏳ Espera 2-3 minutos mientras se crea

---

### Paso 2: Obtener credenciales

1. Una vez creado, ve a **Settings** ⚙️ (menú lateral)
2. Haz clic en **API**
3. Copia estos valores:

```
Project URL:
https://tuproyecto.supabase.co
👆 Copia esto

Project API keys:
anon public: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
👆 Copia esto (es largo)

service_role: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
👆 Copia esto (es largo y MUY secreto)
```

4. Pégalos en tu archivo `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tuproyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ... (tu anon key)
SUPABASE_SERVICE_ROLE_KEY=eyJ... (tu service role key)
NEXT_PUBLIC_APP_URL=http://localhost:3000
TESTS=false
```

---

### Paso 3: Ejecutar archivos SQL

#### 📄 3.1 Ejecutar `001_schema.sql`

1. En Supabase Dashboard, haz clic en **SQL Editor** 📝 (menú lateral)
2. Haz clic en **"New query"** o el botón **+**
3. Abre el archivo `supabase/sql/001_schema.sql` en VS Code
4. **Selecciona TODO** (Ctrl+A / Cmd+A)
5. **Copia** (Ctrl+C / Cmd+C)
6. Vuelve a Supabase y **pega** en el editor
7. Haz clic en el botón **"Run"** ▶️ (o presiona Ctrl+Enter)
8. ✅ Deberías ver: **"Success. No rows returned"**

#### 📄 3.2 Ejecutar `002_rls.sql`

1. En SQL Editor, crea otra **"New query"**
2. Abre el archivo `supabase/sql/002_rls.sql` en VS Code
3. **Selecciona TODO** → **Copia** → **Pega** en Supabase
4. Haz clic en **"Run"** ▶️
5. ✅ Deberías ver: **"Success. No rows returned"**

#### 📄 3.3 Ejecutar `003_utilities.sql`

1. En SQL Editor, crea otra **"New query"**
2. Abre el archivo `supabase/sql/003_utilities.sql` en VS Code
3. **Selecciona TODO** → **Copia** → **Pega** en Supabase
4. Haz clic en **"Run"** ▶️
5. ✅ Deberías ver: **"Success. No rows returned"**

---

### Paso 4: Verificar que funcionó

1. Ve a **Table Editor** 📊 (menú lateral)
2. Deberías ver estas **10 tablas**:
   - ✅ profiles
   - ✅ courses
   - ✅ lessons
   - ✅ quizzes
   - ✅ practice_tasks
   - ✅ progress
   - ✅ enrollments
   - ✅ usage_days
   - ✅ reviews
   - ✅ certificates

3. Cada tabla debe tener un **candado 🔒** (significa que RLS está activo)

4. Haz clic en cualquier tabla y verifica que tiene columnas

---

### Paso 5: Poblar datos de ejemplo

Ahora vuelve a tu terminal y ejecuta:

```bash
pnpm seed
```

Deberías ver:

```
🌱 Iniciando seed de la base de datos...

📚 Insertando cursos...
✅ 6 cursos insertados

📖 Insertando lecciones...
✅ 30 lecciones insertadas

❓ Insertando quizzes...
✅ 12 quizzes insertados

💻 Insertando tareas de práctica...
✅ 6 tareas de práctica insertadas

🎉 ¡Seed completado exitosamente!
```

---

### Paso 6: Verificar datos

1. Vuelve a **Table Editor** en Supabase
2. Haz clic en la tabla **courses**
3. Deberías ver **6 cursos**:
   - HTML Fundamentals
   - CSS Styling
   - JavaScript Basics
   - Python Programming
   - React Fundamentals
   - React Native Mobile

---

### Paso 7: Iniciar la aplicación

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000)

✅ Deberías ver:
- Landing page con los 6 cursos
- Botones Login y Register
- Todo funcionando perfectamente

---

## ⚙️ OPCIÓN B: Automática (Avanzada)

Si prefieres usar `pnpm db:push`, necesitas crear una función especial en Supabase primero:

### Paso 1: Crear función exec_sql

1. Ve a **SQL Editor** en Supabase
2. Pega este SQL:

```sql
create or replace function exec_sql(sql text)
returns void as $$
begin
  execute sql;
end;
$$ language plpgsql security definer;
```

3. Haz clic en **"Run"** ▶️

### Paso 2: Ejecutar comando

```bash
pnpm db:push
```

**Nota**: Esta opción puede fallar dependiendo de la complejidad del SQL. Si falla, usa la **Opción A (Manual)**.

---

## 🐛 Solución de Problemas

### Error: "relation does not exist"
**Causa**: Las tablas no se crearon correctamente.  
**Solución**: Ejecuta de nuevo los archivos SQL en orden (001, 002, 003).

### Error: "permission denied"
**Causa**: No usaste el `SUPABASE_SERVICE_ROLE_KEY`.  
**Solución**: Verifica que tu `.env.local` tiene el service role key correcto.

### Error en el seed: "violates foreign key constraint"
**Causa**: Las tablas no existen o están vacías.  
**Solución**: 
1. Verifica que ejecutaste los 3 archivos SQL
2. Ejecuta de nuevo `pnpm seed`

### No veo las tablas en Table Editor
**Causa**: El SQL no se ejecutó correctamente.  
**Solución**: 
1. Ve a SQL Editor
2. Ejecuta manualmente los archivos SQL
3. Mira la consola para ver errores específicos

### Error: "duplicate key value violates unique constraint"
**Causa**: Ya existen datos y estás intentando insertar de nuevo.  
**Solución**: 
```sql
-- En SQL Editor, ejecuta:
truncate table public.courses cascade;
-- Luego ejecuta pnpm seed de nuevo
```

---

## ✅ Checklist Final

Antes de continuar, verifica:

- [ ] ✅ `.env.local` configurado con las 3 keys de Supabase
- [ ] ✅ Archivo `001_schema.sql` ejecutado sin errores
- [ ] ✅ Archivo `002_rls.sql` ejecutado sin errores
- [ ] ✅ Archivo `003_utilities.sql` ejecutado sin errores
- [ ] ✅ 10 tablas visibles en Table Editor
- [ ] ✅ Cada tabla tiene RLS activo (candado 🔒)
- [ ] ✅ `pnpm seed` ejecutado exitosamente
- [ ] ✅ 6 cursos en la tabla `courses`
- [ ] ✅ `pnpm dev` funciona sin errores
- [ ] ✅ Landing page carga correctamente

---

## 📚 Próximos Pasos

Una vez que todo funcione:

1. **Registra un usuario**: Ve a `/auth/register`
2. **Explora el dashboard**: Ve a `/dashboard`
3. **Toma un curso**: Haz clic en cualquier curso
4. **Marca lecciones como completadas**: Botón "Hecho"
5. **Verifica tu progreso**: Vuelve al dashboard

---

## 🎯 Resumen de Comandos

```bash
# 1. Instalar dependencias
pnpm install

# 2. Copiar .env.example
cp .env.example .env.local

# 3. Configurar .env.local (manualmente)
# Edita el archivo con tus credenciales de Supabase

# 4. Ejecutar SQL (manualmente en Supabase Dashboard)
# O usar: pnpm db:push (si configuraste exec_sql)

# 5. Poblar datos
pnpm seed

# 6. Iniciar desarrollo
pnpm dev
```

---

## 💡 Tips

1. **Guarda tu Database Password**: La necesitarás si quieres conectarte con otras herramientas
2. **Nunca expongas el SERVICE_ROLE_KEY**: Es como el password de root
3. **Usa el SQL Editor con frecuencia**: Es muy útil para debugging
4. **Haz backups**: Supabase tiene backups automáticos, pero puedes exportar también

---

## 🆘 ¿Necesitas Ayuda?

Si algo no funciona:

1. **Verifica la consola**: Busca errores específicos
2. **Revisa el SQL Editor en Supabase**: Ver si hay errores en las queries
3. **Chequea los logs**: En Supabase Dashboard → Logs
4. **Lee los mensajes de error**: Usualmente son claros

---

**🎉 ¡Listo! Tu base de datos está configurada y lista para usar.**

