import React from "react"
import Link from "next/link"
import { BantabaLogo } from "@/components/bantaba-logo"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="p-4 lg:p-6">
        <Link href="/">
          <BantabaLogo size="md" />
        </Link>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 lg:py-12">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="p-4 lg:p-6 text-center text-sm text-muted-foreground">
        <p>&copy; 2024 BANTABA. Tous droits reserves.</p>
        <div className="flex justify-center gap-4 mt-2">
          <Link href="/terms" className="hover:text-foreground transition-colors">
            Conditions d&apos;utilisation
          </Link>
          <Link href="/privacy" className="hover:text-foreground transition-colors">
            Politique de confidentialite
          </Link>
        </div>
      </footer>
    </div>
  )
}
