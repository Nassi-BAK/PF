import { Heart } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary/20 py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <p className="text-muted-foreground mb-2">
            Développé avec <Heart className="inline h-4 w-4 text-red-500 mx-1" /> par{" "}
            <span className="text-gradient font-medium">Nassima Bakrime</span>
          </p>
          <p className="text-sm text-muted-foreground">
            © {currentYear} Tous droits réservés. Fait avec React & TailwindCSS
          </p>
        </div>
      </div>
    </footer>
  )
}