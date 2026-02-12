"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  ShoppingBag, 
  Clock, 
  Star,
  ChevronRight,
  Check,
  X,
  Timer,
  Bike,
  CheckCircle2,
} from "lucide-react"

const stats = [
  {
    title: "Ventes du jour",
    value: "485,000",
    unit: "GNF",
    change: "+12%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Commandes",
    value: "24",
    unit: "aujourd'hui",
    change: "+8%",
    trend: "up",
    icon: ShoppingBag,
  },
  {
    title: "Temps moyen",
    value: "28",
    unit: "min",
    change: "-5%",
    trend: "up",
    icon: Clock,
  },
  {
    title: "Note moyenne",
    value: "4.9",
    unit: "/5",
    change: "+0.1",
    trend: "up",
    icon: Star,
  },
]

const liveOrders = [
  {
    id: "CMD-001",
    customer: "Mamadou D.",
    items: ["2x Riz sauce feuille", "1x Fanta"],
    total: 58000,
    time: "14:32",
    status: "new",
    address: "Kaloum, Rue KA-020",
  },
  {
    id: "CMD-002",
    customer: "Aissatou B.",
    items: ["1x Mafe poulet", "2x Jus bissap"],
    total: 42000,
    time: "14:28",
    status: "preparing",
    address: "Matam, Carrefour T2",
  },
  {
    id: "CMD-003",
    customer: "Ibrahim S.",
    items: ["3x Brochettes", "1x Attieke"],
    total: 75000,
    time: "14:15",
    status: "ready",
    address: "Ratoma, Cosa",
  },
  {
    id: "CMD-004",
    customer: "Fatou K.",
    items: ["1x Thieboudienne"],
    total: 35000,
    time: "14:05",
    status: "delivering",
    address: "Dixinn, Belle Vue",
  },
]

const topDishes = [
  { name: "Riz Sauce Feuille", orders: 156, revenue: 4680000 },
  { name: "Mafe Poulet", orders: 98, revenue: 3920000 },
  { name: "Brochettes Mix", orders: 87, revenue: 2610000 },
  { name: "Attieke Poisson", orders: 65, revenue: 1950000 },
]

const statusConfig = {
  new: { label: "Nouvelle", color: "bg-primary", icon: ShoppingBag },
  preparing: { label: "Preparation", color: "bg-accent", icon: Timer },
  ready: { label: "Pret", color: "bg-secondary", icon: CheckCircle2 },
  delivering: { label: "Livraison", color: "bg-blue-500", icon: Bike },
}

export default function RestaurantDashboard() {
  const [orders, setOrders] = useState(liveOrders)

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Tableau de bord</h1>
          <p className="text-muted-foreground">Bienvenue, Chez Mama Fanta</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 bg-secondary/20 text-secondary rounded-full text-sm font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            Restaurant ouvert
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4 lg:p-6">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  stat.trend === "up" ? "text-secondary" : "text-destructive"
                }`}>
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl lg:text-3xl font-bold text-foreground">
                  {stat.value}
                  <span className="text-sm font-normal text-muted-foreground ml-1">{stat.unit}</span>
                </p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Live Orders */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-foreground">Commandes en cours</CardTitle>
            <Button variant="ghost" size="sm" className="gap-1">
              Voir tout <ChevronRight className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {orders.map((order) => {
              const status = statusConfig[order.status as keyof typeof statusConfig]
              return (
                <div 
                  key={order.id}
                  className="p-4 bg-muted rounded-xl space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground">{order.id}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium text-white ${status.color}`}>
                          {status.label}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{order.customer} - {order.time}</p>
                    </div>
                    <span className="font-bold text-primary">{order.total.toLocaleString()} GNF</span>
                  </div>
                  
                  <div className="text-sm text-foreground">
                    {order.items.join(", ")}
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    Livrer: {order.address}
                  </div>

                  <div className="flex gap-2">
                    {order.status === "new" && (
                      <>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground gap-1"
                          onClick={() => updateOrderStatus(order.id, "preparing")}
                        >
                          <Check className="w-4 h-4" />
                          Accepter
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="gap-1 bg-transparent"
                          onClick={() => setOrders(prev => prev.filter(o => o.id !== order.id))}
                        >
                          <X className="w-4 h-4" />
                          Refuser
                        </Button>
                      </>
                    )}
                    {order.status === "preparing" && (
                      <Button 
                        size="sm" 
                        className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                        onClick={() => updateOrderStatus(order.id, "ready")}
                      >
                        Marquer comme pret
                      </Button>
                    )}
                    {order.status === "ready" && (
                      <div className="flex-1 text-center text-sm text-muted-foreground">
                        En attente du livreur...
                      </div>
                    )}
                    {order.status === "delivering" && (
                      <div className="flex-1 text-center text-sm text-blue-600">
                        Livreur en route...
                      </div>
                    )}
                  </div>
                </div>
              )
            })}

            {orders.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucune commande en cours
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Dishes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Plats les plus vendus</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topDishes.map((dish, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{dish.name}</p>
                  <p className="text-xs text-muted-foreground">{dish.orders} commandes</p>
                </div>
                <p className="text-sm font-bold text-primary">
                  {(dish.revenue / 1000000).toFixed(1)}M
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">Actions rapides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
              <span className="text-2xl">🍽️</span>
              <span>Ajouter un plat</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
              <span className="text-2xl">📊</span>
              <span>Voir rapports</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
              <span className="text-2xl">⏰</span>
              <span>Modifier horaires</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
              <span className="text-2xl">🎯</span>
              <span>Creer promo</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
