"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { BantabaLogo } from "@/components/bantaba-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Star,
  Clock,
  MapPin,
  Plus,
  Minus,
  ShoppingBag,
  Search,
  Heart,
  Share2,
  Info,
  ChevronRight,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// Mock restaurant data
const restaurant = {
  id: 1,
  name: "Chez Mamadou",
  description: "Cuisine traditionnelle guineenne authentique depuis 1995. Specialites de la region de Haute-Guinee avec des recettes familiales transmises de generation en generation.",
  category: "Africain",
  rating: 4.8,
  reviewCount: 256,
  deliveryTime: "25-35",
  deliveryFee: 15000,
  minOrder: 30000,
  address: "Kaloum, Rue KA-020, Conakry",
  phone: "621 11 22 33",
  openingHours: "10:00 - 22:00",
  image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop",
};

const menuCategories = [
  { id: "plats", name: "Plats Principaux" },
  { id: "accompagnements", name: "Accompagnements" },
  { id: "boissons", name: "Boissons" },
  { id: "desserts", name: "Desserts" },
];

const menuItems = [
  {
    id: 1,
    category: "plats",
    name: "Riz Sauce Arachide",
    description: "Riz parfume accompagne de notre sauce arachide maison avec viande de boeuf tendre",
    price: 35000,
    image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=200&h=200&fit=crop",
    popular: true,
  },
  {
    id: 2,
    category: "plats",
    name: "Poulet Yassa",
    description: "Poulet marine aux oignons caramelises et citron, servi avec riz blanc",
    price: 45000,
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=200&h=200&fit=crop",
    popular: true,
  },
  {
    id: 3,
    category: "plats",
    name: "Thieboudienne",
    description: "Le celebre riz au poisson senegalais avec legumes frais",
    price: 40000,
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=200&h=200&fit=crop",
    popular: false,
  },
  {
    id: 4,
    category: "plats",
    name: "Mafe",
    description: "Ragout de boeuf a la pate d'arachide, saveurs douces et epicees",
    price: 38000,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop",
    popular: true,
  },
  {
    id: 5,
    category: "accompagnements",
    name: "Aloko",
    description: "Bananes plantains frites croustillantes",
    price: 10000,
    image: "https://images.unsplash.com/photo-1528751014936-863e6e7a319c?w=200&h=200&fit=crop",
    popular: false,
  },
  {
    id: 6,
    category: "accompagnements",
    name: "Riz Blanc",
    description: "Portion de riz blanc parfume",
    price: 8000,
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=200&h=200&fit=crop",
    popular: false,
  },
  {
    id: 7,
    category: "boissons",
    name: "Bissap",
    description: "Jus d'hibiscus frais fait maison",
    price: 5000,
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200&h=200&fit=crop",
    popular: true,
  },
  {
    id: 8,
    category: "boissons",
    name: "Jus de Gingembre",
    description: "Boisson energisante au gingembre frais",
    price: 5000,
    image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=200&h=200&fit=crop",
    popular: false,
  },
  {
    id: 9,
    category: "boissons",
    name: "Jus de Bouye",
    description: "Jus de fruit du baobab cremeux",
    price: 6000,
    image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=200&h=200&fit=crop",
    popular: false,
  },
  {
    id: 10,
    category: "desserts",
    name: "Thiakry",
    description: "Couscous de mil au lait caille sucre",
    price: 8000,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop",
    popular: false,
  },
];

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function RestaurantDetailPage() {
  const params = useParams();
  const [activeCategory, setActiveCategory] = useState("plats");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && (searchQuery === "" || matchesSearch);
  });

  const addToCart = (item: typeof menuItems[0]) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
        );
      }
      return prev.filter((i) => i.id !== itemId);
    });
  };

  const getItemQuantity = (itemId: number) => {
    return cart.find((i) => i.id === itemId)?.quantity || 0;
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/order">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <BantabaLogo size="sm" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Restaurant Hero */}
      <div className="relative h-48 sm:h-64 overflow-hidden">
        <img
          src={restaurant.image || "/placeholder.svg"}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-card">
          <Badge className="bg-primary text-primary-foreground mb-2">{restaurant.category}</Badge>
          <h1 className="text-2xl sm:text-3xl font-bold">{restaurant.name}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm">
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-accent text-accent" />
              {restaurant.rating} ({restaurant.reviewCount})
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {restaurant.deliveryTime} min
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {restaurant.deliveryFee.toLocaleString()} GNF
            </span>
          </div>
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="container mx-auto px-4 py-4">
        <Card className="mb-4">
          <CardContent className="p-4">
            <p className="text-muted-foreground text-sm mb-3">{restaurant.description}</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground">{restaurant.openingHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground">Min. {restaurant.minOrder.toLocaleString()} GNF</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher un plat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {menuCategories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category.id)}
              className="flex-shrink-0"
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const quantity = getItemQuantity(item.id);
            return (
              <Card key={item.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex">
                    <div className="flex-1 p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-foreground flex items-center gap-2">
                            {item.name}
                            {item.popular && (
                              <Badge variant="secondary" className="text-xs">Populaire</Badge>
                            )}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <span className="font-bold text-primary">
                          {item.price.toLocaleString()} GNF
                        </span>
                        {quantity > 0 ? (
                          <div className="flex items-center gap-2">
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-8 w-8 bg-transparent"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="w-6 text-center font-semibold text-foreground">
                              {quantity}
                            </span>
                            <Button
                              size="icon"
                              className="h-8 w-8 bg-primary hover:bg-primary/90"
                              onClick={() => addToCart(item)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => addToCart(item)}
                            className="bg-primary hover:bg-primary/90"
                          >
                            <Plus className="w-4 h-4 mr-1" />
                            Ajouter
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Aucun plat trouve dans cette categorie.</p>
          </div>
        )}
      </div>

      {/* Cart Bar */}
      {cartItemsCount > 0 && (
        <Sheet>
          <SheetTrigger asChild>
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-card border-t border-border">
              <Button className="w-full bg-primary hover:bg-primary/90 h-14">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4" />
                    </div>
                    <span>{cartItemsCount} article{cartItemsCount > 1 ? "s" : ""}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{cartTotal.toLocaleString()} GNF</span>
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </Button>
            </div>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh]">
            <SheetHeader>
              <SheetTitle>Votre panier</SheetTitle>
            </SheetHeader>
            <div className="py-4 space-y-4 overflow-y-auto max-h-[50vh]">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.price.toLocaleString()} GNF x {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-8 w-8 bg-transparent"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-6 text-center font-semibold text-foreground">{item.quantity}</span>
                    <Button
                      size="icon"
                      className="h-8 w-8 bg-primary hover:bg-primary/90"
                      onClick={() => addToCart(menuItems.find((m) => m.id === item.id)!)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sous-total</span>
                <span className="text-foreground">{cartTotal.toLocaleString()} GNF</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Frais de livraison</span>
                <span className="text-foreground">{restaurant.deliveryFee.toLocaleString()} GNF</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span className="text-foreground">Total</span>
                <span className="text-primary">{(cartTotal + restaurant.deliveryFee).toLocaleString()} GNF</span>
              </div>
              <Button className="w-full h-12 bg-primary hover:bg-primary/90 mt-4">
                Passer la commande
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}
