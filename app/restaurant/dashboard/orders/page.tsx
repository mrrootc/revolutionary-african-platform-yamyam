"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Filter,
  ShoppingBag,
  Timer,
  CheckCircle2,
  Bike,
  XCircle,
  Clock,
  MapPin,
  Phone,
  MessageSquare,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const allOrders = [
  {
    id: "CMD-001",
    customer: "Mamadou Diallo",
    phone: "+224 620 12 34 56",
    items: [
      { name: "Riz sauce feuille", qty: 2, price: 25000, options: ["Sans piment"] },
      { name: "Fanta Orange", qty: 1, price: 8000, options: [] },
    ],
    total: 58000,
    time: "14:32",
    status: "new",
    address: "Kaloum, Rue KA-020, Quartier Boulbinet",
    paymentMethod: "Orange Money",
    deliveryFee: 8000,
    note: "Appeler avant livraison",
  },
  {
    id: "CMD-002",
    customer: "Aissatou Bah",
    phone: "+224 621 98 76 54",
    items: [
      { name: "Mafe poulet", qty: 1, price: 30000, options: ["Piment moyen"] },
      { name: "Jus bissap", qty: 2, price: 6000, options: [] },
    ],
    total: 42000,
    time: "14:28",
    status: "preparing",
    address: "Matam, Carrefour T2",
    paymentMethod: "MTN MoMo",
    deliveryFee: 10000,
    note: "",
  },
  {
    id: "CMD-003",
    customer: "Ibrahim Sow",
    phone: "+224 622 45 67 89",
    items: [
      { name: "Brochettes mix", qty: 3, price: 15000, options: ["Sauce piment"] },
      { name: "Attieke simple", qty: 1, price: 15000, options: [] },
    ],
    total: 75000,
    time: "14:15",
    status: "ready",
    address: "Ratoma, Cosa",
    paymentMethod: "Cash",
    deliveryFee: 12000,
    note: "",
  },
  {
    id: "CMD-004",
    customer: "Fatou Keita",
    phone: "+224 623 11 22 33",
    items: [
      { name: "Thieboudienne royal", qty: 1, price: 35000, options: [] },
    ],
    total: 35000,
    time: "14:05",
    status: "delivering",
    address: "Dixinn, Belle Vue",
    paymentMethod: "Orange Money",
    deliveryFee: 15000,
    note: "Sonnette cassee - appeler",
  },
  {
    id: "CMD-005",
    customer: "Ousmane Barry",
    phone: "+224 624 55 66 77",
    items: [
      { name: "Poulet yassa", qty: 2, price: 28000, options: ["Extra oignons"] },
    ],
    total: 56000,
    time: "13:45",
    status: "completed",
    address: "Matoto, Cite",
    paymentMethod: "Carte",
    deliveryFee: 8000,
    note: "",
  },
]

const statusConfig = {
  new: { label: "Nouvelle", color: "bg-primary text-primary-foreground", icon: ShoppingBag },
  preparing: { label: "Preparation", color: "bg-accent text-accent-foreground", icon: Timer },
  ready: { label: "Pret", color: "bg-secondary text-secondary-foreground", icon: CheckCircle2 },
  delivering: { label: "Livraison", color: "bg-blue-500 text-white", icon: Bike },
  completed: { label: "Terminee", color: "bg-muted text-muted-foreground", icon: CheckCircle2 },
  cancelled: { label: "Annulee", color: "bg-destructive text-destructive-foreground", icon: XCircle },
}

export default function RestaurantOrders() {
  const [orders, setOrders] = useState(allOrders)
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === "all" || order.status === filter
    const matchesSearch = order.id.toLowerCase().includes(search.toLowerCase()) ||
                          order.customer.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ))
  }

  const selected = orders.find(o => o.id === selectedOrder)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Commandes</h1>
          <p className="text-muted-foreground">{filteredOrders.length} commandes</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="Rechercher par ID ou client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filtrer par statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes</SelectItem>
            <SelectItem value="new">Nouvelles</SelectItem>
            <SelectItem value="preparing">En preparation</SelectItem>
            <SelectItem value="ready">Pretes</SelectItem>
            <SelectItem value="delivering">En livraison</SelectItem>
            <SelectItem value="completed">Terminees</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Orders List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredOrders.map((order) => {
            const status = statusConfig[order.status as keyof typeof statusConfig]
            return (
              <Card 
                key={order.id}
                className={`cursor-pointer transition-all ${
                  selectedOrder === order.id ? "ring-2 ring-primary" : "hover:shadow-md"
                }`}
                onClick={() => setSelectedOrder(order.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground">{order.id}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                          {status.label}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3" />
                        {order.time}
                      </p>
                    </div>
                    <span className="font-bold text-primary">{order.total.toLocaleString()} GNF</span>
                  </div>

                  <div className="mb-3">
                    <p className="font-medium text-foreground">{order.customer}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {order.address}
                    </p>
                  </div>

                  <div className="text-sm text-muted-foreground mb-3">
                    {order.items.map((item, i) => (
                      <span key={i}>
                        {item.qty}x {item.name}
                        {i < order.items.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    {order.status === "new" && (
                      <>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                          onClick={(e) => {
                            e.stopPropagation()
                            updateOrderStatus(order.id, "preparing")
                          }}
                        >
                          Accepter
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation()
                            updateOrderStatus(order.id, "cancelled")
                          }}
                        >
                          Refuser
                        </Button>
                      </>
                    )}
                    {order.status === "preparing" && (
                      <Button 
                        size="sm" 
                        className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                        onClick={(e) => {
                          e.stopPropagation()
                          updateOrderStatus(order.id, "ready")
                        }}
                      >
                        Marquer pret
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}

          {filteredOrders.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              Aucune commande trouvee
            </div>
          )}
        </div>

        {/* Order Detail */}
        <div className="hidden lg:block">
          {selected ? (
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-foreground">{selected.id}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    statusConfig[selected.status as keyof typeof statusConfig].color
                  }`}>
                    {statusConfig[selected.status as keyof typeof statusConfig].label}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Customer Info */}
                <div className="p-3 bg-muted rounded-xl">
                  <p className="font-semibold text-foreground">{selected.customer}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Button size="sm" variant="outline" className="gap-1 bg-transparent">
                      <Phone className="w-4 h-4" />
                      Appeler
                    </Button>
                    <Button size="sm" variant="outline" className="gap-1 bg-transparent">
                      <MessageSquare className="w-4 h-4" />
                      Message
                    </Button>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Adresse de livraison</p>
                  <p className="text-sm text-muted-foreground">{selected.address}</p>
                </div>

                {/* Items */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Articles</p>
                  <div className="space-y-2">
                    {selected.items.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <div>
                          <span className="text-foreground">{item.qty}x {item.name}</span>
                          {item.options.length > 0 && (
                            <p className="text-xs text-muted-foreground">{item.options.join(", ")}</p>
                          )}
                        </div>
                        <span className="text-foreground">{(item.price * item.qty).toLocaleString()} GNF</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Note */}
                {selected.note && (
                  <div className="p-3 bg-accent/20 rounded-xl">
                    <p className="text-sm font-medium text-foreground mb-1">Note client</p>
                    <p className="text-sm text-muted-foreground">{selected.note}</p>
                  </div>
                )}

                {/* Summary */}
                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span className="text-foreground">{(selected.total - selected.deliveryFee).toLocaleString()} GNF</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Livraison</span>
                    <span className="text-foreground">{selected.deliveryFee.toLocaleString()} GNF</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary">{selected.total.toLocaleString()} GNF</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Paiement</span>
                    <span className="text-foreground">{selected.paymentMethod}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                Selectionnez une commande pour voir les details
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
