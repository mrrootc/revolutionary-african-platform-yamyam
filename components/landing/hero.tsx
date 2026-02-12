"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Mic, ArrowRight, Play, Star, Clock, Sparkles } from "lucide-react"

const rotatingTexts = [
  "Riz sauce feuille",
  "Mafe au poulet",
  "Jollof rice",
  "Attieke poisson",
  "Brochettes grillees",
]

export function LandingHero() {
  const [currentText, setCurrentText] = useState(0)
  const [isVoiceActive, setIsVoiceActive] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % rotatingTexts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleVoiceClick = () => {
    setIsVoiceActive(true)
    setTimeout(() => setIsVoiceActive(false), 2000)
  }

  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Premiere app de livraison vocale en Guinee
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-balance">
                L&apos;application qui{" "}
                <span className="text-primary">parle ta langue</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Commandez vos plats preferes en francais, Soussou, Malinke ou Pular. 
                BANTABA comprend votre accent et livre chez vous en moins de 38 minutes.
              </p>
            </div>

            {/* Search/Order Box */}
            <div className="bg-card rounded-2xl p-4 shadow-lg border border-border max-w-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2 flex-1 bg-muted rounded-xl px-4 py-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <Input 
                    type="text" 
                    placeholder="Entrez votre adresse a Conakry..."
                    className="border-0 bg-transparent focus-visible:ring-0 p-0 h-auto text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <button 
                  onClick={handleVoiceClick}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                    isVoiceActive 
                      ? "bg-primary text-primary-foreground animate-pulse" 
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  }`}
                  aria-label="Commande vocale"
                >
                  <Mic className="w-5 h-5" />
                </button>
              </div>
              
              {/* Voice Command Preview */}
              <div className="flex items-center gap-3 mb-4 px-4 py-3 bg-accent/30 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Mic className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Essayez de dire:</p>
                  <p className="font-medium text-foreground">
                    &quot;Je veux{" "}
                    <span className="text-primary transition-all duration-500">
                      {rotatingTexts[currentText]}
                    </span>
                    &quot;
                  </p>
                </div>
              </div>

              <Link href="/order" className="w-full block">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base font-semibold gap-2">
                  Trouver des restaurants
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i} 
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs font-bold border-2 border-background"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span>+45,000 utilisateurs</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-accent text-accent" />
                <span className="font-medium text-foreground">4.8</span>
                <span>(12,500+ avis)</span>
              </div>
            </div>
          </div>

          {/* Right Content - App Preview */}
          <div className="relative lg:pl-8">
            {/* Phone Mockup */}
            <div className="relative mx-auto max-w-[320px] lg:max-w-[380px]">
              <div className="bg-foreground rounded-[3rem] p-3 shadow-2xl">
                <div className="bg-background rounded-[2.5rem] overflow-hidden">
                  {/* Phone Status Bar */}
                  <div className="bg-foreground text-background px-6 py-3 flex justify-between items-center text-xs">
                    <span>9:41</span>
                    <div className="w-24 h-6 bg-background/20 rounded-full" />
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-2 bg-background rounded-sm" />
                      <div className="w-1 h-3 bg-background rounded-full" />
                    </div>
                  </div>
                  
                  {/* App Content */}
                  <div className="p-4 space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">Livraison a</p>
                        <p className="font-semibold text-foreground flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-primary" />
                          Kaloum, Conakry
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-lg">M</span>
                      </div>
                    </div>

                    {/* Search */}
                    <div className="flex gap-2">
                      <div className="flex-1 bg-muted rounded-xl px-4 py-3 text-sm text-muted-foreground">
                        Rechercher un plat...
                      </div>
                      <div className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center">
                        <Mic className="w-5 h-5 text-secondary-foreground" />
                      </div>
                    </div>

                    {/* Categories */}
                    <div className="flex gap-3 overflow-x-auto pb-2">
                      {["Tout", "Riz", "Grillades", "Street Food"].map((cat, i) => (
                        <div 
                          key={cat}
                          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                            i === 0 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {cat}
                        </div>
                      ))}
                    </div>

                    {/* Restaurant Card */}
                    <div className="bg-card rounded-2xl p-3 border border-border shadow-sm">
                      <div className="w-full h-28 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl mb-3 flex items-center justify-center">
                        <span className="text-4xl">🍛</span>
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-foreground">Chez Mama Fanta</h4>
                          <p className="text-xs text-muted-foreground">Cuisine Guinéenne</p>
                        </div>
                        <div className="flex items-center gap-1 bg-accent/20 px-2 py-1 rounded-lg">
                          <Star className="w-3 h-3 fill-accent text-accent" />
                          <span className="text-xs font-medium text-foreground">4.9</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> 25-35 min
                        </span>
                        <span>Livraison: 8,000 GNF</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-card rounded-2xl p-3 shadow-lg border border-border animate-bounce">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Livraison moyenne</p>
                    <p className="font-bold text-foreground">32 min</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-card rounded-2xl p-3 shadow-lg border border-border">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                    <Mic className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Commande vocale</p>
                    <p className="font-bold text-primary">Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Demo CTA */}
        <div className="mt-16 flex justify-center">
          <button className="flex items-center gap-3 px-6 py-3 bg-foreground/5 hover:bg-foreground/10 rounded-full transition-colors group">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-5 h-5 text-primary-foreground ml-1" />
            </div>
            <span className="font-medium text-foreground">Voir la demo (2 min)</span>
          </button>
        </div>
      </div>
    </section>
  )
}
