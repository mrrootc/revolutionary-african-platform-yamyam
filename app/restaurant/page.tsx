import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BantabaLogo } from "@/components/bantaba-logo"
import { ArrowRight, Store, TrendingUp, Headphones, Percent, Zap, BarChart3, Check } from "lucide-react"

export const metadata = {
  title: "Devenir Restaurant Partenaire | BANTABA",
  description: "Rejoignez +6000 restaurants sur BANTABA. Commissions basses (10-12%), outils IA, et visibilite maximale a Conakry.",
}

const benefits = [
  {
    icon: Percent,
    title: "Commissions les plus basses",
    description: "Seulement 10-12% de commission, les plus competitives du marche guineen.",
  },
  {
    icon: Zap,
    title: "Outils IA integres",
    description: "Generation automatique de descriptions, analyse des ventes, et prevision de demande.",
  },
  {
    icon: TrendingUp,
    title: "Boost de visibilite",
    description: "Atteignez +45,000 clients actifs a Conakry. Options de mise en avant payantes.",
  },
  {
    icon: BarChart3,
    title: "Dashboard analytique",
    description: "Suivez vos ventes, avis clients, et performances en temps reel.",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    description: "Equipe dediee pour vous accompagner a chaque etape.",
  },
  {
    icon: Store,
    title: "Gestion simplifiee",
    description: "Menu builder intuitif, gestion des stocks, et commandes vocales transcrites.",
  },
]

const steps = [
  { step: "1", title: "Inscrivez-vous", description: "Remplissez le formulaire avec vos informations" },
  { step: "2", title: "Verification", description: "Notre equipe verifie votre licence (24-48h)" },
  { step: "3", title: "Configuration", description: "Creez votre menu avec notre assistant IA" },
  { step: "4", title: "Lancez-vous", description: "Commencez a recevoir des commandes!" },
]

export default function RestaurantPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <BantabaLogo size="md" />
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/restaurant/login">
              <Button variant="ghost">Connexion</Button>
            </Link>
            <Link href="/restaurant/register">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                S&apos;inscrire
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 rounded-full mb-6">
              <Store className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">Espace Restaurant</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-foreground text-balance">
              Developpez votre restaurant avec{" "}
              <span className="text-primary">BANTABA</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Rejoignez +6,000 restaurants partenaires et atteignez des milliers de 
              clients a Conakry. Commissions les plus basses du marche.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/restaurant/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 text-lg gap-2">
                  Devenir partenaire
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/restaurant/dashboard">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg bg-transparent">
                  Voir la demo
                </Button>
              </Link>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-secondary" />
                Inscription gratuite
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-secondary" />
                Commission 10-12%
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-secondary" />
                Paiement hebdomadaire
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Pourquoi choisir BANTABA?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-card p-6 rounded-2xl border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Comment ca marche?
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-bold mb-2 text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pret a developper votre activite?
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Inscrivez-vous maintenant et commencez a recevoir des commandes en moins de 48h.
          </p>
          <Link href="/restaurant/register">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 text-lg">
              Commencer gratuitement
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
