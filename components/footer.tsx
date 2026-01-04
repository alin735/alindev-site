import Link from "next/link"
import { Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 bg-secondary border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">A</span>
            </div>
            <span className="font-bold text-lg text-secondary-foreground">AlinDev</span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="mailto:contacto@alindev.com"
              className="text-secondary-foreground/70 hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </Link>
          </div>

          <p className="text-secondary-foreground/70 text-sm">
            © {new Date().getFullYear()} AlinDev. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
