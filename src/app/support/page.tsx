import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function SupportPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Soporte al Usuario</h1>
        <p className="text-muted-foreground">Estamos aquí para ayudarte</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Contacto</CardTitle>
            <CardDescription>Escríbenos y te responderemos en 24-48h</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>
                Email: <a className="text-primary hover:underline" href="mailto:hello@codealo.com">hello@codealo.com</a>
              </li>
              <li>
                Soporte técnico: <a className="text-primary hover:underline" href="mailto:soporte@codealo.com">soporte@codealo.com</a>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preguntas frecuentes</CardTitle>
            <CardDescription>Respuestas rápidas a dudas comunes</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• ¿No puedes acceder? Intenta restablecer tu contraseña desde la página de login.</li>
              <li>• Problemas con un curso: actualiza la página y limpia cache si persiste.</li>
              <li>• Facturación: escríbenos con el asunto “Facturación”.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


