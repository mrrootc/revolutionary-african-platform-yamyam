"use client"

import { useState } from "react"
import Link from "next/link"
import { BantabaLogo } from "@/components/bantaba-logo"
import { MapPin, ChevronDown, User, Bell, Clock, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function OrderHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [deliveryTime, setDeliveryTime] = useState<"now" | "scheduled">("now")

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <BantabaLogo size="sm" />
          </Link>

          {/* Location Selector - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors w-full">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div className="text-left flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">Livrer a</p>
                    <p className="font-medium text-foreground truncate">Kaloum, Conakry</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72">
                <div className="p-2">
                  <p className="text-sm font-medium mb-2 text-foreground">Adresses recentes</p>
                  <DropdownMenuItem className="cursor-pointer">
                    <MapPin className="w-4 h-4 mr-2 text-primary" />
                    <div>
                      <p className="font-medium">Kaloum, Conakry</p>
                      <p className="text-xs text-muted-foreground">Rue KA-020, Quartier Boulbinet</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer">
                    <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Ratoma, Conakry</p>
                      <p className="text-xs text-muted-foreground">Carrefour Cosa</p>
                    </div>
                  </DropdownMenuItem>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer text-primary">
                  + Ajouter une nouvelle adresse
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Delivery Time Selector */}
          <div className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl border border-border">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <div className="flex gap-1">
              <button
                onClick={() => setDeliveryTime("now")}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  deliveryTime === "now" 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Maintenant
              </button>
              <button
                onClick={() => setDeliveryTime("scheduled")}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  deliveryTime === "scheduled" 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Planifier
              </button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative hidden sm:flex">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                2
              </span>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hidden sm:flex">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="p-2 border-b border-border">
                  <p className="font-medium text-foreground">Mamadou Diallo</p>
                  <p className="text-sm text-muted-foreground">mamadou@email.com</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-accent/30 text-accent-foreground text-xs rounded-full font-medium">
                      Niveau Argent
                    </span>
                    <span className="text-xs text-muted-foreground">2,450 points</span>
                  </div>
                </div>
                <DropdownMenuItem>Mon profil</DropdownMenuItem>
                <DropdownMenuItem>Mes commandes</DropdownMenuItem>
                <DropdownMenuItem>Mes adresses</DropdownMenuItem>
                <DropdownMenuItem>Programme fidelite</DropdownMenuItem>
                <DropdownMenuItem>Parrainage</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Parametres</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Deconnexion</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="sm:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Location Bar */}
        <div className="md:hidden pb-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted w-full">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
            <div className="text-left flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Livrer a</p>
              <p className="font-medium text-foreground truncate">Kaloum, Conakry</p>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="sm:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-4 space-y-2">
            <Link href="/profile" className="block px-4 py-3 rounded-xl hover:bg-muted">
              Mon profil
            </Link>
            <Link href="/orders" className="block px-4 py-3 rounded-xl hover:bg-muted">
              Mes commandes
            </Link>
            <Link href="/loyalty" className="block px-4 py-3 rounded-xl hover:bg-muted">
              Programme fidelite
            </Link>
            <Link href="/settings" className="block px-4 py-3 rounded-xl hover:bg-muted">
              Parametres
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
