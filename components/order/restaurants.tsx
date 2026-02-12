"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { Star, Clock, MapPin, Heart, Percent, Bike } from "lucide-react"

const restaurants = [
  {
    id: "1",
    name: "Chez Mama Fanta",
    image: "🍛",
    cuisine: "Cuisine Guineenne",
    rating: 4.9,
    reviews: 324,
    deliveryTime: "25-35",
    deliveryFee: 8000,
    distance: "1.2 km",
    promo: "15% sur la 1ere commande",
    featured: true,
    tags: ["Populaire", "Halal"],
  },
  {
    id: "2",
    name: "Grill House 224",
    image: "🍖",
    cuisine: "Grillades & BBQ",
    rating: 4.7,
    reviews: 189,
    deliveryTime: "30-40",
    deliveryFee: 10000,
    distance: "2.1 km",
    promo: null,
    featured: false,
    tags: ["Grillades"],
  },
  {
    id: "3",
    name: "Le Maquis de Matoto",
    image: "🍚",
    cuisine: "Street Food Africain",
    rating: 4.8,
    reviews: 512,
    deliveryTime: "20-30",
    deliveryFee: 5000,
    distance: "0.8 km",
    promo: "Livraison gratuite > 50,000 GNF",
    featured: true,
    tags: ["Street Food", "Rapide"],
  },
  {
    id: "4",
    name: "Thieb Corner",
    image: "🐟",
    cuisine: "Cuisine Senegalaise",
    rating: 4.6,
    reviews: 98,
    deliveryTime: "35-45",
    deliveryFee: 12000,
    distance: "3.5 km",
    promo: null,
    featured: false,
    tags: ["Poisson", "Halal"],
  },
  {
    id: "5",
    name: "Attieke Express",
    image: "🌯",
    cuisine: "Cuisine Ivoirienne",
    rating: 4.5,
    reviews: 156,
    deliveryTime: "25-35",
    deliveryFee: 7000,
    distance: "1.8 km",
    promo: "2+1 gratuit le weekend",
    featured: false,
    tags: ["Populaire"],
  },
  {
    id: "6",
    name: "Poulet Yassa King",
    image: "🍗",
    cuisine: "Poulet & Grillades",
    rating: 4.8,
    reviews: 267,
    deliveryTime: "30-40",
    deliveryFee: 9000,
    distance: "2.4 km",
    promo: null,
    featured: true,
    tags: ["Poulet", "Populaire"],
  },
]

const promoItems = [
  {
    id: "p1",
    title: "Riz Sauce Feuille",
    restaurant: "Chez Mama Fanta",
    originalPrice: 35000,
    price: 29750,
    image: "🍛",
  },
  {
    id: "p2",
    title: "Brochettes Mix (6 pieces)",
    restaurant: "Grill House 224",
    originalPrice: 45000,
    price: 38000,
    image: "🍢",
  },
  {
    id: "p3",
    title: "Thieboudienne Royal",
    restaurant: "Thieb Corner",
    originalPrice: 40000,
    price: 32000,
    image: "🐟",
  },
]

export function OrderRestaurants() {
  const [favorites, setFavorites] = useState<string[]>([])

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  return (
    <section className="py-6 space-y-10">
      {/* Promo Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Percent className="w-5 h-5 text-primary" />
            Offres du jour
          </h2>
          <Link href="/promos" className="text-sm text-primary font-medium hover:underline">
            Voir tout
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {promoItems.map((item) => (
            <Link key={item.id} href={`/order/item/${item.id}`}>
              <div className="bg-card rounded-2xl p-4 border border-border hover:shadow-lg transition-all hover:border-primary/30">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-4xl flex-shrink-0">
                    {item.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{item.title}</h3>
                    <p className="text-sm text-muted-foreground truncate">{item.restaurant}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-lg font-bold text-primary">
                        {item.price.toLocaleString()} GNF
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        {item.originalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Restaurants */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground">Restaurants populaires</h2>
          <Link href="/restaurants" className="text-sm text-primary font-medium hover:underline">
            Voir tout
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant) => (
            <Link key={restaurant.id} href={`/order/restaurant/${restaurant.id}`}>
              <div className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all hover:border-primary/30 group">
                {/* Image */}
                <div className="relative h-40 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <span className="text-6xl">{restaurant.image}</span>
                  
                  {/* Promo Badge */}
                  {restaurant.promo && (
                    <div className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                      {restaurant.promo}
                    </div>
                  )}
                  
                  {/* Favorite Button */}
                  <button
                    onClick={(e) => toggleFavorite(restaurant.id, e)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <Heart 
                      className={`w-5 h-5 ${
                        favorites.includes(restaurant.id) 
                          ? "fill-primary text-primary" 
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                  
                  {/* Featured Badge */}
                  {restaurant.featured && (
                    <div className="absolute bottom-3 left-3 px-2 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-lg">
                      Recommande
                    </div>
                  )}
                </div>
                
                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                        {restaurant.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 bg-accent/20 rounded-lg flex-shrink-0">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span className="text-sm font-bold text-foreground">{restaurant.rating}</span>
                      <span className="text-xs text-muted-foreground">({restaurant.reviews})</span>
                    </div>
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {restaurant.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Info */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {restaurant.deliveryTime} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Bike className="w-4 h-4" />
                      {restaurant.deliveryFee.toLocaleString()} GNF
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {restaurant.distance}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
