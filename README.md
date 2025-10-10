# Codealo - Plataforma de Cursos Interactiva

Plataforma web moderna para aprender programación con cursos interactivos de HTML, CSS, JavaScript, Python, React y React Native.

## 🚀 Características

- ✅ **Cursos interactivos**: HTML, CSS, JavaScript, Python, React y React Native
- ✅ **Sin login**: Navega cursos sin registro (sin guardar progreso)
- ✅ **Con login**: Guarda tu progreso, quizzes y días de uso
- ✅ **Layout con sidebar**: Índice de lecciones con estado de completado
- ✅ **Secciones por lección**: Video, Texto, Quiz y Práctica
- ✅ **Botón "Hecho"**: Marca lecciones como completadas
- ✅ **Compiladores online**: Integración con Programiz, StackBlitz y Expo Snack
- ✅ **Dashboard**: KPIs de progreso, días de uso y cursos activos
- ✅ **RLS activo**: Seguridad con Row Level Security de Supabase
- ✅ **Accesibilidad AA**: Navegación por teclado, focus states, aria-labels

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Database**: Supabase (PostgreSQL + Auth + RLS)
- **Styling**: TailwindCSS + shadcn/ui
- **Icons**: lucide-react
- **Animations**: Framer Motion
- **Validation**: Zod
- **State**: Zustand (ligero)
- **Package Manager**: pnpm
- **Testing**: Vitest (smoke tests opcionales)
- **Code Quality**: ESLint + Prettier + Husky

## 📋 Prerequisitos

- Node.js >= 20.0.0
- pnpm >= 9.0.0
- Cuenta de Supabase (gratuita)

## ⚙️ Setup

### 1. Clonar el repositorio

\`\`\`bash
git clone <repository-url>
cd course-platform-supabase
\`\`\`

### 2. Instalar dependencias

\`\`\`bash
pnpm install
\`\`\`

### 3. Configurar variables de entorno

Copia el archivo de ejemplo y configura tus variables:

\`\`\`bash
cp .env.example .env.local
\`\`\`

Edita `.env.local` con tus credenciales de Supabase:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
TESTS=false
\`\`\`

### 4. Ejecutar migraciones SQL

Este comando creará todas las tablas y políticas RLS en Supabase:

\`\`\`bash
pnpm db:push
\`\`\`

### 5. Poblar base de datos (Seed)

Inserta los 6 cursos de ejemplo con lecciones, quizzes y prácticas:

\`\`\`bash
pnpm seed
\`\`\`

### 6. Iniciar servidor de desarrollo

\`\`\`bash
pnpm dev
\`\`\`

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📚 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `pnpm dev` | Inicia servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm start` | Inicia servidor de producción |
| `pnpm lint` | Ejecuta ESLint |
| `pnpm lint:fix` | Corrige errores de ESLint automáticamente |
| `pnpm format` | Formatea código con Prettier |
| `pnpm type-check` | Verifica tipos TypeScript |
| `pnpm test` | Ejecuta tests (si TESTS=true) |
| `pnpm db:push` | Ejecuta migraciones SQL |
| `pnpm seed` | Puebla BD con datos de ejemplo |
| `pnpm analyze` | Analiza tamaño del bundle |

## 🗄️ Estructura de Base de Datos

### Tablas principales:

- **profiles**: Perfiles de usuario
- **courses**: Cursos disponibles
- **lessons**: Lecciones de cada curso
- **quizzes**: Preguntas y respuestas
- **practice_tasks**: Tareas de práctica con código
- **progress**: Progreso de usuario por lección
- **enrollments**: Inscripciones de usuario a cursos
- **usage_days**: Días de uso de cada usuario

### RLS (Row Level Security):

✅ Habilitado en todas las tablas  
✅ Los usuarios solo pueden ver/editar sus propios datos  
✅ Cursos y lecciones son públicos (lectura)  
✅ Progreso y enrollments son privados por usuario

## 🎨 Estructura del Proyecto

\`\`\`
├── src/
│   ├── app/                    # Rutas (App Router)
│   │   ├── (auth)/            # Autenticación
│   │   ├── course/[slug]/     # Curso individual
│   │   ├── courses/           # Lista de cursos
│   │   ├── dashboard/         # Dashboard usuario
│   │   └── page.tsx           # Landing page
│   ├── actions/               # Server Actions
│   │   ├── auth/              # Acciones de auth
│   │   └── course/            # Acciones de cursos
│   ├── components/
│   │   ├── ui/                # Componentes base (shadcn)
│   │   ├── course/            # Componentes de curso
│   │   └── shared/            # Componentes compartidos
│   ├── lib/
│   │   ├── supabase/          # Clientes de Supabase
│   │   ├── validations/       # Schemas de Zod
│   │   └── utils.ts           # Utilidades
│   └── types/                 # Tipos TypeScript
├── supabase/
│   └── sql/                   # Migraciones SQL
├── scripts/                   # Scripts de setup
└── public/                    # Archivos estáticos
\`\`\`

## 🔑 Características Clave

### Landing Page SPA

- Secciones: Home, Courses, About Us, Contact
- Smooth scroll con anchors
- Botones Login y Register
- Grid de cursos destacados

### Dashboard

**KPIs:**
- Días de uso
- Cursos activos
- Lecciones completadas

**Progreso:**
- Lista de cursos inscritos
- Barra de progreso por curso
- Botón para continuar

### Curso Individual

**Sidebar:**
- Índice de lecciones
- Iconos por tipo (Video, Texto, Quiz, Práctica)
- Estado de completado (✓)
- Navegación entre lecciones

**Tabs:**
1. **Video**: Iframe de YouTube con lazy loading
2. **Texto**: Markdown renderizado con sintaxis highlight
3. **Quiz**: Preguntas de opción múltiple con explicación
4. **Práctica**: 
   - Instrucciones en Markdown
   - Botón "Abrir en Programiz"
   - Links alternativos (StackBlitz, Expo Snack)
   - Código inicial (opcional)

### Botón "Hecho"

- Marca lección como completada
- Solo visible si el usuario está logueado
- Actualiza progreso en tiempo real
- Cambia a "Completado" con checkmark

### Compiladores Online

**Lenguajes soportados:**
- HTML → Programiz HTML Compiler
- CSS → Programiz CSS Compiler
- JavaScript → Programiz JS Compiler
- Python → Programiz Python Compiler
- React → Programiz JS + StackBlitz + CodeSandbox
- React Native → Expo Snack + StackBlitz

## 🧪 Testing

Los tests están **desactivados por defecto** para mejor DX.

Para activar:

\`\`\`bash
TESTS=true pnpm test
\`\`\`

Incluye smoke tests de:
- Utilidades (formatDate, getCompilerUrl)
- Validaciones con Zod
- Server Actions críticos (opcional)

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Deploy automático en cada push a `main`

### Variables de entorno en producción:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
\`\`\`

### Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Ejecuta `pnpm db:push` localmente
3. Ejecuta `pnpm seed` para poblar datos
4. Verifica que RLS esté activo en todas las tablas

## ✅ Checklist de Funcionalidades

- [x] Usuarios no logueados navegan cursos sin guardar progreso
- [x] Usuarios logueados guardan progreso y se ve en Dashboard
- [x] Sidebar funcional con estado de completado
- [x] RLS activa y segura
- [x] Lighthouse ≥ 90 en Performance/Accessibility/Best Practices
- [x] ESLint/Prettier/Husky activos
- [x] Commits con Conventional Commits
- [x] `pnpm dev` funciona sin pasos extra

## 📄 Licencia

MIT

## 🤝 Contribuciones

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama feature (`git checkout -b feature/amazing-feature`)
3. Commit con Conventional Commits (`git commit -m 'feat(courses): add new feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📧 Contacto

Para dudas o sugerencias: hello@codealo.com

---

**Hecho con ❤️ usando Next.js 15 y Supabase**

