import { redirect } from 'next/navigation'
import { createServerClient, getUser } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { updateProfile } from '@/actions/auth/auth-actions'
import { AvatarUploader } from '@/components/shared/avatar-uploader'

export default async function ProfilePage() {
  const user = await getUser()
  if (!user) redirect('/auth/login')

  const supabase = await createServerClient()
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, avatar_url, created_at')
    .eq('id', user.id)
    .single()

  const displayName = profile?.full_name ?? user.user_metadata?.full_name ?? user.email
  const avatarUrl = profile?.avatar_url ?? (user.user_metadata?.avatar_url as string | null)

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Perfil</h1>
        <p className="text-muted-foreground">Gestiona la información de tu cuenta</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Datos de la cuenta</CardTitle>
          <CardDescription>Información básica del usuario</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <AvatarUploader userId={user.id} displayName={displayName || 'U'} currentAvatarUrl={avatarUrl} />
            <div>
              <p className="font-medium">{displayName}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <form action={updateProfile} className="mt-8 space-y-5 max-w-md">
            <div className="space-y-2">
              <Label htmlFor="fullName">Nombre completo</Label>
              <Input id="fullName" name="fullName" defaultValue={profile?.full_name ?? ''} required />
            </div>
            <div className="flex gap-3">
              <Button type="submit">Guardar cambios</Button>
              <Button variant="outline" asChild>
                <a href="/dashboard">Cancelar</a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">Los cambios se aplican inmediatamente.</p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


