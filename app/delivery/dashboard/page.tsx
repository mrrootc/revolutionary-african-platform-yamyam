"use client";

import { useState } from "react";
import { BantabaLogo } from "@/components/bantaba-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Bike,
  MapPin,
  Phone,
  Clock,
  Wallet,
  Navigation,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Bell,
  User,
  TrendingUp,
  Package,
  Star,
} from "lucide-react";

// Mock data
const pendingDeliveries = [
  {
    id: "DEL001",
    restaurant: "Chez Mamadou",
    restaurantAddress: "Kaloum, Conakry",
    customer: "Fatou Diallo",
    customerAddress: "Ratoma, Cite des Medecins",
    customerPhone: "622 45 67 89",
    items: ["Riz Sauce Arachide x2", "Poulet Yassa"],
    total: 85000,
    deliveryFee: 15000,
    distance: "4.2 km",
    estimatedTime: "25 min",
    status: "pending",
  },
  {
    id: "DEL002",
    restaurant: "Fast Food Conakry",
    restaurantAddress: "Matam, Conakry",
    customer: "Ibrahima Bah",
    customerAddress: "Dixinn, Universite",
    customerPhone: "628 11 22 33",
    items: ["Burger Africain x1", "Frites", "Bissap"],
    total: 55000,
    deliveryFee: 12000,
    distance: "2.8 km",
    estimatedTime: "15 min",
    status: "pending",
  },
];

const completedToday = [
  {
    id: "DEL098",
    customer: "Mariama Camara",
    address: "Kipe, Conakry",
    deliveryFee: 15000,
    rating: 5,
    completedAt: "14:30",
  },
  {
    id: "DEL097",
    customer: "Ousmane Sow",
    address: "Bambeto, Conakry",
    deliveryFee: 12000,
    rating: 4,
    completedAt: "13:15",
  },
  {
    id: "DEL096",
    customer: "Aissatou Barry",
    address: "Cosa, Conakry",
    deliveryFee: 18000,
    rating: 5,
    completedAt: "11:45",
  },
];

export default function DeliveryDashboardPage() {
  const [isOnline, setIsOnline] = useState(true);
  const [activeDelivery, setActiveDelivery] = useState<typeof pendingDeliveries[0] | null>(null);

  const todayEarnings = completedToday.reduce((sum, d) => sum + d.deliveryFee, 0);
  const todayDeliveries = completedToday.length;
  const averageRating = (completedToday.reduce((sum, d) => sum + d.rating, 0) / completedToday.length).toFixed(1);

  const acceptDelivery = (delivery: typeof pendingDeliveries[0]) => {
    setActiveDelivery(delivery);
  };

  const completeDelivery = () => {
    setActiveDelivery(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <BantabaLogo size="sm" />
            <div className="flex items-center gap-4">
              {/* Online Toggle */}
              <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full">
                <span className={`text-sm font-medium ${isOnline ? "text-secondary" : "text-muted-foreground"}`}>
                  {isOnline ? "En ligne" : "Hors ligne"}
                </span>
                <Switch
                  checked={isOnline}
                  onCheckedChange={setIsOnline}
                  className="data-[state=checked]:bg-secondary"
                />
              </div>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  2
                </span>
              </Button>
              <Avatar className="w-9 h-9">
                <AvatarFallback className="bg-secondary text-secondary-foreground">
                  <User className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Gains du jour</p>
                  <p className="text-2xl font-bold">{todayEarnings.toLocaleString()} GNF</p>
                </div>
                <Wallet className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Livraisons</p>
                  <p className="text-2xl font-bold text-foreground">{todayDeliveries}</p>
                </div>
                <Package className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Note moyenne</p>
                  <div className="flex items-center gap-1">
                    <p className="text-2xl font-bold text-foreground">{averageRating}</p>
                    <Star className="w-5 h-5 fill-accent text-accent" />
                  </div>
                </div>
                <TrendingUp className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">En attente</p>
                  <p className="text-2xl font-bold text-foreground">{pendingDeliveries.length}</p>
                </div>
                <Clock className="w-8 h-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Delivery */}
        {activeDelivery && (
          <Card className="border-2 border-secondary bg-secondary/5">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-secondary">
                  <Bike className="w-5 h-5" />
                  Livraison en cours
                </CardTitle>
                <Badge className="bg-secondary text-secondary-foreground">
                  {activeDelivery.id}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Route Info */}
              <div className="space-y-3">
                {/* Pickup */}
                <div className="flex items-start gap-3 p-3 bg-card rounded-lg border border-border">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Package className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Recuperer chez</p>
                    <p className="font-semibold text-foreground">{activeDelivery.restaurant}</p>
                    <p className="text-sm text-muted-foreground">{activeDelivery.restaurantAddress}</p>
                  </div>
                  <Button size="sm" variant="outline" className="flex-shrink-0 bg-transparent">
                    <Navigation className="w-4 h-4 mr-1" />
                    GPS
                  </Button>
                </div>

                {/* Delivery */}
                <div className="flex items-start gap-3 p-3 bg-card rounded-lg border border-border">
                  <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Livrer a</p>
                    <p className="font-semibold text-foreground">{activeDelivery.customer}</p>
                    <p className="text-sm text-muted-foreground">{activeDelivery.customerAddress}</p>
                  </div>
                  <Button size="sm" variant="outline" className="flex-shrink-0 bg-transparent">
                    <Phone className="w-4 h-4 mr-1" />
                    Appeler
                  </Button>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium text-foreground mb-2">Articles:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {activeDelivery.items.map((item, i) => (
                    <li key={i}>- {item}</li>
                  ))}
                </ul>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {activeDelivery.distance}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {activeDelivery.estimatedTime}
                  </span>
                </div>
                <span className="font-bold text-secondary">
                  +{activeDelivery.deliveryFee.toLocaleString()} GNF
                </span>
              </div>

              {/* Action */}
              <Button 
                onClick={completeDelivery}
                className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Marquer comme livree
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Available Deliveries */}
        {!activeDelivery && isOnline && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                Livraisons disponibles
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingDeliveries.map((delivery) => (
                <div
                  key={delivery.id}
                  className="p-4 border border-border rounded-xl hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-foreground">{delivery.restaurant}</p>
                      <p className="text-sm text-muted-foreground">{delivery.restaurantAddress}</p>
                    </div>
                    <Badge variant="outline">{delivery.id}</Badge>
                  </div>
                  
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                    <ChevronRight className="w-4 h-4" />
                    <span>{delivery.customerAddress}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {delivery.distance}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {delivery.estimatedTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-secondary">
                        +{delivery.deliveryFee.toLocaleString()} GNF
                      </span>
                      <Button
                        size="sm"
                        onClick={() => acceptDelivery(delivery)}
                        className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      >
                        Accepter
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Offline State */}
        {!isOnline && !activeDelivery && (
          <Card className="border-dashed">
            <CardContent className="py-12 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Vous etes hors ligne</h3>
              <p className="text-muted-foreground mb-4">
                Activez votre statut en ligne pour recevoir des livraisons
              </p>
              <Button onClick={() => setIsOnline(true)} className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Passer en ligne
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Today's History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-muted-foreground" />
              Historique du jour
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {completedToday.map((delivery) => (
                <div
                  key={delivery.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{delivery.customer}</p>
                      <p className="text-sm text-muted-foreground">{delivery.address}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-secondary">+{delivery.deliveryFee.toLocaleString()} GNF</p>
                    <div className="flex items-center gap-1 justify-end">
                      <Star className="w-3 h-3 fill-accent text-accent" />
                      <span className="text-sm text-muted-foreground">{delivery.rating}.0</span>
                      <span className="text-sm text-muted-foreground">- {delivery.completedAt}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border py-2 px-4">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <Button variant="ghost" className="flex-col gap-1 h-auto py-2 text-secondary">
            <Bike className="w-5 h-5" />
            <span className="text-xs">Livraisons</span>
          </Button>
          <Button variant="ghost" className="flex-col gap-1 h-auto py-2 text-muted-foreground">
            <Wallet className="w-5 h-5" />
            <span className="text-xs">Gains</span>
          </Button>
          <Button variant="ghost" className="flex-col gap-1 h-auto py-2 text-muted-foreground">
            <Clock className="w-5 h-5" />
            <span className="text-xs">Historique</span>
          </Button>
          <Button variant="ghost" className="flex-col gap-1 h-auto py-2 text-muted-foreground">
            <User className="w-5 h-5" />
            <span className="text-xs">Profil</span>
          </Button>
        </div>
      </nav>
    </div>
  );
}
