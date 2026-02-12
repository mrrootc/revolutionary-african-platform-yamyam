"use client";

import React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ShoppingBag,
  Users,
  Store,
  Bike,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  DollarSign,
  MapPin,
} from "lucide-react";

// Mock data
const stats = [
  {
    title: "Commandes aujourd'hui",
    value: "156",
    change: "+12%",
    trend: "up",
    icon: ShoppingBag,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Revenus du jour",
    value: "8,450,000 GNF",
    change: "+8%",
    trend: "up",
    icon: DollarSign,
    color: "bg-secondary/10 text-secondary",
  },
  {
    title: "Nouveaux clients",
    value: "34",
    change: "+23%",
    trend: "up",
    icon: Users,
    color: "bg-accent/30 text-accent-foreground",
  },
  {
    title: "Livreurs actifs",
    value: "45",
    change: "-5%",
    trend: "down",
    icon: Bike,
    color: "bg-muted text-muted-foreground",
  },
];

const recentOrders = [
  {
    id: "CMD-2024-001",
    customer: "Fatou Diallo",
    restaurant: "Chez Mamadou",
    total: 85000,
    status: "delivered",
    time: "Il y a 5 min",
  },
  {
    id: "CMD-2024-002",
    customer: "Ibrahima Bah",
    restaurant: "Fast Food Conakry",
    total: 55000,
    status: "in_transit",
    time: "Il y a 12 min",
  },
  {
    id: "CMD-2024-003",
    customer: "Mariama Camara",
    restaurant: "Restaurant Le Palmier",
    total: 120000,
    status: "preparing",
    time: "Il y a 18 min",
  },
  {
    id: "CMD-2024-004",
    customer: "Ousmane Sow",
    restaurant: "Grill House",
    total: 95000,
    status: "pending",
    time: "Il y a 25 min",
  },
  {
    id: "CMD-2024-005",
    customer: "Aissatou Barry",
    restaurant: "Chez Mamadou",
    total: 65000,
    status: "delivered",
    time: "Il y a 32 min",
  },
];

const topRestaurants = [
  { name: "Chez Mamadou", orders: 45, revenue: 2250000, rating: 4.8 },
  { name: "Fast Food Conakry", orders: 38, revenue: 1900000, rating: 4.6 },
  { name: "Restaurant Le Palmier", orders: 32, revenue: 2560000, rating: 4.9 },
  { name: "Grill House", orders: 28, revenue: 1680000, rating: 4.5 },
];

const activeZones = [
  { name: "Kaloum", orders: 42, drivers: 12 },
  { name: "Ratoma", orders: 38, drivers: 15 },
  { name: "Matam", orders: 31, drivers: 8 },
  { name: "Dixinn", orders: 25, drivers: 10 },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  pending: { label: "En attente", color: "bg-yellow-100 text-yellow-800", icon: Clock },
  preparing: { label: "En preparation", color: "bg-blue-100 text-blue-800", icon: Clock },
  in_transit: { label: "En livraison", color: "bg-primary/10 text-primary", icon: Bike },
  delivered: { label: "Livre", color: "bg-secondary/10 text-secondary", icon: CheckCircle2 },
  cancelled: { label: "Annule", color: "bg-destructive/10 text-destructive", icon: AlertCircle },
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    {stat.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-secondary" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-destructive" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        stat.trend === "up" ? "text-secondary" : "text-destructive"
                      }`}
                    >
                      {stat.change}
                    </span>
                    <span className="text-sm text-muted-foreground">vs hier</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg">Commandes recentes</CardTitle>
            <Button variant="ghost" size="sm" className="text-primary">
              Voir tout
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => {
                const status = statusConfig[order.status];
                return (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary/10 text-primary text-sm">
                          {order.customer.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{order.customer}</p>
                        <p className="text-sm text-muted-foreground">{order.restaurant}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <p className="font-semibold text-foreground">
                          {order.total.toLocaleString()} GNF
                        </p>
                        <p className="text-xs text-muted-foreground">{order.time}</p>
                      </div>
                      <Badge className={status.color}>
                        <status.icon className="w-3 h-3 mr-1" />
                        {status.label}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Active Zones */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Zones actives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activeZones.map((zone, index) => (
                <div
                  key={zone.name}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{zone.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {zone.drivers} livreurs actifs
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{zone.orders}</p>
                    <p className="text-xs text-muted-foreground">commandes</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Restaurants */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Store className="w-5 h-5 text-secondary" />
              Top Restaurants
            </CardTitle>
            <Button variant="ghost" size="sm" className="text-primary">
              Voir tout
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topRestaurants.map((restaurant, index) => (
                <div
                  key={restaurant.name}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                        index === 0
                          ? "bg-accent text-accent-foreground"
                          : index === 1
                          ? "bg-muted-foreground/20 text-muted-foreground"
                          : index === 2
                          ? "bg-primary/20 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{restaurant.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {restaurant.orders} commandes
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">
                      {(restaurant.revenue / 1000000).toFixed(1)}M GNF
                    </p>
                    <div className="flex items-center justify-end gap-1">
                      <span className="text-xs text-accent">★</span>
                      <span className="text-xs text-muted-foreground">{restaurant.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Actions rapides</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
                <Store className="w-6 h-6 text-primary" />
                <span className="text-sm">Ajouter restaurant</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
                <Bike className="w-6 h-6 text-secondary" />
                <span className="text-sm">Ajouter livreur</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
                <MapPin className="w-6 h-6 text-accent-foreground" />
                <span className="text-sm">Gerer zones</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col gap-2 bg-transparent">
                <AlertCircle className="w-6 h-6 text-destructive" />
                <span className="text-sm">Voir alertes</span>
              </Button>
            </div>

            {/* System Status */}
            <div className="mt-6 p-4 bg-secondary/10 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-foreground">Etat du systeme</h4>
                <Badge className="bg-secondary/20 text-secondary">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Operationnel
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-foreground">99.9%</p>
                  <p className="text-xs text-muted-foreground">Disponibilite</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">45ms</p>
                  <p className="text-xs text-muted-foreground">Latence</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">0</p>
                  <p className="text-xs text-muted-foreground">Erreurs</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
