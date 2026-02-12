"use client"

import { MapPin, Search, CreditCard, Package, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const steps = [
  {
    step: "01",
    icon: MapPin,
    title: "Indiquez votre position",
    description: "GPS automatique ou saisissez votre adresse. Nous couvrons tout Conakry et bientot Kindia, Labe, Kankan et Nzerekore.",
  },
  {
    step: "02",
    icon: Search,
    title: "Explorez et commandez",
    description: "Parcourez les restaurants, utilisez la commande vocale ou tapez votre recherche. Filtrez par cuisine, prix ou temps de livraison.",
  },
  {
    step: "03",
    icon: CreditCard,
    title: "Payez facilement",
    description: "Orange Money, MTN MoMo, carte bancaire ou cash a la livraison. Paiement en 1 clic avec votre methode preferee.",
  },
  {
    step: "04",
    icon: Package,
    title: "Recevez votre commande",
    description: "Suivez votre livreur en temps reel sur la carte. Chat direct disponible. Livraison en moyenne en 32 minutes.",
  },
]

export function LandingHowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 text-foreground">
            Commander n&apos;a jamais ete{" "}
            <span className="text-primary">aussi simple</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            4 etapes simples pour recevoir vos plats preferes. Interface intuitive 
            concue pour tous, meme sans experience des applications.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/40 to-transparent -z-10" />
              )}
              
              <div className="bg-card rounded-2xl p-6 border border-border h-full hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <span className="text-4xl font-extrabold text-primary/20">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/order">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 text-lg gap-2">
              Commencer maintenant
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        {/* User Types */}
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          <Link href="/order" className="group">
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-primary-foreground h-full hover:shadow-xl transition-all">
              <div className="text-5xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold mb-2">Clients</h3>
              <p className="text-primary-foreground/80 mb-4">
                Commandez vos plats preferes et beneficiez de cashback, points fidelite et livraison rapide.
              </p>
              <span className="inline-flex items-center gap-2 font-semibold group-hover:gap-4 transition-all">
                Commander maintenant
                <ArrowRight className="w-5 h-5" />
              </span>
            </div>
          </Link>

          <Link href="/restaurant" className="group">
            <div className="bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl p-8 text-secondary-foreground h-full hover:shadow-xl transition-all">
              <div className="text-5xl mb-4">👨‍🍳</div>
              <h3 className="text-2xl font-bold mb-2">Restaurants</h3>
              <p className="text-secondary-foreground/80 mb-4">
                Rejoignez +6000 partenaires. Commissions basses (10-12%), outils IA, et visibilite maximale.
              </p>
              <span className="inline-flex items-center gap-2 font-semibold group-hover:gap-4 transition-all">
                Devenir partenaire
                <ArrowRight className="w-5 h-5" />
              </span>
            </div>
          </Link>

          <Link href="/delivery" className="group">
            <div className="bg-gradient-to-br from-accent to-accent/80 rounded-2xl p-8 text-accent-foreground h-full hover:shadow-xl transition-all">
              <div className="text-5xl mb-4">🛵</div>
              <h3 className="text-2xl font-bold mb-2">Livreurs</h3>
              <p className="text-accent-foreground/80 mb-4">
                Gagnez bien votre vie avec flexibilite. Paiements hebdomadaires Orange Money + bonus performance.
              </p>
              <span className="inline-flex items-center gap-2 font-semibold group-hover:gap-4 transition-all">
                Rejoindre l&apos;equipe
                <ArrowRight className="w-5 h-5" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
