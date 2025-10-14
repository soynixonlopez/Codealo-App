export default function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer border-t">
      <div className="mx-auto w-full max-w-screen-2xl px-4">
        <div className="flex h-16 items-center justify-between text-sm text-muted-foreground">
          <p>© {year} Codealo. Todos los derechos reservados.</p>
          <nav className="flex items-center gap-4" aria-label="Enlaces de pie de página">
            <a className="hover:text-foreground" href="/support">Soporte</a>
            <a className="hover:text-foreground" href="/terms">Términos</a>
            <a className="hover:text-foreground" href="/privacy">Privacidad</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}


