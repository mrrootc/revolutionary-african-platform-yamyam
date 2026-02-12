"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Smartphone, Gift } from "lucide-react"
import Link from "next/link"

export function LandingCTA() {
  return (
    <section className="py-20 lg:py-28 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main CTA */}
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full mb-6">
              <Gift className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                5,500 GNF offerts a l&apos;inscription
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 text-balance">
              Rejoignez la revolution{" "}
              <span className="text-primary">BANTABA</span>
            </h2>
            
            <p className="text-lg text-background/70 mb-8 max-w-2xl mx-auto leading-relaxed">
              Telechargez l&apos;application et beneficiez de 5,500 GNF de credit 
              sur votre premiere commande. Parrainez vos amis et gagnez encore plus!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/order">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 text-lg gap-2">
                  <Smartphone className="w-5 h-5" />
                  Commander maintenant
                </Button>
              </Link>
              <Link href="/restaurant">
                <Button size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10 h-14 px-8 text-lg gap-2 bg-transparent">
                  Devenir partenaire
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="bg-background/10 rounded-2xl p-8 backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-2">Restez informe</h3>
            <p className="text-background/70 mb-6">
              Recevez nos offres exclusives et les dernieres nouveautes
            </p>
            
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input 
                type="email"
                placeholder="Votre email ou numero de telephone"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50 h-12"
              />
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-6">
                S&apos;inscrire
              </Button>
            </form>
          </div>

          {/* App Store Badges Placeholder */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="bg-background/10 rounded-xl px-6 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-background/20 flex items-center justify-center text-xl">
                🍎
              </div>
              <div className="text-left">
                <p className="text-xs text-background/60">Telecharger sur</p>
                <p className="font-semibold">App Store</p>
              </div>
            </div>
            <div className="bg-background/10 rounded-xl px-6 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-background/20 flex items-center justify-center text-xl">
                🤖
              </div>
              <div className="text-left">
                <p className="text-xs text-background/60">Disponible sur</p>
                <p className="font-semibold">Google Play</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
