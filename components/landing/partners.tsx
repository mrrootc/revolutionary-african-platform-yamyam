"use client"

const partners = [
  { name: "Orange Money", category: "Paiement" },
  { name: "MTN MoMo", category: "Paiement" },
  { name: "Kulu Pay", category: "Paiement" },
  { name: "PayCard", category: "Paiement" },
  { name: "Visa", category: "Carte" },
  { name: "Mastercard", category: "Carte" },
]

const restaurantTypes = [
  { name: "Cuisine Guineenne", count: "2,500+" },
  { name: "Street Food", count: "1,800+" },
  { name: "Grillades", count: "890+" },
  { name: "Fast Food", count: "450+" },
  { name: "Cuisine Senegalaise", count: "280+" },
  { name: "Patisseries", count: "180+" },
]

export function LandingPartners() {
  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Payment Partners */}
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            Partenaires de paiement
          </h2>
          <p className="text-muted-foreground mb-8">
            Payez comme vous voulez avec nos partenaires de confiance
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-card px-8 py-4 rounded-xl border border-border flex items-center gap-3 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {partner.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground">{partner.name}</p>
                  <p className="text-xs text-muted-foreground">{partner.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Restaurant Types */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            +6,000 restaurants partenaires
          </h2>
          <p className="text-muted-foreground mb-8">
            Des petits maquis aux grands restaurants, tous sur BANTABA
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {restaurantTypes.map((type, index) => (
              <div
                key={index}
                className="bg-card p-4 rounded-xl border border-border text-center hover:shadow-md hover:border-primary/30 transition-all"
              >
                <p className="text-2xl font-bold text-primary mb-1">{type.count}</p>
                <p className="text-sm text-muted-foreground">{type.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Coverage Map Placeholder */}
        <div className="mt-16 bg-card rounded-2xl p-8 border border-border">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Couverture actuelle et expansion
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Actuellement present dans tout Conakry (2,8 millions d&apos;habitants), 
                BANTABA s&apos;etend bientot vers Kindia, Labe, Kankan et Nzerekore.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="font-medium text-foreground">Conakry</span>
                  <span className="text-sm text-muted-foreground">- Actif</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="font-medium text-foreground">Kindia</span>
                  <span className="text-sm text-muted-foreground">- Q2 2027</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="font-medium text-foreground">Labe</span>
                  <span className="text-sm text-muted-foreground">- Q3 2027</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="font-medium text-foreground">Kankan & Nzerekore</span>
                  <span className="text-sm text-muted-foreground">- Q4 2027</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl flex items-center justify-center">
                {/* Simplified Guinea Map Representation */}
                <svg viewBox="0 0 200 200" className="w-full h-full p-8">
                  {/* Guinea outline simplified */}
                  <path
                    d="M40 80 L60 60 L100 50 L140 55 L160 70 L170 100 L160 130 L140 150 L100 160 L60 150 L40 120 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-secondary/40"
                  />
                  
                  {/* Conakry - Active */}
                  <circle cx="50" cy="120" r="12" className="fill-primary animate-pulse" />
                  <text x="50" y="145" textAnchor="middle" className="text-xs fill-foreground font-medium">Conakry</text>
                  
                  {/* Kindia */}
                  <circle cx="80" cy="100" r="8" className="fill-accent/50" />
                  <text x="80" y="120" textAnchor="middle" className="text-xs fill-muted-foreground">Kindia</text>
                  
                  {/* Labe */}
                  <circle cx="90" cy="65" r="8" className="fill-accent/50" />
                  <text x="90" y="55" textAnchor="middle" className="text-xs fill-muted-foreground">Labe</text>
                  
                  {/* Kankan */}
                  <circle cx="140" cy="90" r="8" className="fill-accent/50" />
                  <text x="140" y="80" textAnchor="middle" className="text-xs fill-muted-foreground">Kankan</text>
                  
                  {/* Nzerekore */}
                  <circle cx="150" cy="140" r="8" className="fill-accent/50" />
                  <text x="150" y="160" textAnchor="middle" className="text-xs fill-muted-foreground">Nzerekore</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
