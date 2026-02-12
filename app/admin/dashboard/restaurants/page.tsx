"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
  Clock,
  ShoppingBag,
  TrendingUp,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock data
const restaurants = [
  {
    id: 1,
    name: "Chez Mamadou",
    category: "Africain",
    address: "Kaloum, Rue KA-020, Conakry",
    phone: "621 11 22 33",
    rating: 4.8,
    totalOrders: 1250,
    revenue: 62500000,
    isOpen: true,
    isVerified: true,
    joinedDate: "2023-06-15",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    name: "Fast Food Conakry",
    category: "Fast Food",
    address: "Matam, Avenue de la Republique, Conakry",
    phone: "622 44 55 66",
    rating: 4.6,
    totalOrders: 980,
    revenue: 49000000,
    isOpen: true,
    isVerified: true,
    joinedDate: "2023-08-22",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    name: "Restaurant Le Palmier",
    category: "Africain",
    address: "Ratoma, Cite Chemin de Fer, Conakry",
    phone: "625 66 77 88",
    rating: 4.9,
    totalOrders: 856,
    revenue: 68480000,
    isOpen: false,
    isVerified: true,
    joinedDate: "2023-04-10",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    name: "Grill House",
    category: "Grillades",
    address: "Dixinn, Universite, Conakry",
    phone: "626 22 33 44",
    rating: 4.5,
    totalOrders: 720,
    revenue: 43200000,
    isOpen: true,
    isVerified: false,
    joinedDate: "2023-10-05",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=100&h=100&fit=crop",
  },
  {
    id: 5,
    name: "Cafe de Conakry",
    category: "Cafe",
    address: "Kaloum, Centre Ville, Conakry",
    phone: "627 88 99 00",
    rating: 4.3,
    totalOrders: 540,
    revenue: 27000000,
    isOpen: true,
    isVerified: true,
    joinedDate: "2023-11-18",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=100&h=100&fit=crop",
  },
];

export default function AdminRestaurantsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || restaurant.category === categoryFilter;
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "open" && restaurant.isOpen) ||
      (statusFilter === "closed" && !restaurant.isOpen) ||
      (statusFilter === "verified" && restaurant.isVerified) ||
      (statusFilter === "unverified" && !restaurant.isVerified);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalRevenue = restaurants.reduce((sum, r) => sum + r.revenue, 0);
  const totalOrders = restaurants.reduce((sum, r) => sum + r.totalOrders, 0);
  const averageRating = (restaurants.reduce((sum, r) => sum + r.rating, 0) / restaurants.length).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Gestion des restaurants</h1>
          <p className="text-muted-foreground">Gerez les restaurants partenaires de BANTABA</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Ajouter un restaurant
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{restaurants.length}</p>
                <p className="text-sm text-muted-foreground">Restaurants</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{(totalRevenue / 1000000).toFixed(0)}M</p>
                <p className="text-sm text-muted-foreground">Revenus (GNF)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/30 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalOrders.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Commandes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{averageRating}</p>
                <p className="text-sm text-muted-foreground">Note moyenne</p>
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
                placeholder="Rechercher un restaurant..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Categorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes</SelectItem>
                <SelectItem value="Africain">Africain</SelectItem>
                <SelectItem value="Fast Food">Fast Food</SelectItem>
                <SelectItem value="Grillades">Grillades</SelectItem>
                <SelectItem value="Cafe">Cafe</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous</SelectItem>
                <SelectItem value="open">Ouvert</SelectItem>
                <SelectItem value="closed">Ferme</SelectItem>
                <SelectItem value="verified">Verifie</SelectItem>
                <SelectItem value="unverified">Non verifie</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Restaurants Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRestaurants.map((restaurant) => (
          <Card key={restaurant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardHeader className="p-4 pb-2">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-muted">
                    <img
                      src={restaurant.image || "/placeholder.svg"}
                      alt={restaurant.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-base flex items-center gap-2">
                      {restaurant.name}
                      {restaurant.isVerified && (
                        <CheckCircle2 className="w-4 h-4 text-secondary" />
                      )}
                    </CardTitle>
                    <Badge variant="secondary" className="text-xs mt-1">
                      {restaurant.category}
                    </Badge>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="w-4 h-4 mr-2" />
                      Voir details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="w-4 h-4 mr-2" />
                      Modifier
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{restaurant.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>{restaurant.phone}</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-semibold text-foreground">{restaurant.rating}</span>
                    <span className="text-sm text-muted-foreground">
                      ({restaurant.totalOrders} cmd)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs ${restaurant.isOpen ? "text-secondary" : "text-muted-foreground"}`}>
                      {restaurant.isOpen ? "Ouvert" : "Ferme"}
                    </span>
                    <Switch
                      checked={restaurant.isOpen}
                      className="data-[state=checked]:bg-secondary"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Revenus total</span>
                  <span className="font-bold text-foreground">
                    {(restaurant.revenue / 1000000).toFixed(1)}M GNF
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRestaurants.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center">
            <XCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Aucun restaurant trouve</h3>
            <p className="text-muted-foreground">
              Essayez de modifier vos filtres ou ajoutez un nouveau restaurant.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
