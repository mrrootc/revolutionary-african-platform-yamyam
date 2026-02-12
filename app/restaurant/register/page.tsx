"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BantabaLogo } from "@/components/bantaba-logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  Store, Mail, Lock, User, Phone, MapPin, FileText, Clock, 
  ArrowRight, ArrowLeft, CheckCircle2, Upload, Building
} from "lucide-react"

const cuisineTypes = [
  "Cuisine Guineenne",
  "Cuisine Africaine",
  "Fast Food",
  "Grillades",
  "Restaurant International",
  "Patisserie/Boulangerie",
  "Boissons/Jus",
  "Street Food"
]

const neighborhoods = [
  "Kaloum", "Dixinn", "Matam", "Ratoma", "Matoto",
  "Cosa", "Gbessia", "Hamdallaye", "Lambanyi", "Sonfonia"
]

export default function RestaurantRegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  
  // Step 1: Restaurant Info
  const [restaurantName, setRestaurantName] = useState("")
  const [cuisineType, setCuisineType] = useState<string[]>([])
  const [description, setDescription] = useState("")
  
  // Step 2: Contact Info
  const [ownerName, setOwnerName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  
  // Step 3: Location
  const [neighborhood, setNeighborhood] = useState("")
  const [address, setAddress] = useState("")
  const [landmark, setLandmark] = useState("")
  
  // Step 4: Documents & Schedule
  const [nif, setNif] = useState("")
  const [openTime, setOpenTime] = useState("08:00")
  const [closeTime, setCloseTime] = useState("22:00")
  const [acceptTerms, setAcceptTerms] = useState(false)

  const handleCuisineToggle = (type: string) => {
    setCuisineType(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    router.push("/restaurant/dashboard")
  }

  const nextStep = () => setStep(s => Math.min(s + 1, 4))
  const prevStep = () => setStep(s => Math.max(s - 1, 1))

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/10 via-background to-primary/5">
      {/* Header */}
      <header className="p-4 lg:p-6 flex items-center justify-between">
        <Link href="/">
          <BantabaLogo size="md" />
        </Link>
        <Link href="/restaurant/login">
          <Button variant="ghost">Deja partenaire ? Se connecter</Button>
        </Link>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3, 4].map((s, index) => (
            <div key={s} className="flex items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  step > s 
                    ? "bg-secondary text-secondary-foreground" 
                    : step === s 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
              </div>
              {index < 3 && (
                <div 
                  className={`w-12 h-1 mx-2 rounded ${
                    step > s ? "bg-secondary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <Card className="shadow-xl border-border/50">
          <CardHeader className="text-center pb-2">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              {step === 1 && <Store className="w-8 h-8 text-secondary" />}
              {step === 2 && <User className="w-8 h-8 text-secondary" />}
              {step === 3 && <MapPin className="w-8 h-8 text-secondary" />}
              {step === 4 && <FileText className="w-8 h-8 text-secondary" />}
            </div>
            <CardTitle className="text-2xl">
              {step === 1 && "Informations du restaurant"}
              {step === 2 && "Informations de contact"}
              {step === 3 && "Localisation"}
              {step === 4 && "Documents et horaires"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Decrivez votre etablissement"}
              {step === 2 && "Comment vous contacter"}
              {step === 3 && "Ou etes-vous situe ?"}
              {step === 4 && "Derniers details pour finaliser"}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            {/* Step 1: Restaurant Info */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="restaurantName">Nom du restaurant *</Label>
                  <div className="relative">
                    <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="restaurantName"
                      type="text"
                      placeholder="Ex: Chez Mama Fanta"
                      value={restaurantName}
                      onChange={(e) => setRestaurantName(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Type de cuisine * (selectionnez un ou plusieurs)</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {cuisineTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleCuisineToggle(type)}
                        className={`p-3 rounded-lg border text-sm font-medium transition-all text-left ${
                          cuisineType.includes(type)
                            ? "border-secondary bg-secondary/10 text-secondary"
                            : "border-border hover:border-secondary/50"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description (optionnel)</Label>
                  <textarea
                    id="description"
                    placeholder="Decrivez votre restaurant, vos specialites..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full min-h-[100px] px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground resize-none"
                  />
                </div>

                <Button 
                  onClick={nextStep}
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  disabled={!restaurantName || cuisineType.length === 0}
                >
                  Continuer
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {/* Step 2: Contact Info */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ownerName">Nom du responsable *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="ownerName"
                      type="text"
                      placeholder="Prenom et nom"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telephone *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <div className="absolute left-10 top-1/2 -translate-y-1/2 text-sm text-muted-foreground border-r border-border pr-2">
                      +224
                    </div>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="6XX XX XX XX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-20"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="contact@restaurant.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Mot de passe *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Minimum 8 caracteres"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                      required
                      minLength={8}
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    onClick={prevStep}
                    className="flex-1 bg-transparent"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Retour
                  </Button>
                  <Button 
                    onClick={nextStep}
                    className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    disabled={!ownerName || !phone || !email || !password}
                  >
                    Continuer
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Location */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="neighborhood">Quartier *</Label>
                  <select
                    id="neighborhood"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
                    required
                  >
                    <option value="">Selectionnez votre quartier</option>
                    {neighborhoods.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Adresse complete *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <textarea
                      id="address"
                      placeholder="Rue, numero, batiment..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full min-h-[80px] px-3 py-2 pl-10 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground resize-none"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="landmark">Point de repere</Label>
                  <Input
                    id="landmark"
                    type="text"
                    placeholder="Ex: A cote du marche, face a la mosquee..."
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                  />
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    onClick={prevStep}
                    className="flex-1 bg-transparent"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Retour
                  </Button>
                  <Button 
                    onClick={nextStep}
                    className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    disabled={!neighborhood || !address}
                  >
                    Continuer
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4: Documents & Schedule */}
            {step === 4 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nif">Numero NIF (optionnel)</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="nif"
                      type="text"
                      placeholder="Numero d'identification fiscale"
                      value={nif}
                      onChange={(e) => setNif(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Horaires d&apos;ouverture *</Label>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <Label htmlFor="openTime" className="text-xs text-muted-foreground">Ouverture</Label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="openTime"
                          type="time"
                          value={openTime}
                          onChange={(e) => setOpenTime(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <span className="mt-5 text-muted-foreground">a</span>
                    <div className="flex-1">
                      <Label htmlFor="closeTime" className="text-xs text-muted-foreground">Fermeture</Label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="closeTime"
                          type="time"
                          value={closeTime}
                          onChange={(e) => setCloseTime(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Photo du restaurant (optionnel)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-secondary/50 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Glissez une image ou cliquez pour telecharger
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      JPG, PNG max 5MB
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Checkbox 
                    id="terms" 
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground leading-tight cursor-pointer">
                    J&apos;accepte les{" "}
                    <Link href="/terms" className="text-primary hover:underline">
                      conditions generales
                    </Link>,{" "}
                    le{" "}
                    <Link href="/partner-agreement" className="text-primary hover:underline">
                      contrat partenaire
                    </Link>{" "}
                    et la commission de 10-12%
                  </label>
                </div>

                <div className="flex gap-3">
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    className="flex-1 bg-transparent"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Retour
                  </Button>
                  <Button 
                    type="submit"
                    className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    disabled={isLoading || !acceptTerms}
                  >
                    {isLoading ? "Creation en cours..." : (
                      <>
                        Creer mon compte
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
          
          <CardFooter className="pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground text-center w-full">
              En vous inscrivant, vous acceptez que BANTABA verifie vos informations. 
              Le processus prend generalement 24-48h.
            </p>
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}
