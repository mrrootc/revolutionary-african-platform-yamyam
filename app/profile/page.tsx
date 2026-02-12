"use client"

import { useState } from "react"
import Link from "next/link"
import { BantabaLogo } from "@/components/bantaba-logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  User, Phone, Mail, MapPin, CreditCard, Bell, 
  Shield, LogOut, ChevronRight, Clock, Star, 
  Package, Heart, Settings, Languages, ArrowLeft
} from "lucide-react"

// Mock user data
const userData = {
  firstName: "Mamadou",
  lastName: "Diallo",
  phone: "+224 621 12 34 56",
  email: "mamadou.diallo@email.com",
  address: "Kaloum, Conakry",
  joinDate: "Janvier 2024",
  orders: 47,
  favorites: 12,
  points: 2350
}

const recentOrders = [
  { id: "CMD-2024-001", restaurant: "Chez Mama Fanta", total: 85000, status: "Livre", date: "15 Jan 2024" },
  { id: "CMD-2024-002", restaurant: "Le Grilleur", total: 45000, status: "Livre", date: "12 Jan 2024" },
  { id: "CMD-2024-003", restaurant: "Chez Fatoumata", total: 120000, status: "Livre", date: "10 Jan 2024" },
]

const favoriteRestaurants = [
  { id: 1, name: "Chez Mama Fanta", cuisine: "Cuisine Guineenne", rating: 4.9 },
  { id: 2, name: "Le Grilleur", cuisine: "Grillades", rating: 4.7 },
  { id: 3, name: "Chez Fatoumata", cuisine: "Cuisine Africaine", rating: 4.8 },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [isEditing, setIsEditing] = useState(false)
  const [language, setLanguage] = useState("fr")
  const [notifications, setNotifications] = useState({
    orders: true,
    promotions: true,
    updates: false
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/order">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <BantabaLogo size="sm" />
          </div>
          <Button variant="ghost" className="text-destructive">
            <LogOut className="w-4 h-4 mr-2" />
            Deconnexion
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Profile Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                    {userData.firstName[0]}{userData.lastName[0]}
                  </div>
                  <h2 className="text-xl font-bold text-foreground">
                    {userData.firstName} {userData.lastName}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Membre depuis {userData.joinDate}
                  </p>
                  
                  <div className="flex justify-center gap-2 mt-3">
                    <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                      {userData.points} points
                    </Badge>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-primary" />
                      <span className="text-sm text-foreground">Commandes</span>
                    </div>
                    <span className="font-bold text-foreground">{userData.orders}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-destructive" />
                      <span className="text-sm text-foreground">Favoris</span>
                    </div>
                    <span className="font-bold text-foreground">{userData.favorites}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-4 mb-6">
                <TabsTrigger value="profile" className="gap-2">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Profil</span>
                </TabsTrigger>
                <TabsTrigger value="orders" className="gap-2">
                  <Package className="w-4 h-4" />
                  <span className="hidden sm:inline">Commandes</span>
                </TabsTrigger>
                <TabsTrigger value="favorites" className="gap-2">
                  <Heart className="w-4 h-4" />
                  <span className="hidden sm:inline">Favoris</span>
                </TabsTrigger>
                <TabsTrigger value="settings" className="gap-2">
                  <Settings className="w-4 h-4" />
                  <span className="hidden sm:inline">Parametres</span>
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Informations personnelles</CardTitle>
                      <CardDescription>Gerez vos informations de profil</CardDescription>
                    </div>
                    <Button 
                      variant={isEditing ? "default" : "outline"} 
                      onClick={() => setIsEditing(!isEditing)}
                      className={isEditing ? "" : "bg-transparent"}
                    >
                      {isEditing ? "Enregistrer" : "Modifier"}
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Prenom</Label>
                        <Input 
                          defaultValue={userData.firstName} 
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Nom</Label>
                        <Input 
                          defaultValue={userData.lastName} 
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Telephone</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          defaultValue={userData.phone} 
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          defaultValue={userData.email} 
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Adresse de livraison</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          defaultValue={userData.address} 
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Methods */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Moyens de paiement
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                          OM
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Orange Money</p>
                          <p className="text-sm text-muted-foreground">+224 621 ** ** 56</p>
                        </div>
                      </div>
                      <Badge>Principal</Badge>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      Ajouter un moyen de paiement
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders">
                <Card>
                  <CardHeader>
                    <CardTitle>Historique des commandes</CardTitle>
                    <CardDescription>Vos {userData.orders} dernieres commandes</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentOrders.map((order) => (
                        <div 
                          key={order.id}
                          className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Package className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{order.restaurant}</p>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="w-3 h-3" />
                                {order.date}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-foreground">{order.total.toLocaleString()} GNF</p>
                            <Badge variant="secondary" className="bg-secondary/20 text-secondary">
                              {order.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4 bg-transparent">
                      Voir tout l&apos;historique
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Favorites Tab */}
              <TabsContent value="favorites">
                <Card>
                  <CardHeader>
                    <CardTitle>Restaurants favoris</CardTitle>
                    <CardDescription>Vos restaurants preferes pour commander plus vite</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {favoriteRestaurants.map((restaurant) => (
                        <Link 
                          key={restaurant.id}
                          href={`/order/restaurant/${restaurant.id}`}
                          className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center text-2xl">
                              🍛
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{restaurant.name}</p>
                              <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 bg-accent/20 px-2 py-1 rounded-lg">
                              <Star className="w-3 h-3 fill-accent text-accent" />
                              <span className="text-sm font-medium text-foreground">{restaurant.rating}</span>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings">
                <div className="space-y-6">
                  {/* Language */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Languages className="w-5 h-5" />
                        Langue
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {[
                          { code: "fr", name: "Francais" },
                          { code: "en", name: "English" },
                          { code: "sus", name: "Soussou" },
                          { code: "ff", name: "Pular" },
                          { code: "man", name: "Malinke" }
                        ].map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => setLanguage(lang.code)}
                            className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                              language === lang.code
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            {lang.name}
                          </button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Notifications */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Bell className="w-5 h-5" />
                        Notifications
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { key: "orders", label: "Mises a jour des commandes" },
                        { key: "promotions", label: "Promotions et offres" },
                        { key: "updates", label: "Nouveautes BANTABA" }
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between">
                          <span className="text-foreground">{item.label}</span>
                          <button
                            onClick={() => setNotifications(prev => ({
                              ...prev,
                              [item.key]: !prev[item.key as keyof typeof prev]
                            }))}
                            className={`w-12 h-6 rounded-full transition-colors ${
                              notifications[item.key as keyof typeof notifications]
                                ? "bg-primary"
                                : "bg-muted"
                            }`}
                          >
                            <div 
                              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                                notifications[item.key as keyof typeof notifications]
                                  ? "translate-x-6"
                                  : "translate-x-0.5"
                              }`}
                            />
                          </button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Security */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="w-5 h-5" />
                        Securite
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full justify-between bg-transparent">
                        Changer le mot de passe
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" className="w-full justify-between bg-transparent">
                        Changer le code PIN
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" className="w-full justify-between text-destructive hover:text-destructive bg-transparent">
                        Supprimer mon compte
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}
