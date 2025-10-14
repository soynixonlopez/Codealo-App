export default function TermsPage() {
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-4">Términos y Condiciones</h1>
      <p className="text-muted-foreground mb-6">
        Este es un resumen breve de los términos de uso de la plataforma.
      </p>
      <div className="prose prose-neutral max-w-none">
        <p>Al usar esta plataforma aceptas nuestras reglas de uso responsable.</p>
        <ul>
          <li>No compartas tus credenciales.</li>
          <li>Usa el contenido solo para fines educativos.</li>
          <li>Respeta a la comunidad.</li>
        </ul>
        <p>Para dudas, visita la sección de Soporte.</p>
      </div>
    </div>
  )
}


