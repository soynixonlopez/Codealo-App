"use client"
import Link from 'next/link'
import Image from 'next/image'
import { logout } from '@/actions/auth/auth-actions'
import { useState, useRef, useEffect } from 'react'

interface UserMenuProps {
  displayName: string
  avatarUrl?: string | null
  email?: string | null
}

export function UserMenu({ displayName, avatarUrl, email }: UserMenuProps) {
  const initials = (displayName || email || 'U')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join('')

  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (!containerRef.current) return
      if (!containerRef.current.contains(e.target as Node)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border px-2 py-1 text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-muted">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={`Avatar de ${displayName}`}
              fill
              sizes="32px"
              className="object-cover"
            />
          ) : (
            <span className="text-xs font-semibold text-muted-foreground">{initials}</span>
          )}
        </span>
        <span className="hidden sm:block max-w-[160px] truncate text-sm font-medium" aria-label="Nombre de usuario">
          {displayName}
        </span>
      </button>

      {open && (
        <div
        role="menu"
        aria-label="Menú de usuario"
        className="absolute right-0 z-50 mt-2 w-48 rounded-md border bg-popover py-1 text-sm shadow-md"
      >
        <Link
          href="/dashboard"
          role="menuitem"
          className="block px-3 py-2 hover:bg-accent"
        >
          Dashboard
        </Link>
        <Link
          href="/profile"
          role="menuitem"
          className="block px-3 py-2 hover:bg-accent"
        >
          Profile
        </Link>
        <Link
          href="/support"
          role="menuitem"
          className="block px-3 py-2 hover:bg-accent"
        >
          Soporte
        </Link>
        <div className="my-1 border-t" />
        <form action={logout}>
          <button
            type="submit"
            role="menuitem"
            className="block w-full px-3 py-2 text-left hover:bg-accent"
          >
            Cerrar sesión
          </button>
        </form>
        </div>
      )}
    </div>
  )
}


