"use client"
import Image from 'next/image'
import { useRef, useState, useTransition } from 'react'
import { createClient } from '@/lib/supabase/client'
import { updateAvatar } from '@/actions/auth/auth-actions'

interface AvatarUploaderProps {
  userId: string
  displayName: string
  currentAvatarUrl?: string | null
}

export function AvatarUploader({ userId, displayName, currentAvatarUrl }: AvatarUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentAvatarUrl ?? null)
  const [isUploading, startTransition] = useTransition()

  async function handleFileChange(file: File) {
    const supabase = createClient()
    const fileExt = file.name.split('.').pop() || 'png'
    const filePath = `avatars/${userId}-${Date.now()}.${fileExt}`

    const { error: uploadError } = await supabase.storage.from('avatars').upload(filePath, file, {
      upsert: true,
      cacheControl: '3600',
    })
    if (uploadError) {
      console.error(uploadError)
      return
    }

    const { data } = supabase.storage.from('avatars').getPublicUrl(filePath)
    const publicUrl = data.publicUrl
    setPreviewUrl(publicUrl)

    // Enviar al servidor para persistir en perfiles.avatar_url
    const form = new FormData()
    form.set('avatarUrl', publicUrl)
    startTransition(async () => {
      await updateAvatar(form)
    })
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="relative h-16 w-16 overflow-hidden rounded-full bg-muted ring-2 ring-transparent transition hover:ring-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Cambiar avatar"
        title="Cambiar avatar"
      >
        {previewUrl ? (
          <Image src={previewUrl} alt="Avatar" fill sizes="64px" className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
            {displayName?.slice(0, 1).toUpperCase()}
          </div>
        )}
        {isUploading && (
          <span className="absolute inset-0 bg-background/60 text-[10px] font-medium flex items-center justify-center">
            Subiendo...
          </span>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) void handleFileChange(file)
        }}
      />
    </div>
  )
}


