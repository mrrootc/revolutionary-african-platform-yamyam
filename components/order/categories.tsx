"use client"

import { useState } from "react"

const categories = [
  { id: "all", name: "Tout", icon: "🍽️" },
  { id: "guinean", name: "Guineen", icon: "🇬🇳" },
  { id: "rice", name: "Riz", icon: "🍚" },
  { id: "grill", name: "Grillades", icon: "🍖" },
  { id: "street", name: "Street Food", icon: "🌯" },
  { id: "chicken", name: "Poulet", icon: "🍗" },
  { id: "fish", name: "Poisson", icon: "🐟" },
  { id: "vegetarian", name: "Vegetarien", icon: "🥗" },
  { id: "drinks", name: "Boissons", icon: "🥤" },
  { id: "dessert", name: "Desserts", icon: "🍰" },
]

const filters = [
  { id: "promo", label: "Promos" },
  { id: "free-delivery", label: "Livraison gratuite" },
  { id: "fast", label: "Rapide (< 30 min)" },
  { id: "top-rated", label: "Mieux notes" },
  { id: "halal", label: "Halal" },
]

export function OrderCategories() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  const toggleFilter = (filterId: string) => {
    setSelectedFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(f => f !== filterId)
        : [...prev, filterId]
    )
  }

  return (
    <section className="py-4">
      {/* Categories Scroll */}
      <div className="overflow-x-auto pb-4 -mx-4 px-4">
        <div className="flex gap-3 min-w-max">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex flex-col items-center gap-2 px-4 py-3 rounded-2xl transition-all min-w-[80px] ${
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "bg-card border border-border hover:border-primary/30 text-foreground"
              }`}
            >
              <span className="text-2xl">{category.icon}</span>
              <span className="text-sm font-medium whitespace-nowrap">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mt-4">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => toggleFilter(filter.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedFilters.includes(filter.id)
                ? "bg-secondary text-secondary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </section>
  )
}
