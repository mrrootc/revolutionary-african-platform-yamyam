"use client"

import { useEffect, useState, useRef } from "react"
import { Users, Store, Bike, Clock } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: 45000,
    suffix: "+",
    label: "Utilisateurs actifs",
    description: "qui nous font confiance",
  },
  {
    icon: Store,
    value: 6000,
    suffix: "+",
    label: "Restaurants partenaires",
    description: "dont 65% cuisine locale",
  },
  {
    icon: Bike,
    value: 4000,
    suffix: "+",
    label: "Livreurs actifs",
    description: "a travers Conakry",
  },
  {
    icon: Clock,
    value: 32,
    suffix: " min",
    label: "Temps moyen",
    description: "de livraison",
  },
]

function AnimatedCounter({ 
  target, 
  suffix = "",
  duration = 2000 
}: { 
  target: number
  suffix?: string
  duration?: number
}) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      
      setCount(Math.floor(progress * target))
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, target, duration])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export function LandingStats() {
  return (
    <section className="py-16 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center space-y-3"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/20 mb-2">
                <stat.icon className="w-7 h-7 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div>
                <p className="font-semibold text-background">{stat.label}</p>
                <p className="text-sm text-background/60">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
