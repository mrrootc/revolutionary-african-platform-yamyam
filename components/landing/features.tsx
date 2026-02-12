"use client"

import { 
  Mic, 
  Globe, 
  Zap, 
  Wallet, 
  Gift, 
  WifiOff,
  MapPin,
  Brain,
  Shield,
  Clock
} from "lucide-react"

const features = [
  {
    icon: Mic,
    title: "Commande Vocale Intelligente",
    description: "Parlez naturellement en francais, Soussou, Malinke ou Pular. Notre IA comprend votre accent et transcrit votre commande parfaitement.",
    highlight: true,
    color: "primary",
  },
  {
    icon: Globe,
    title: "4 Langues Locales",
    description: "Premiere application en Guinee a supporter le Soussou, Malinke et Pular en plus du francais. L'inclusion pour tous.",
    color: "secondary",
  },
  {
    icon: Brain,
    title: "IA Personnalisee",
    description: "Recommandations basees sur vos gouts, votre historique et l'heure. L'app apprend vos preferences.",
    color: "accent",
  },
  {
    icon: Wallet,
    title: "Paiements Flexibles",
    description: "Orange Money, MTN MoMo, cartes bancaires ou cash a la livraison. Wallet BANTABA avec cashback automatique.",
    color: "primary",
  },
  {
    icon: Gift,
    title: "Programme Fidelite VIP",
    description: "Gagnez des points a chaque commande. Niveaux Bronze, Argent, Or et Platine avec avantages exclusifs.",
    color: "accent",
  },
  {
    icon: WifiOff,
    title: "Mode Hors-Ligne",
    description: "Consultez les menus, votre panier et historique meme sans connexion. Parfait pour les coupures reseau.",
    color: "secondary",
  },
  {
    icon: MapPin,
    title: "Suivi Temps Reel",
    description: "Carte live avec position exacte du livreur. ETA precis grace a notre IA qui analyse le trafic de Conakry.",
    color: "primary",
  },
  {
    icon: Clock,
    title: "Livraison Express",
    description: "Objectif de livraison en moins de 38 minutes. Algorithme d'assignation intelligent pour les livreurs.",
    color: "secondary",
  },
  {
    icon: Shield,
    title: "Securite Maximale",
    description: "Verification OTP, paiements securises, donnees chiffrees. Votre securite est notre priorite absolue.",
    color: "accent",
  },
]

export function LandingFeatures() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Fonctionnalites uniques</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 text-balance text-foreground">
            La technologie au service de{" "}
            <span className="text-primary">tous les Guineens</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            BANTABA n&apos;est pas une simple application de livraison. C&apos;est une revolution 
            technologique concue pour le marche africain, avec des fonctionnalites pensees 
            pour vos besoins reels.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const colorClasses = {
              primary: "bg-primary/10 text-primary",
              secondary: "bg-secondary/10 text-secondary",
              accent: "bg-accent/30 text-accent-foreground",
            }
            
            return (
              <div
                key={index}
                className={`group relative p-6 rounded-2xl border border-border bg-card hover:shadow-lg transition-all duration-300 ${
                  feature.highlight ? "md:col-span-2 lg:col-span-1 ring-2 ring-primary/20" : ""
                }`}
              >
                {feature.highlight && (
                  <div className="absolute -top-3 left-6 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                    KILLER FEATURE
                  </div>
                )}
                
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 ${colorClasses[feature.color as keyof typeof colorClasses]}`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Voice Demo Section */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 rounded-3xl" />
          <div className="relative p-8 lg:p-12 rounded-3xl border border-border">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                  Commandez comme vous parlez
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Notre technologie de reconnaissance vocale est entrainee sur les accents 
                  guineens. Que vous parliez francais avec l&apos;accent de Conakry ou en langue 
                  locale, BANTABA vous comprend.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Mic className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Vous dites:</p>
                      <p className="font-medium text-foreground">&quot;Trois riz sauce arachide sans piment&quot;</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-secondary/10 rounded-xl border border-secondary/20">
                    <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                      <Brain className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">BANTABA comprend:</p>
                      <p className="font-medium text-foreground">3x Riz sauce arachide - Option: Sans piment</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 mx-auto rounded-full bg-primary flex items-center justify-center animate-pulse">
                      <Mic className="w-12 h-12 text-primary-foreground" />
                    </div>
                    <p className="text-lg font-semibold text-foreground">Ecoutez en direct...</p>
                    <div className="flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div 
                          key={i}
                          className="w-2 bg-primary rounded-full animate-pulse"
                          style={{ 
                            height: `${20 + Math.random() * 30}px`,
                            animationDelay: `${i * 0.1}s`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
