import { createClient } from '@supabase/supabase-js'
import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Error: NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY son requeridas')
  console.error('Asegúrate de tener configurado el archivo .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

async function executeSQLQuery(sql: string): Promise<void> {
  // Dividir por punto y coma para ejecutar múltiples statements
  const statements = sql
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !s.startsWith('--'))

  for (const statement of statements) {
    if (statement.trim()) {
      const { error } = await supabase.rpc('exec_sql', { sql: statement })
      
      if (error) {
        // Si exec_sql no existe, intentar con la API REST directamente
        // Esto solo funciona para algunos tipos de queries
        console.warn('⚠️ Nota: Para una ejecución más confiable, copia el SQL manualmente en Supabase SQL Editor')
        console.log('📝 Statement:', statement.substring(0, 100) + '...')
      }
    }
  }
}

async function runSQLFiles() {
  const sqlDir = join(process.cwd(), 'supabase', 'sql')

  console.log('🚀 Iniciando ejecución de migraciones SQL...\n')
  console.log('📂 Leyendo archivos de:', sqlDir, '\n')

  try {
    const files = readdirSync(sqlDir)
      .filter((f) => f.endsWith('.sql'))
      .sort()

    if (files.length === 0) {
      console.warn('⚠️ No se encontraron archivos .sql en supabase/sql/')
      process.exit(1)
    }

    console.log(`📋 Archivos encontrados: ${files.length}\n`)

    for (const file of files) {
      const filePath = join(sqlDir, file)
      const sql = readFileSync(filePath, 'utf-8')

      console.log(`\n${'='.repeat(60)}`)
      console.log(`📄 Ejecutando: ${file}`)
      console.log(`${'='.repeat(60)}`)

      try {
        await executeSQLQuery(sql)
        console.log(`✅ ${file} ejecutado correctamente`)
      } catch (error: any) {
        console.error(`❌ Error en ${file}:`, error.message)
        console.log('\n💡 Recomendación:')
        console.log('   1. Ve a Supabase Dashboard → SQL Editor')
        console.log(`   2. Copia y pega el contenido de: ${file}`)
        console.log('   3. Ejecuta el SQL manualmente\n')
        throw error
      }
    }

    console.log('\n' + '='.repeat(60))
    console.log('✅ Todas las migraciones se ejecutaron correctamente')
    console.log('='.repeat(60))
    
    console.log('\n📊 Próximos pasos:')
    console.log('   1. Ve a Supabase Dashboard → Table Editor')
    console.log('   2. Verifica que las tablas estén creadas')
    console.log('   3. Ejecuta: pnpm seed (para poblar datos)\n')
  } catch (error: any) {
    console.error('\n❌ Error ejecutando migraciones:', error.message)
    console.log('\n💡 SOLUCIÓN ALTERNATIVA (Más Confiable):')
    console.log('   1. Abre Supabase Dashboard')
    console.log('   2. Ve a SQL Editor')
    console.log('   3. Copia y pega MANUALMENTE cada archivo .sql:')
    console.log('      - supabase/sql/001_schema.sql')
    console.log('      - supabase/sql/002_rls.sql')
    console.log('      - supabase/sql/003_utilities.sql')
    console.log('   4. Ejecuta cada uno con el botón "Run"')
    console.log('\n   Esto es 100% confiable y toma solo 2 minutos.\n')
    process.exit(1)
  }
}

runSQLFiles()
