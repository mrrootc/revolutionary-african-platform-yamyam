"use client"

import Link from "next/link"
import { BantabaLogo } from "@/components/bantaba-logo"
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react"

const footerLinks = {
  company: {
    title: "Entreprise",
    links: [
      { label: "A propos", href: "/about" },
      { label: "Carrieres", href: "/careers" },
      { label: "Presse", href: "/press" },
      { label: "Blog", href: "/blog" },
    ],
  },
  clients: {
    title: "Clients",
    links: [
      { label: "Commander", href: "/order" },
      { label: "Programme fidelite", href: "/loyalty" },
      { label: "Parrainage", href: "/referral" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  partners: {
    title: "Partenaires",
    links: [
      { label: "Devenir restaurant", href: "/restaurant" },
      { label: "Devenir livreur", href: "/delivery" },
      { label: "Espace restaurant", href: "/restaurant/dashboard" },
      { label: "Espace livreur", href: "/delivery/dashboard" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Conditions d'utilisation", href: "/terms" },
      { label: "Politique de confidentialite", href: "/privacy" },
      { label: "Cookies", href: "/cookies" },
      { label: "Mentions legales", href: "/legal" },
    ],
  },
}

export function LandingFooter() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <BantabaLogo size="lg" />
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              L&apos;application qui parle ta langue. La solution guineenne 
              de livraison de repas la plus inclusive et intelligente.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Kaloum, Conakry, Guinee</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">+224 620 00 00 00</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">contact@bantaba.gn</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {Object.values(footerLinks).map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4 text-foreground">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link 
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 BANTABA. Tous droits reserves. Made with ❤️ in Guinea.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Langues:</span>
            <button className="text-sm font-medium text-primary">Francais</button>
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">Soussou</button>
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">Malinke</button>
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">Pular</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
