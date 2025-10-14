"use client"
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface MobilePublicNavProps {
  includeAuthLinks?: boolean
}

export default function MobilePublicNav({ includeAuthLinks = false }: MobilePublicNavProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (!ref.current) return
      if (!ref.current.contains(e.target as Node)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  return (
    <div className="md:hidden relative" ref={ref}>
      <button
        type="button"
        aria-label="Abrir menú"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="sr-only">Abrir menú</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-16 z-40 w-56 rounded-md border bg-background/95 p-3 shadow-md backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <nav className="flex flex-col gap-2">
            <Link className="py-2 text-sm" href="/#home" onClick={() => setOpen(false)}>Home</Link>
            <Link className="py-2 text-sm" href="/#courses" onClick={() => setOpen(false)}>Courses</Link>
            <Link className="py-2 text-sm" href="/#about" onClick={() => setOpen(false)}>About Us</Link>
            <Link className="py-2 text-sm" href="/#contact" onClick={() => setOpen(false)}>Contact</Link>
          </nav>
          {includeAuthLinks && (
            <div className="mt-3 flex gap-2">
              <Button variant="ghost" asChild className="flex-1">
                <Link href="/auth/login" onClick={() => setOpen(false)}>Login</Link>
              </Button>
              <Button asChild className="flex-1">
                <Link href="/auth/register" onClick={() => setOpen(false)}>Register</Link>
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}


