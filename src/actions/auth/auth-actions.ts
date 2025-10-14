'use server'

import { createServerClient } from '@/lib/supabase/server'
import { loginSchema, registerSchema, profileUpdateSchema } from '@/lib/validations/auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const redirectPath = (formData.get('redirect') as string) || '/dashboard'

  const result = loginSchema.safeParse({ email, password })

  if (!result.success) {
    return {
      success: false,
      error: result.error.errors[0].message,
    }
  }

  const supabase = await createServerClient()

  const { error } = await supabase.auth.signInWithPassword({
    email: result.data.email,
    password: result.data.password,
  })

  if (error) {
    return {
      success: false,
      error: 'Credenciales inválidas',
    }
  }

  revalidatePath('/', 'layout')
  // Seguridad básica: solo permitir redirects internos
  const safeRedirect = redirectPath.startsWith('/') ? redirectPath : '/dashboard'
  redirect(safeRedirect)
}

export async function register(formData: FormData) {
  const fullName = formData.get('fullName') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string

  const result = registerSchema.safeParse({
    fullName,
    email,
    password,
    confirmPassword,
  })

  if (!result.success) {
    return {
      success: false,
      error: result.error.errors[0].message,
    }
  }

  const supabase = await createServerClient()

  const { error } = await supabase.auth.signUp({
    email: result.data.email,
    password: result.data.password,
    options: {
      data: {
        full_name: result.data.fullName,
      },
    },
  })

  if (error) {
    return {
      success: false,
      error: error.message,
    }
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function logout() {
  const supabase = await createServerClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/')
}

export async function updateProfile(formData: FormData) {
  const supabase = await createServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: 'No autenticado' }
  }

  const raw = {
    fullName: (formData.get('fullName') as string) ?? '',
    avatarUrl: (formData.get('avatarUrl') as string) ?? '',
  }

  const result = profileUpdateSchema.safeParse(raw)
  if (!result.success) {
    return { success: false, error: result.error.errors[0].message }
  }

  const { fullName, avatarUrl } = result.data

  const { error } = await supabase
    .from('profiles')
    .update({ full_name: fullName, avatar_url: avatarUrl || null })
    .eq('id', user.id)

  if (error) {
    return { success: false, error: error.message }
  }

  revalidatePath('/profile')
  revalidatePath('/', 'layout')
  return { success: true }
}

export async function updateAvatar(formData: FormData) {
  const supabase = await createServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { success: false, error: 'No autenticado' }

  const avatarUrl = (formData.get('avatarUrl') as string) || ''
  if (!avatarUrl) return { success: false, error: 'URL inválida' }

  const { error } = await supabase
    .from('profiles')
    .update({ avatar_url: avatarUrl })
    .eq('id', user.id)

  if (error) return { success: false, error: error.message }

  // reflejar en layout/header
  return { success: true }
}

