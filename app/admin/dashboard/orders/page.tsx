"use client";

import React from "react"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle,
  Bike,
  Eye,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Download,
  RefreshCw,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

// Mock data
const orders = [
  {
    id: "CMD-2024-001",
    customer: { name: "Fatou Diallo", phone: "622 45 67 89", address: "Ratoma, Cite des Medecins" },
    restaurant: { name: "Chez Mamadou", phone: "621 11 22 33" },
    driver: { name: "Moussa Keita", phone: "628 99 88 77" },
    items: [
      { name: "Riz Sauce Arachide", quantity: 2, price: 25000 },
      { name: "Poulet Yassa", quantity: 1, price: 35000 },
    ],
    subtotal: 85000,
    deliveryFee: 15000,
    total: 100000,
    status: "delivered",
    paymentMethod: "Orange Money",
    createdAt: "2024-01-15 14:30",
    deliveredAt: "2024-01-15 15:05",
  },
  {
    id: "CMD-2024-002",
    customer: { name: "Ibrahima Bah", phone: "628 11 22 33", address: "Dixinn, Universite" },
    restaurant: { name: "Fast Food Conakry", phone: "622 44 55 66" },
    driver: { name: "Amadou Diallo", phone: "629 77 66 55" },
    items: [
      { name: "Burger Africain", quantity: 1, price: 35000 },
      { name: "Frites", quantity: 1, price: 10000 },
      { name: "Bissap", quantity: 1, price: 10000 },
    ],
    subtotal: 55000,
    deliveryFee: 12000,
    total: 67000,
    status: "in_transit",
    paymentMethod: "MTN MoMo",
    createdAt: "2024-01-15 14:18",
    deliveredAt: null,
  },
  {
    id: "CMD-2024-003",
    customer: { name: "Mariama Camara", phone: "624 33 44 55", address: "Kipe, Conakry" },
    restaurant: { name: "Restaurant Le Palmier", phone: "625 66 77 88" },
    driver: null,
    items: [
      { name: "Thieboudienne", quantity: 2, price: 40000 },
      { name: "Jus de Gingembre", quantity: 2, price: 20000 },
    ],
    subtotal: 120000,
    deliveryFee: 18000,
    total: 138000,
    status: "preparing",
    paymentMethod: "Cash",
    createdAt: "2024-01-15 14:12",
    deliveredAt: null,
  },
  {
    id: "CMD-2024-004",
    customer: { name: "Ousmane Sow", phone: "627 88 99 00", address: "Bambeto, Conakry" },
    restaurant: { name: "Grill House", phone: "626 22 33 44" },
    driver: null,
    items: [
      { name: "Brochettes de Boeuf", quantity: 3, price: 60000 },
      { name: "Aloko", quantity: 1, price: 15000 },
      { name: "Coca Cola", quantity: 2, price: 20000 },
    ],
    subtotal: 95000,
    deliveryFee: 15000,
    total: 110000,
    status: "pending",
    paymentMethod: "Orange Money",
    createdAt: "2024-01-15 14:05",
    deliveredAt: null,
  },
  {
    id: "CMD-2024-005",
    customer: { name: "Aissatou Barry", phone: "623 55 66 77", address: "Cosa, Conakry" },
    restaurant: { name: "Chez Mamadou", phone: "621 11 22 33" },
    driver: { name: "Sekou Toure", phone: "620 44 33 22" },
    items: [
      { name: "Mafe", quantity: 1, price: 30000 },
      { name: "Riz Blanc", quantity: 1, price: 15000 },
      { name: "Jus de Bouye", quantity: 1, price: 10000 },
    ],
    subtotal: 55000,
    deliveryFee: 10000,
    total: 65000,
    status: "delivered",
    paymentMethod: "MTN MoMo",
    createdAt: "2024-01-15 13:45",
    deliveredAt: "2024-01-15 14:20",
  },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  pending: { label: "En attente", color: "bg-yellow-100 text-yellow-800", icon: Clock },
  preparing: { label: "En preparation", color: "bg-blue-100 text-blue-800", icon: Clock },
  in_transit: { label: "En livraison", color: "bg-primary/10 text-primary", icon: Bike },
  delivered: { label: "Livre", color: "bg-secondary/10 text-secondary", icon: CheckCircle2 },
  cancelled: { label: "Annule", color: "bg-destructive/10 text-destructive", icon: AlertCircle },
};

export default function AdminOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.restaurant.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Gestion des commandes</h1>
          <p className="text-muted-foreground">Suivez et gerez toutes les commandes de la plateforme</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Actualiser
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par ID, client, restaurant..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="preparing">En preparation</SelectItem>
                <SelectItem value="in_transit">En livraison</SelectItem>
                <SelectItem value="delivered">Livre</SelectItem>
                <SelectItem value="cancelled">Annule</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Total", value: orders.length, color: "bg-muted" },
          { label: "En attente", value: orders.filter((o) => o.status === "pending").length, color: "bg-yellow-100" },
          { label: "En preparation", value: orders.filter((o) => o.status === "preparing").length, color: "bg-blue-100" },
          { label: "En livraison", value: orders.filter((o) => o.status === "in_transit").length, color: "bg-primary/10" },
          { label: "Livrees", value: orders.filter((o) => o.status === "delivered").length, color: "bg-secondary/10" },
        ].map((stat) => (
          <Card key={stat.label} className={stat.color}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Orders Table */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Commandes ({filteredOrders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Client</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Restaurant</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">Livreur</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Total</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Statut</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const status = statusConfig[order.status];
                  return (
                    <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                      <td className="py-3 px-4">
                        <span className="font-mono text-sm text-foreground">{order.id}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs">
                              {order.customer.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-foreground">{order.customer.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <span className="text-muted-foreground">{order.restaurant.name}</span>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell">
                        {order.driver ? (
                          <span className="text-muted-foreground">{order.driver.name}</span>
                        ) : (
                          <span className="text-muted-foreground/50 italic">Non assigne</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="font-semibold text-foreground">
                          {order.total.toLocaleString()} GNF
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <Badge className={status.color}>
                          <status.icon className="w-3 h-3 mr-1" />
                          {status.label}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Affichage de 1 a {filteredOrders.length} sur {filteredOrders.length} resultats
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                1
              </Button>
              <Button variant="outline" size="sm" disabled>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between">
                  <span>Commande {selectedOrder.id}</span>
                  <Badge className={statusConfig[selectedOrder.status].color}>
                    {statusConfig[selectedOrder.status].label}
                  </Badge>
                </DialogTitle>
                <DialogDescription>
                  Cree le {selectedOrder.createdAt}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Customer Info */}
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-3">Client</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {selectedOrder.customer.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-foreground">{selectedOrder.customer.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      {selectedOrder.customer.phone}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {selectedOrder.customer.address}
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Articles commandes</h4>
                  <div className="space-y-2">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <span className="text-foreground">
                          {item.name} x{item.quantity}
                        </span>
                        <span className="font-medium text-foreground">
                          {item.price.toLocaleString()} GNF
                        </span>
                      </div>
                    ))}
                    <div className="border-t border-border pt-2 mt-2">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Sous-total</span>
                        <span>{selectedOrder.subtotal.toLocaleString()} GNF</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Frais de livraison</span>
                        <span>{selectedOrder.deliveryFee.toLocaleString()} GNF</span>
                      </div>
                      <div className="flex justify-between font-bold text-foreground mt-2">
                        <span>Total</span>
                        <span>{selectedOrder.total.toLocaleString()} GNF</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment */}
                <div className="p-4 bg-secondary/10 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Mode de paiement</span>
                    <span className="font-semibold text-foreground">{selectedOrder.paymentMethod}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {selectedOrder.status === "pending" && (
                    <>
                      <Button className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                        Confirmer
                      </Button>
                      <Button variant="outline" className="flex-1 text-destructive border-destructive bg-transparent">
                        Annuler
                      </Button>
                    </>
                  )}
                  {selectedOrder.status === "preparing" && (
                    <Button className="flex-1 bg-primary hover:bg-primary/90">
                      Assigner un livreur
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
