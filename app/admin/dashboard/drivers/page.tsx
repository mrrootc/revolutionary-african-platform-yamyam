"use client";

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
  Plus,
  Star,
  MapPin,
  Phone,
  Bike,
  Package,
  Wallet,
  TrendingUp,
  MoreVertical,
  Eye,
  Edit,
  Ban,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock data
const drivers = [
  {
    id: 1,
    name: "Moussa Keita",
    phone: "628 99 88 77",
    zone: "Kaloum",
    status: "online",
    vehicleType: "Moto",
    rating: 4.9,
    totalDeliveries: 856,
    earnings: 12840000,
    joinedDate: "2023-05-10",
    currentOrder: "CMD-2024-002",
  },
  {
    id: 2,
    name: "Amadou Diallo",
    phone: "629 77 66 55",
    zone: "Ratoma",
    status: "busy",
    vehicleType: "Moto",
    rating: 4.7,
    totalDeliveries: 724,
    earnings: 10860000,
    joinedDate: "2023-06-22",
    currentOrder: "CMD-2024-003",
  },
  {
    id: 3,
    name: "Sekou Toure",
    phone: "620 44 33 22",
    zone: "Matam",
    status: "online",
    vehicleType: "Velo",
    rating: 4.8,
    totalDeliveries: 612,
    earnings: 9180000,
    joinedDate: "2023-07-15",
    currentOrder: null,
  },
  {
    id: 4,
    name: "Ibrahim Camara",
    phone: "623 11 22 33",
    zone: "Dixinn",
    status: "offline",
    vehicleType: "Moto",
    rating: 4.5,
    totalDeliveries: 498,
    earnings: 7470000,
    joinedDate: "2023-08-01",
    currentOrder: null,
  },
  {
    id: 5,
    name: "Mamadou Barry",
    phone: "625 88 99 00",
    zone: "Kaloum",
    status: "online",
    vehicleType: "Moto",
    rating: 4.6,
    totalDeliveries: 435,
    earnings: 6525000,
    joinedDate: "2023-09-12",
    currentOrder: null,
  },
  {
    id: 6,
    name: "Oumar Sow",
    phone: "627 55 44 33",
    zone: "Ratoma",
    status: "busy",
    vehicleType: "Moto",
    rating: 4.4,
    totalDeliveries: 389,
    earnings: 5835000,
    joinedDate: "2023-10-05",
    currentOrder: "CMD-2024-007",
  },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  online: { label: "En ligne", color: "bg-secondary/10 text-secondary" },
  busy: { label: "En course", color: "bg-primary/10 text-primary" },
  offline: { label: "Hors ligne", color: "bg-muted text-muted-foreground" },
};

export default function AdminDriversPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [zoneFilter, setZoneFilter] = useState("all");

  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery);
    const matchesStatus = statusFilter === "all" || driver.status === statusFilter;
    const matchesZone = zoneFilter === "all" || driver.zone === zoneFilter;
    return matchesSearch && matchesStatus && matchesZone;
  });

  const onlineDrivers = drivers.filter((d) => d.status === "online").length;
  const busyDrivers = drivers.filter((d) => d.status === "busy").length;
  const totalEarnings = drivers.reduce((sum, d) => sum + d.earnings, 0);
  const totalDeliveries = drivers.reduce((sum, d) => sum + d.totalDeliveries, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Gestion des livreurs</h1>
          <p className="text-muted-foreground">Gerez les livreurs partenaires de BANTABA</p>
        </div>
        <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
          <Plus className="w-4 h-4 mr-2" />
          Ajouter un livreur
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Bike className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{drivers.length}</p>
                <p className="text-sm text-muted-foreground">Total livreurs</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-secondary/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary">{onlineDrivers}</p>
                <p className="text-sm text-muted-foreground">En ligne</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{busyDrivers}</p>
                <p className="text-sm text-muted-foreground">En course</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/30 rounded-lg flex items-center justify-center">
                <Wallet className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{(totalEarnings / 1000000).toFixed(0)}M</p>
                <p className="text-sm text-muted-foreground">Gains (GNF)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom ou telephone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous</SelectItem>
                <SelectItem value="online">En ligne</SelectItem>
                <SelectItem value="busy">En course</SelectItem>
                <SelectItem value="offline">Hors ligne</SelectItem>
              </SelectContent>
            </Select>
            <Select value={zoneFilter} onValueChange={setZoneFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Zone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes</SelectItem>
                <SelectItem value="Kaloum">Kaloum</SelectItem>
                <SelectItem value="Ratoma">Ratoma</SelectItem>
                <SelectItem value="Matam">Matam</SelectItem>
                <SelectItem value="Dixinn">Dixinn</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Drivers Table */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Livreurs ({filteredDrivers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Livreur</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Zone</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Statut</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">Note</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground hidden sm:table-cell">Livraisons</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Gains</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDrivers.map((driver) => {
                  const status = statusConfig[driver.status];
                  return (
                    <tr key={driver.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-secondary/10 text-secondary">
                              {driver.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-foreground">{driver.name}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {driver.phone}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {driver.zone}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <Badge className={status.color}>
                          {status.label}
                        </Badge>
                        {driver.currentOrder && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {driver.currentOrder}
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center hidden lg:table-cell">
                        <div className="flex items-center justify-center gap-1">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          <span className="font-medium text-foreground">{driver.rating}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right hidden sm:table-cell">
                        <span className="font-medium text-foreground">{driver.totalDeliveries}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="font-semibold text-secondary">
                          {(driver.earnings / 1000000).toFixed(1)}M
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              Voir profil
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Modifier
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <TrendingUp className="w-4 h-4 mr-2" />
                              Historique
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Ban className="w-4 h-4 mr-2" />
                              Suspendre
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filteredDrivers.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <XCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Aucun livreur trouve</h3>
            <p className="text-muted-foreground">
              Essayez de modifier vos filtres ou ajoutez un nouveau livreur.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
