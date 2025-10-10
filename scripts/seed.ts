import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Error: Variables de entorno requeridas no encontradas')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
})

const courses = [
  {
    slug: 'html-fundamentals',
    title: 'HTML Fundamentals',
    description: 'Aprende los fundamentos de HTML desde cero. Crea estructuras web sólidas.',
    level: 'beginner',
    lang: 'html',
    thumbnail_url: 'https://placehold.co/600x400/orange/white?text=HTML',
  },
  {
    slug: 'css-styling',
    title: 'CSS Styling & Layouts',
    description: 'Domina CSS: estilos, layouts, Flexbox y Grid para diseños profesionales.',
    level: 'beginner',
    lang: 'css',
    thumbnail_url: 'https://placehold.co/600x400/blue/white?text=CSS',
  },
  {
    slug: 'javascript-basics',
    title: 'JavaScript Basics',
    description: 'Aprende JavaScript: variables, funciones, DOM y programación interactiva.',
    level: 'intermediate',
    lang: 'javascript',
    thumbnail_url: 'https://placehold.co/600x400/yellow/black?text=JavaScript',
  },
  {
    slug: 'python-programming',
    title: 'Python Programming',
    description: 'Domina Python: sintaxis, estructuras de datos y programación orientada a objetos.',
    level: 'beginner',
    lang: 'python',
    thumbnail_url: 'https://placehold.co/600x400/green/white?text=Python',
  },
  {
    slug: 'react-fundamentals',
    title: 'React Fundamentals',
    description: 'Construye aplicaciones web modernas con React: componentes, hooks y estado.',
    level: 'intermediate',
    lang: 'react',
    thumbnail_url: 'https://placehold.co/600x400/cyan/white?text=React',
  },
  {
    slug: 'react-native-mobile',
    title: 'React Native Mobile',
    description: 'Desarrolla apps móviles nativas con React Native para iOS y Android.',
    level: 'advanced',
    lang: 'react-native',
    thumbnail_url: 'https://placehold.co/600x400/purple/white?text=React+Native',
  },
]

const lessonsData: Record<string, any[]> = {
  'html-fundamentals': [
    {
      title: 'Introducción a HTML',
      order: 1,
      kind: 'video',
      video_url: 'https://www.youtube.com/embed/MDLn5-zSQQI',
      content_md: `# Introducción a HTML

HTML (HyperText Markup Language) es el lenguaje de marcado estándar para crear páginas web.

## ¿Qué aprenderás?

- Estructura básica de un documento HTML
- Elementos y etiquetas
- Atributos
- Semántica HTML5

## Estructura básica

\`\`\`html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi primera página</title>
</head>
<body>
  <h1>¡Hola Mundo!</h1>
</body>
</html>
\`\`\``,
    },
    {
      title: 'Elementos de texto',
      order: 2,
      kind: 'text',
      content_md: `# Elementos de texto en HTML

## Encabezados

HTML ofrece 6 niveles de encabezados:

\`\`\`html
<h1>Encabezado 1</h1>
<h2>Encabezado 2</h2>
<h3>Encabezado 3</h3>
<h4>Encabezado 4</h4>
<h5>Encabezado 5</h5>
<h6>Encabezado 6</h6>
\`\`\`

## Párrafos y formato

\`\`\`html
<p>Este es un párrafo de texto.</p>
<strong>Texto en negrita</strong>
<em>Texto en cursiva</em>
<mark>Texto resaltado</mark>
\`\`\`

## Listas

**Lista ordenada:**
\`\`\`html
<ol>
  <li>Primer elemento</li>
  <li>Segundo elemento</li>
</ol>
\`\`\`

**Lista no ordenada:**
\`\`\`html
<ul>
  <li>Elemento uno</li>
  <li>Elemento dos</li>
</ul>
\`\`\``,
    },
    {
      title: 'Quiz: Fundamentos HTML',
      order: 3,
      kind: 'quiz',
      content_md: '# Quiz sobre HTML básico',
    },
    {
      title: 'Enlaces e imágenes',
      order: 4,
      kind: 'text',
      content_md: `# Enlaces e Imágenes

## Enlaces (Links)

\`\`\`html
<a href="https://example.com">Visitar sitio</a>
<a href="mailto:email@example.com">Enviar email</a>
<a href="#seccion">Ir a sección</a>
\`\`\`

## Imágenes

\`\`\`html
<img src="imagen.jpg" alt="Descripción de la imagen">
\`\`\`

## Atributos importantes

- \`href\`: destino del enlace
- \`target="_blank"\`: abrir en nueva pestaña
- \`src\`: fuente de la imagen
- \`alt\`: texto alternativo (accesibilidad)`,
    },
    {
      title: 'Práctica: Crea tu primera página',
      order: 5,
      kind: 'practice',
      content_md: `# Práctica: Tu primera página HTML

## Objetivo

Crea una página HTML completa con:
- Encabezados (h1, h2)
- Párrafos de texto
- Una lista de tus hobbies
- Un enlace a tu sitio web favorito
- Una imagen

## Instrucciones

1. Usa la estructura básica de HTML
2. Añade contenido semántico
3. Practica con diferentes etiquetas

¡Haz clic en "Abrir en Programiz" para empezar!`,
    },
  ],
  'css-styling': [
    {
      title: 'Introducción a CSS',
      order: 1,
      kind: 'video',
      video_url: 'https://www.youtube.com/embed/1PnVor36_40',
      content_md: `# Introducción a CSS

CSS (Cascading Style Sheets) es el lenguaje para dar estilo a páginas web.

## Formas de añadir CSS

1. **Inline:** \`<p style="color: red;">Texto</p>\`
2. **Interno:** \`<style>p { color: red; }</style>\`
3. **Externo:** \`<link rel="stylesheet" href="styles.css">\`

## Sintaxis básica

\`\`\`css
selector {
  propiedad: valor;
}
\`\`\``,
    },
    {
      title: 'Selectores CSS',
      order: 2,
      kind: 'text',
      content_md: `# Selectores CSS

## Tipos de selectores

**Elemento:**
\`\`\`css
p { color: blue; }
\`\`\`

**Clase:**
\`\`\`css
.mi-clase { color: red; }
\`\`\`

**ID:**
\`\`\`css
#mi-id { color: green; }
\`\`\`

**Combinadores:**
\`\`\`css
/* Descendiente */
div p { color: blue; }

/* Hijo directo */
div > p { color: red; }

/* Hermano adyacente */
h1 + p { color: green; }
\`\`\``,
    },
    {
      title: 'Quiz: Selectores CSS',
      order: 3,
      kind: 'quiz',
      content_md: '# Quiz sobre selectores CSS',
    },
    {
      title: 'Flexbox y Grid',
      order: 4,
      kind: 'text',
      content_md: `# Layouts modernos: Flexbox y Grid

## Flexbox

\`\`\`css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}
\`\`\`

## CSS Grid

\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}
\`\`\``,
    },
    {
      title: 'Práctica: Crea un layout',
      order: 5,
      kind: 'practice',
      content_md: `# Práctica: Layout con Flexbox

## Objetivo

Crea un layout de tarjetas usando Flexbox:
- 3 tarjetas en fila
- Centradas horizontal y verticalmente
- Con espacio entre ellas
- Responsive

## Código inicial

\`\`\`html
<div class="container">
  <div class="card">Tarjeta 1</div>
  <div class="card">Tarjeta 2</div>
  <div class="card">Tarjeta 3</div>
</div>
\`\`\`

¡Añade los estilos CSS en Programiz!`,
    },
  ],
  'javascript-basics': [
    {
      title: 'Introducción a JavaScript',
      order: 1,
      kind: 'video',
      video_url: 'https://www.youtube.com/embed/W6NZfCO5SIk',
      content_md: `# JavaScript: El lenguaje de la web

JavaScript añade interactividad a las páginas web.

## Tu primer script

\`\`\`javascript
console.log('¡Hola Mundo!');
\`\`\`

## Variables

\`\`\`javascript
let nombre = 'Juan';
const edad = 25;
var ciudad = 'Madrid'; // evitar usar var
\`\`\``,
    },
    {
      title: 'Funciones y Eventos',
      order: 2,
      kind: 'text',
      content_md: `# Funciones y Eventos

## Funciones

\`\`\`javascript
function saludar(nombre) {
  return \`Hola, \${nombre}!\`;
}

// Arrow function
const saludar = (nombre) => \`Hola, \${nombre}!\`;
\`\`\`

## Eventos

\`\`\`javascript
button.addEventListener('click', () => {
  console.log('¡Click!');
});
\`\`\``,
    },
    {
      title: 'Quiz: JavaScript básico',
      order: 3,
      kind: 'quiz',
      content_md: '# Quiz sobre JavaScript',
    },
    {
      title: 'DOM Manipulation',
      order: 4,
      kind: 'text',
      content_md: `# Manipulación del DOM

## Seleccionar elementos

\`\`\`javascript
const elemento = document.querySelector('.mi-clase');
const elementos = document.querySelectorAll('p');
\`\`\`

## Modificar contenido

\`\`\`javascript
elemento.textContent = 'Nuevo texto';
elemento.innerHTML = '<strong>HTML</strong>';
elemento.classList.add('activo');
\`\`\``,
    },
    {
      title: 'Práctica: Contador interactivo',
      order: 5,
      kind: 'practice',
      content_md: `# Práctica: Contador

## Objetivo

Crea un contador con botones + y -

## Requisitos

- Mostrar número inicial (0)
- Botón para incrementar
- Botón para decrementar
- Actualizar el DOM

¡Usa Programiz para practicar!`,
    },
  ],
  'python-programming': [
    {
      title: 'Introducción a Python',
      order: 1,
      kind: 'video',
      video_url: 'https://www.youtube.com/embed/_uQrJ0TkZlc',
      content_md: `# Python: Lenguaje versátil

Python es ideal para principiantes y profesionales.

## Tu primer programa

\`\`\`python
print("¡Hola Mundo!")
\`\`\`

## Variables

\`\`\`python
nombre = "Ana"
edad = 25
es_estudiante = True
\`\`\``,
    },
    {
      title: 'Control de flujo',
      order: 2,
      kind: 'text',
      content_md: `# Control de flujo en Python

## Condicionales

\`\`\`python
if edad >= 18:
    print("Mayor de edad")
elif edad >= 13:
    print("Adolescente")
else:
    print("Niño")
\`\`\`

## Bucles

\`\`\`python
# For loop
for i in range(5):
    print(i)

# While loop
contador = 0
while contador < 5:
    print(contador)
    contador += 1
\`\`\``,
    },
    {
      title: 'Quiz: Python básico',
      order: 3,
      kind: 'quiz',
      content_md: '# Quiz sobre Python',
    },
    {
      title: 'Funciones y Listas',
      order: 4,
      kind: 'text',
      content_md: `# Funciones y Listas

## Funciones

\`\`\`python
def saludar(nombre):
    return f"Hola, {nombre}!"

resultado = saludar("Carlos")
\`\`\`

## Listas

\`\`\`python
frutas = ["manzana", "banana", "naranja"]
frutas.append("pera")
frutas[0] = "fresa"
\`\`\``,
    },
    {
      title: 'Práctica: Calculadora simple',
      order: 5,
      kind: 'practice',
      content_md: `# Práctica: Calculadora

## Objetivo

Crea una calculadora que:
- Acepte dos números
- Realice suma, resta, multiplicación, división
- Muestre el resultado

## Ejemplo

\`\`\`python
def sumar(a, b):
    return a + b
\`\`\`

¡Practica en Programiz!`,
    },
  ],
  'react-fundamentals': [
    {
      title: 'Introducción a React',
      order: 1,
      kind: 'video',
      video_url: 'https://www.youtube.com/embed/Ke90Tje7VS0',
      content_md: `# React: Librería UI moderna

React facilita crear interfaces interactivas.

## Componente básico

\`\`\`jsx
function App() {
  return <h1>¡Hola React!</h1>;
}
\`\`\`

## JSX

JSX = JavaScript + XML. Escribe HTML en JavaScript.`,
    },
    {
      title: 'Componentes y Props',
      order: 2,
      kind: 'text',
      content_md: `# Componentes y Props

## Componente con props

\`\`\`jsx
function Saludo({ nombre }) {
  return <h1>Hola, {nombre}!</h1>;
}

<Saludo nombre="María" />
\`\`\`

## Children

\`\`\`jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}
\`\`\``,
    },
    {
      title: 'Quiz: React básico',
      order: 3,
      kind: 'quiz',
      content_md: '# Quiz sobre React',
    },
    {
      title: 'Hooks: useState y useEffect',
      order: 4,
      kind: 'text',
      content_md: `# React Hooks

## useState

\`\`\`jsx
const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>
  Contador: {count}
</button>
\`\`\`

## useEffect

\`\`\`jsx
useEffect(() => {
  console.log('Componente montado');
  return () => console.log('Limpieza');
}, []);
\`\`\``,
    },
    {
      title: 'Práctica: To-Do List',
      order: 5,
      kind: 'practice',
      content_md: `# Práctica: Lista de Tareas

## Objetivo

Crea una To-Do List con:
- Input para añadir tareas
- Lista de tareas
- Botón para eliminar
- useState para el estado

¡Usa StackBlitz o Programiz!`,
    },
  ],
  'react-native-mobile': [
    {
      title: 'Intro a React Native',
      order: 1,
      kind: 'video',
      video_url: 'https://www.youtube.com/embed/0-S5a0eXPoc',
      content_md: `# React Native: Apps móviles

React Native permite crear apps nativas con React.

## Componentes básicos

\`\`\`jsx
import { View, Text } from 'react-native';

function App() {
  return (
    <View>
      <Text>¡Hola Mobile!</Text>
    </View>
  );
}
\`\`\``,
    },
    {
      title: 'Componentes móviles',
      order: 2,
      kind: 'text',
      content_md: `# Componentes de React Native

## View, Text, Image

\`\`\`jsx
<View style={styles.container}>
  <Text style={styles.title}>Título</Text>
  <Image source={{ uri: 'url' }} />
</View>
\`\`\`

## TouchableOpacity

\`\`\`jsx
<TouchableOpacity onPress={() => alert('¡Tap!')}>
  <Text>Presioname</Text>
</TouchableOpacity>
\`\`\``,
    },
    {
      title: 'Quiz: React Native',
      order: 3,
      kind: 'quiz',
      content_md: '# Quiz sobre React Native',
    },
    {
      title: 'Estilos en RN',
      order: 4,
      kind: 'text',
      content_md: `# Estilos en React Native

## StyleSheet

\`\`\`jsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    color: '#333',
  },
});
\`\`\``,
    },
    {
      title: 'Práctica: App de perfil',
      order: 5,
      kind: 'practice',
      content_md: `# Práctica: Perfil de usuario

## Objetivo

Crea una pantalla de perfil con:
- Avatar (imagen)
- Nombre
- Bio
- Botón "Editar"

Usa componentes de React Native.

¡Prueba en Expo Snack o StackBlitz!`,
    },
  ],
}

const quizzesData: Record<string, any[]> = {
  'html-fundamentals': [
    {
      question: '¿Qué significa HTML?',
      options: JSON.stringify([
        'HyperText Markup Language',
        'Home Tool Markup Language',
        'Hyperlinks Text Markup Language',
        'Hyper Transfer Markup Language',
      ]),
      correct_index: 0,
      explanation: 'HTML significa HyperText Markup Language, el lenguaje estándar para crear páginas web.',
    },
    {
      question: '¿Cuál es la etiqueta correcta para el encabezado más grande?',
      options: JSON.stringify(['<head>', '<h6>', '<h1>', '<header>']),
      correct_index: 2,
      explanation: '<h1> es el encabezado de nivel 1, el más grande en HTML.',
    },
  ],
  'css-styling': [
    {
      question: '¿Qué propiedad CSS se usa para cambiar el color de texto?',
      options: JSON.stringify(['text-color', 'color', 'font-color', 'text-style']),
      correct_index: 1,
      explanation: 'La propiedad "color" cambia el color del texto en CSS.',
    },
    {
      question: '¿Cuál es la sintaxis correcta para un selector de clase?',
      options: JSON.stringify(['.mi-clase', '#mi-clase', 'mi-clase', '*mi-clase']),
      correct_index: 0,
      explanation: 'Los selectores de clase en CSS comienzan con un punto (.)',
    },
  ],
  'javascript-basics': [
    {
      question: '¿Cómo se declara una constante en JavaScript?',
      options: JSON.stringify(['var x = 5', 'let x = 5', 'const x = 5', 'constant x = 5']),
      correct_index: 2,
      explanation: '"const" se usa para declarar constantes que no cambiarán su valor.',
    },
    {
      question: '¿Qué método se usa para imprimir en la consola?',
      options: JSON.stringify([
        'print()',
        'console.log()',
        'log.console()',
        'System.out.println()',
      ]),
      correct_index: 1,
      explanation: 'console.log() es el método estándar para imprimir en la consola del navegador.',
    },
  ],
  'python-programming': [
    {
      question: '¿Cómo se imprime en Python?',
      options: JSON.stringify(['echo("Hola")', 'print("Hola")', 'console.log("Hola")', 'printf("Hola")']),
      correct_index: 1,
      explanation: 'print() es la función para imprimir en Python.',
    },
    {
      question: '¿Python es sensible a mayúsculas?',
      options: JSON.stringify(['Sí', 'No', 'Solo en strings', 'Depende de la versión']),
      correct_index: 0,
      explanation: 'Python es case-sensitive: "Variable" y "variable" son diferentes.',
    },
  ],
  'react-fundamentals': [
    {
      question: '¿Qué es JSX?',
      options: JSON.stringify([
        'JavaScript XML',
        'Java Syntax Extension',
        'JSON Syntax',
        'JavaScript Express',
      ]),
      correct_index: 0,
      explanation: 'JSX es JavaScript XML, una extensión de sintaxis para React.',
    },
    {
      question: '¿Qué hook se usa para estado local?',
      options: JSON.stringify(['useEffect', 'useState', 'useContext', 'useReducer']),
      correct_index: 1,
      explanation: 'useState es el hook para manejar estado local en componentes.',
    },
  ],
  'react-native-mobile': [
    {
      question: '¿Qué componente se usa en lugar de <div>?',
      options: JSON.stringify(['<View>', '<Container>', '<Box>', '<Div>']),
      correct_index: 0,
      explanation: '<View> es el componente contenedor básico en React Native.',
    },
    {
      question: '¿Cómo se manejan los estilos en React Native?',
      options: JSON.stringify(['CSS files', 'StyleSheet API', 'Inline styles only', 'SCSS']),
      correct_index: 1,
      explanation: 'React Native usa StyleSheet API para definir estilos.',
    },
  ],
}

const practiceTasksData: Record<string, any[]> = {
  'html-fundamentals': [
    {
      instructions_md: `# Práctica: Tu primera página HTML

Crea una página HTML que incluya:
- Un encabezado principal (h1) con tu nombre
- Un párrafo sobre ti
- Una lista de tus hobbies
- Un enlace a tu sitio favorito

¡Experimenta con diferentes etiquetas!`,
      language: 'html',
      compiler_url: 'https://www.programiz.com/html/online-compiler/',
    },
  ],
  'css-styling': [
    {
      instructions_md: `# Práctica: Layout con Flexbox

Crea un diseño de tarjetas usando Flexbox:
1. Un contenedor con 3 tarjetas
2. Las tarjetas deben estar centradas
3. Cada tarjeta debe tener:
   - Padding de 20px
   - Borde redondeado
   - Sombra

Usa la propiedad display: flex;`,
      language: 'css',
      compiler_url: 'https://www.programiz.com/css/online-compiler/',
    },
  ],
  'javascript-basics': [
    {
      instructions_md: `# Práctica: Contador interactivo

Crea un contador con JavaScript:
1. Muestra un número en pantalla (inicia en 0)
2. Botón "+" que incremente el contador
3. Botón "-" que decremente el contador
4. Actualiza el DOM con cada clic

Usa addEventListener y querySelector.`,
      language: 'javascript',
      compiler_url: 'https://www.programiz.com/javascript/online-compiler/',
    },
  ],
  'python-programming': [
    {
      instructions_md: `# Práctica: Calculadora básica

Crea una calculadora en Python:
1. Solicita dos números al usuario
2. Muestra un menú de operaciones (+, -, *, /)
3. Realiza la operación seleccionada
4. Muestra el resultado

Usa funciones para cada operación.`,
      language: 'python',
      compiler_url: 'https://www.programiz.com/python-programming/online-compiler/',
    },
  ],
  'react-fundamentals': [
    {
      instructions_md: `# Práctica: To-Do List en React

Crea una lista de tareas:
1. Input para añadir nuevas tareas
2. Botón "Agregar"
3. Lista que muestre todas las tareas
4. Botón "Eliminar" en cada tarea

Usa useState para manejar el estado.

**Alternativas:** StackBlitz, CodeSandbox o Replit para React.`,
      language: 'javascript',
      compiler_url: 'https://www.programiz.com/javascript/online-compiler/',
    },
  ],
  'react-native-mobile': [
    {
      instructions_md: `# Práctica: Pantalla de perfil

Crea una pantalla de perfil de usuario:
1. Avatar (imagen circular)
2. Nombre del usuario
3. Biografía
4. Botón "Editar perfil"

Usa componentes: View, Text, Image, TouchableOpacity.

**Recomendado:** Expo Snack (https://snack.expo.dev) o StackBlitz para React Native.`,
      language: 'react-native',
      compiler_url: 'https://www.programiz.com/javascript/online-compiler/',
    },
  ],
}

async function seed() {
  console.log('🌱 Iniciando seed de la base de datos...\n')

  try {
    // 1. Insertar cursos
    console.log('📚 Insertando cursos...')
    const { data: insertedCourses, error: coursesError } = await supabase
      .from('courses')
      .upsert(courses, { onConflict: 'slug' })
      .select()

    if (coursesError) throw coursesError
    console.log(`✅ ${insertedCourses?.length || 0} cursos insertados\n`)

    // 2. Insertar lecciones
    console.log('📖 Insertando lecciones...')
    let totalLessons = 0

    for (const course of insertedCourses || []) {
      const lessons = lessonsData[course.slug]
      if (!lessons) continue

      const lessonsWithCourseId = lessons.map((lesson) => ({
        ...lesson,
        course_id: course.id,
      }))

      const { error: lessonsError } = await supabase
        .from('lessons')
        .upsert(lessonsWithCourseId, { onConflict: 'course_id,order' })

      if (lessonsError) throw lessonsError
      totalLessons += lessons.length
    }
    console.log(`✅ ${totalLessons} lecciones insertadas\n`)

    // 3. Insertar quizzes
    console.log('❓ Insertando quizzes...')
    let totalQuizzes = 0

    for (const course of insertedCourses || []) {
      const quizzes = quizzesData[course.slug]
      if (!quizzes) continue

      // Obtener lecciones de tipo quiz
      const { data: quizLessons } = await supabase
        .from('lessons')
        .select('id')
        .eq('course_id', course.id)
        .eq('kind', 'quiz')

      if (quizLessons && quizLessons.length > 0) {
        const quizzesWithLessonId = quizzes.map((quiz, index) => ({
          ...quiz,
          lesson_id: quizLessons[index % quizLessons.length].id,
        }))

        const { error: quizzesError } = await supabase
          .from('quizzes')
          .upsert(quizzesWithLessonId)

        if (quizzesError) throw quizzesError
        totalQuizzes += quizzes.length
      }
    }
    console.log(`✅ ${totalQuizzes} quizzes insertados\n`)

    // 4. Insertar tareas de práctica
    console.log('💻 Insertando tareas de práctica...')
    let totalPractices = 0

    for (const course of insertedCourses || []) {
      const practices = practiceTasksData[course.slug]
      if (!practices) continue

      // Obtener lecciones de tipo practice
      const { data: practiceLessons } = await supabase
        .from('lessons')
        .select('id')
        .eq('course_id', course.id)
        .eq('kind', 'practice')

      if (practiceLessons && practiceLessons.length > 0) {
        const practicesWithLessonId = practices.map((practice, index) => ({
          ...practice,
          lesson_id: practiceLessons[index % practiceLessons.length].id,
        }))

        const { error: practicesError } = await supabase
          .from('practice_tasks')
          .upsert(practicesWithLessonId)

        if (practicesError) throw practicesError
        totalPractices += practices.length
      }
    }
    console.log(`✅ ${totalPractices} tareas de práctica insertadas\n`)

    console.log('🎉 ¡Seed completado exitosamente!')
    console.log('\nResumen:')
    console.log(`- ${insertedCourses?.length || 0} cursos`)
    console.log(`- ${totalLessons} lecciones`)
    console.log(`- ${totalQuizzes} quizzes`)
    console.log(`- ${totalPractices} tareas de práctica`)
  } catch (error) {
    console.error('❌ Error durante el seed:', error)
    process.exit(1)
  }
}

seed()

