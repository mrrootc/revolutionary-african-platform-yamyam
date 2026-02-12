"use client"

import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Mariama Diallo",
    role: "Cliente fidele depuis 6 mois",
    location: "Kaloum, Conakry",
    avatar: "MD",
    rating: 5,
    text: "La commande vocale en Soussou, c'est une revolution! Je n'ai plus besoin de taper, je dis juste ce que je veux. Mes parents ages adorent aussi.",
    highlight: true,
  },
  {
    name: "Ibrahima Camara",
    role: "Proprietaire - Chez Mama Fanta",
    location: "Matam, Conakry",
    avatar: "IC",
    rating: 5,
    text: "Depuis que je suis sur BANTABA, mes ventes ont augmente de 40%. Le dashboard est simple et les commissions sont les plus basses du marche.",
  },
  {
    name: "Ousmane Barry",
    role: "Livreur depuis 8 mois",
    location: "Ratoma, Conakry",
    avatar: "OB",
    rating: 5,
    text: "Je gagne mieux qu'avant et je choisis mes heures. L'appli GPS m'aide a eviter les bouchons. Paiement chaque semaine sur Orange Money.",
  },
  {
    name: "Fatoumata Bah",
    role: "Etudiante universitaire",
    location: "Kipé, Conakry",
    avatar: "FB",
    rating: 5,
    text: "Le programme fidelite est genial! J'ai deja atteint le niveau Argent et j'ai la livraison gratuite une fois par semaine. Et le mode offline marche meme au campus.",
  },
  {
    name: "Amadou Sow",
    role: "Restaurateur - Grill House 224",
    location: "Dixinn, Conakry",
    avatar: "AS",
    rating: 5,
    text: "L'IA qui suggere des descriptions pour mes plats m'a fait gagner beaucoup de temps. Mes photos sont maintenant professionnelles grace a leurs conseils.",
  },
  {
    name: "Aissatou Diallo",
    role: "Mere de famille",
    location: "Matoto, Conakry",
    avatar: "AD",
    rating: 5,
    text: "Je commande pour toute ma famille. Le cashback s'accumule vite et les notifications me tiennent informee a chaque etape. Livraison toujours a l'heure!",
  },
]

export function LandingTestimonials() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 text-foreground">
            Ils nous font{" "}
            <span className="text-primary">confiance</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Plus de 45,000 utilisateurs, 6,000 restaurants et 4,000 livreurs 
            font partie de la famille BANTABA. Voici ce qu&apos;ils en disent.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative p-6 rounded-2xl border h-full ${
                testimonial.highlight 
                  ? "bg-primary/5 border-primary/20 ring-2 ring-primary/10" 
                  : "bg-card border-border"
              }`}
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* NPS Score */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-3 gap-8 items-center text-center lg:text-left">
            <div className="lg:col-span-2">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-foreground">
                Score NPS de 75+ : Nos clients nous recommandent
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Le Net Promoter Score mesure la satisfaction et la fidelite de nos clients. 
                Un score superieur a 70 est considere comme excellent. BANTABA depasse 
                constamment les standards de l&apos;industrie.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="w-32 h-32 rounded-full bg-primary flex items-center justify-center">
                <div className="text-center">
                  <span className="text-4xl font-extrabold text-primary-foreground">75+</span>
                  <p className="text-xs text-primary-foreground/80">NPS Score</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
