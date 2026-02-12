"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Plus,
  Edit,
  Trash2,
  MoreVertical,
  Eye,
  EyeOff,
  Sparkles,
  GripVertical,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

const categories = [
  { id: "plats", name: "Plats principaux", count: 12 },
  { id: "grillades", name: "Grillades", count: 8 },
  { id: "accompagnements", name: "Accompagnements", count: 6 },
  { id: "boissons", name: "Boissons", count: 10 },
  { id: "desserts", name: "Desserts", count: 4 },
]

const menuItems = [
  {
    id: "1",
    name: "Riz Sauce Feuille",
    description: "Riz blanc accompagne de notre delicieuse sauce feuille traditionnelle avec viande",
    price: 25000,
    category: "plats",
    image: "🍛",
    available: true,
    popular: true,
    options: ["Sans piment", "Piment moyen", "Piment fort", "Viande supplementaire"],
  },
  {
    id: "2",
    name: "Mafe Poulet",
    description: "Poulet mijote dans une sauce arachide onctueuse, servi avec riz",
    price: 30000,
    category: "plats",
    image: "🍲",
    available: true,
    popular: true,
    options: ["Sans piment", "Piment moyen"],
  },
  {
    id: "3",
    name: "Brochettes Mix (6 pieces)",
    description: "Assortiment de brochettes boeuf, poulet et agneau grillees",
    price: 45000,
    category: "grillades",
    image: "🍢",
    available: true,
    popular: false,
    options: ["Sauce piment", "Sauce moutarde", "Nature"],
  },
  {
    id: "4",
    name: "Attieke Poisson",
    description: "Semoule de manioc ivoirienne accompagnee de poisson braise",
    price: 35000,
    category: "plats",
    image: "🐟",
    available: false,
    popular: false,
    options: ["Poisson entier", "Filets"],
  },
  {
    id: "5",
    name: "Fanta Orange",
    description: "Boisson gazeuse 33cl",
    price: 8000,
    category: "boissons",
    image: "🥤",
    available: true,
    popular: false,
    options: [],
  },
  {
    id: "6",
    name: "Jus Bissap",
    description: "Jus d'hibiscus frais fait maison",
    price: 6000,
    category: "boissons",
    image: "🧃",
    available: true,
    popular: true,
    options: ["Sucre normal", "Peu sucre"],
  },
]

export default function RestaurantMenu() {
  const [items, setItems] = useState(menuItems)
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredItems = items.filter(item => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const toggleAvailability = (itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, available: !item.available } : item
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Menu</h1>
          <p className="text-muted-foreground">{items.length} articles</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Plus className="w-4 h-4" />
              Ajouter un plat
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-foreground">Ajouter un nouveau plat</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom du plat</Label>
                <Input id="name" placeholder="Ex: Riz sauce arachide" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <div className="relative">
                  <Textarea id="description" placeholder="Decrivez votre plat..." rows={3} />
                  <Button 
                    type="button"
                    size="sm" 
                    variant="ghost" 
                    className="absolute bottom-2 right-2 gap-1 text-primary"
                  >
                    <Sparkles className="w-4 h-4" />
                    Generer avec IA
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Prix (GNF)</Label>
                  <Input id="price" type="number" placeholder="25000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Categorie</Label>
                  <select id="category" className="w-full h-10 rounded-md border border-input bg-background px-3 text-foreground">
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Options personnalisables</Label>
                <Input placeholder="Ex: Sans piment, Piment fort (separez par des virgules)" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="available">Disponible immediatement</Label>
                <Switch id="available" defaultChecked />
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Annuler</Button>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => setIsAddDialogOpen(false)}>
                Ajouter
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search & Categories */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="Rechercher un plat..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("all")}
            className={selectedCategory === "all" ? "bg-primary text-primary-foreground" : ""}
          >
            Tout ({items.length})
          </Button>
          {categories.map(cat => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat.id)}
              className={selectedCategory === cat.id ? "bg-primary text-primary-foreground" : ""}
            >
              {cat.name} ({items.filter(i => i.category === cat.id).length})
            </Button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-4">
        {filteredItems.map((item) => (
          <Card key={item.id} className={!item.available ? "opacity-60" : ""}>
            <CardContent className="p-4">
              <div className="flex gap-4">
                {/* Drag Handle */}
                <div className="hidden lg:flex items-center">
                  <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
                </div>

                {/* Image */}
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-4xl flex-shrink-0">
                  {item.image}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-foreground">{item.name}</h3>
                        {item.popular && (
                          <span className="px-2 py-0.5 bg-accent/30 text-accent-foreground text-xs rounded-full">
                            Populaire
                          </span>
                        )}
                        {!item.available && (
                          <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded-full">
                            Indisponible
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {item.description}
                      </p>
                      {item.options.length > 0 && (
                        <p className="text-xs text-muted-foreground mt-2">
                          Options: {item.options.join(", ")}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-primary whitespace-nowrap">
                        {item.price.toLocaleString()} GNF
                      </span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <Edit className="w-4 h-4" />
                            Modifier
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="gap-2"
                            onClick={() => toggleAvailability(item.id)}
                          >
                            {item.available ? (
                              <>
                                <EyeOff className="w-4 h-4" />
                                Masquer
                              </>
                            ) : (
                              <>
                                <Eye className="w-4 h-4" />
                                Afficher
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-destructive">
                            <Trash2 className="w-4 h-4" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredItems.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            Aucun plat trouve
          </div>
        )}
      </div>

      {/* AI Suggestion Card */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground mb-1">Suggestions IA pour votre menu</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Basee sur les tendances locales, nous vous suggerons d&apos;ajouter des plats 
                de street food qui sont tres demandes dans votre quartier.
              </p>
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Voir les suggestions
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
