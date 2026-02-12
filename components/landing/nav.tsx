"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BantabaLogo } from "@/components/bantaba-logo"
import { Menu, X, ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const languages = [
  { code: "fr", name: "Francais", flag: "FR" },
  { code: "sus", name: "Soussou", flag: "SU" },
  { code: "man", name: "Malinke", flag: "MA" },
  { code: "pul", name: "Pular", flag: "PU" },
]

export function LandingNav() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState(languages[0])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <BantabaLogo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Fonctionnalites
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Comment ca marche
          </Link>
          <Link href="/restaurants" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Restaurants
          </Link>
          <Link href="/delivery" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Devenir Livreur
          </Link>
          <Link href="#contact" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Contact
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <span className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-xs font-bold">
                  {currentLang.flag}
                </span>
                <span className="text-sm">{currentLang.name}</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((lang) => (
                <DropdownMenuItem 
                  key={lang.code}
                  onClick={() => setCurrentLang(lang)}
                  className="gap-2"
                >
                  <span className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-xs font-bold">
                    {lang.flag}
                  </span>
                  {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/login">
            <Button variant="ghost" size="sm">Connexion</Button>
          </Link>
          <Link href="/order">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Commander
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-background border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link 
              href="#features" 
              className="text-sm font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Fonctionnalites
            </Link>
            <Link 
              href="#how-it-works" 
              className="text-sm font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Comment ca marche
            </Link>
            <Link 
              href="/restaurants" 
              className="text-sm font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Restaurants
            </Link>
            <Link 
              href="/delivery" 
              className="text-sm font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Devenir Livreur
            </Link>
            <Link 
              href="#contact" 
              className="text-sm font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            
            <div className="border-t border-border pt-4 flex flex-col gap-2">
              {/* Mobile Language Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="w-full justify-between bg-transparent">
                    <span className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-xs font-bold">
                        {currentLang.flag}
                      </span>
                      {currentLang.name}
                    </span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {languages.map((lang) => (
                    <DropdownMenuItem 
                      key={lang.code}
                      onClick={() => setCurrentLang(lang)}
                      className="gap-2"
                    >
                      <span className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-xs font-bold">
                        {lang.flag}
                      </span>
                      {lang.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Link href="/login" className="w-full">
                <Button variant="outline" className="w-full bg-transparent">Connexion</Button>
              </Link>
              <Link href="/order" className="w-full">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Commander
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
