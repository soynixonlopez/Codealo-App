export default function PrivacyPage() {
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Política de Privacidad</h1>
      <p className="text-muted-foreground mb-6">
        Respetamos tu privacidad y protegemos tus datos personales.
      </p>
      <div className="prose prose-neutral max-w-none">
        <p>
          Recopilamos datos mínimos para operar la plataforma (como tu email y progreso).
          No vendemos tus datos y solo los usamos para mejorar el servicio.
        </p>
        <p>
          Puedes solicitar la eliminación de tus datos contactando a soporte.
        </p>
      </div>
    </div>
  )
}


