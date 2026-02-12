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
  Bike, User, Phone, MapPin, CreditCard, 
  ArrowRight, ArrowLeft, CheckCircle2, Upload, FileText, Calendar
} from "lucide-react"

const vehicleTypes = [
  { id: "bike", name: "Velo", icon: "🚲" },
  { id: "moto", name: "Moto", icon: "🏍️" },
  { id: "car", name: "Voiture", icon: "🚗" }
]

const zones = [
  "Kaloum", "Dixinn", "Matam", "Ratoma", "Matoto",
  "Cosa", "Gbessia", "Hamdallaye", "Lambanyi", "Sonfonia"
]

export default function DeliveryRegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  
  // Step 1: Personal Info
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [birthDate, setBirthDate] = useState("")
  
  // Step 2: Vehicle & Zone
  const [vehicleType, setVehicleType] = useState("")
  const [selectedZones, setSelectedZones] = useState<string[]>([])
  
  // Step 3: Documents
  const [idNumber, setIdNumber] = useState("")
  const [hasLicense, setHasLicense] = useState(false)
  
  // Step 4: Payment
  const [paymentMethod, setPaymentMethod] = useState("")
  const [paymentNumber, setPaymentNumber] = useState("")
  const [acceptTerms, setAcceptTerms] = useState(false)

  const handleZoneToggle = (zone: string) => {
    setSelectedZones(prev => 
      prev.includes(zone) 
        ? prev.filter(z => z !== zone)
        : [...prev, zone]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    router.push("/delivery/dashboard")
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
        <Link href="/delivery">
          <Button variant="ghost">Deja livreur ? Se connecter</Button>
        </Link>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            <Bike className="w-4 h-4" />
            Devenir Livreur BANTABA
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Gagnez de l&apos;argent en livrant
          </h1>
          <p className="text-muted-foreground">
            Travaillez a votre rythme, retirez vos gains chaque jour
          </p>
        </div>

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
              {step === 1 && <User className="w-8 h-8 text-secondary" />}
              {step === 2 && <Bike className="w-8 h-8 text-secondary" />}
              {step === 3 && <FileText className="w-8 h-8 text-secondary" />}
              {step === 4 && <CreditCard className="w-8 h-8 text-secondary" />}
            </div>
            <CardTitle className="text-2xl">
              {step === 1 && "Informations personnelles"}
              {step === 2 && "Vehicule et zones"}
              {step === 3 && "Documents"}
              {step === 4 && "Mode de paiement"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Parlez-nous de vous"}
              {step === 2 && "Avec quoi et ou voulez-vous livrer ?"}
              {step === 3 && "Verifiez votre identite"}
              {step === 4 && "Comment recevoir vos gains ?"}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Prenom *</Label>
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="Mamadou"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nom *</Label>
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Diallo"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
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
                  <Label htmlFor="birthDate">Date de naissance *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="birthDate"
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Vous devez avoir au moins 18 ans</p>
                </div>

                <Button 
                  onClick={nextStep}
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  disabled={!firstName || !lastName || !phone || !birthDate}
                >
                  Continuer
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {/* Step 2: Vehicle & Zone */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Type de vehicule *</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {vehicleTypes.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setVehicleType(type.id)}
                        className={`p-4 rounded-xl border text-center transition-all ${
                          vehicleType === type.id
                            ? "border-secondary bg-secondary/10"
                            : "border-border hover:border-secondary/50"
                        }`}
                      >
                        <span className="text-3xl mb-2 block">{type.icon}</span>
                        <span className="text-sm font-medium text-foreground">{type.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Zones de livraison preferees * (selectionnez au moins une)</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {zones.map((zone) => (
                      <button
                        key={zone}
                        type="button"
                        onClick={() => handleZoneToggle(zone)}
                        className={`p-3 rounded-lg border text-sm font-medium transition-all text-left flex items-center gap-2 ${
                          selectedZones.includes(zone)
                            ? "border-secondary bg-secondary/10 text-secondary"
                            : "border-border hover:border-secondary/50"
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                        {zone}
                      </button>
                    ))}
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
                    disabled={!vehicleType || selectedZones.length === 0}
                  >
                    Continuer
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Documents */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="idNumber">Numero de CNI ou Passeport *</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="idNumber"
                      type="text"
                      placeholder="Numero de votre piece d'identite"
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Photo de la piece d&apos;identite *</Label>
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

                {vehicleType === "moto" && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox 
                        id="license" 
                        checked={hasLicense}
                        onCheckedChange={(checked) => setHasLicense(checked as boolean)}
                      />
                      <label htmlFor="license" className="text-sm text-foreground cursor-pointer">
                        J&apos;ai un permis de conduire valide pour moto
                      </label>
                    </div>
                    {hasLicense && (
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-secondary/50 transition-colors cursor-pointer mt-2">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Photo du permis de conduire
                        </p>
                      </div>
                    )}
                  </div>
                )}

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
                    disabled={!idNumber || (vehicleType === "moto" && !hasLicense)}
                  >
                    Continuer
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4: Payment */}
            {step === 4 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Mode de paiement prefere *</Label>
                  <div className="space-y-2">
                    {[
                      { id: "orange", name: "Orange Money", color: "bg-orange-500" },
                      { id: "mtn", name: "MTN MoMo", color: "bg-yellow-500" },
                      { id: "cash", name: "Especes (retrait au bureau)", color: "bg-green-500" }
                    ].map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full p-4 rounded-lg border text-left flex items-center gap-3 transition-all ${
                          paymentMethod === method.id
                            ? "border-secondary bg-secondary/10"
                            : "border-border hover:border-secondary/50"
                        }`}
                      >
                        <div className={`w-10 h-10 ${method.color} rounded-lg`} />
                        <span className="font-medium text-foreground">{method.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {paymentMethod && paymentMethod !== "cash" && (
                  <div className="space-y-2">
                    <Label htmlFor="paymentNumber">Numero {paymentMethod === "orange" ? "Orange Money" : "MTN MoMo"} *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="paymentNumber"
                        type="tel"
                        placeholder="6XX XX XX XX"
                        value={paymentNumber}
                        onChange={(e) => setPaymentNumber(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2">
                  <Checkbox 
                    id="terms" 
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground leading-tight cursor-pointer">
                    J&apos;accepte les{" "}
                    <Link href="/terms" className="text-primary hover:underline">
                      conditions d&apos;utilisation
                    </Link>{" "}
                    et le{" "}
                    <Link href="/driver-agreement" className="text-primary hover:underline">
                      contrat livreur
                    </Link>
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
                    disabled={isLoading || !paymentMethod || !acceptTerms || (paymentMethod !== "cash" && !paymentNumber)}
                  >
                    {isLoading ? "Inscription en cours..." : (
                      <>
                        Devenir livreur
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
          
          <CardFooter className="pt-6 border-t border-border">
            <div className="w-full space-y-2">
              <p className="text-xs text-muted-foreground text-center">
                Votre candidature sera examinee sous 24-48h. 
                Vous recevrez un SMS de confirmation.
              </p>
              <div className="flex justify-center gap-4 text-xs text-muted-foreground">
                <span>Questions ? +224 628 00 00 00</span>
              </div>
            </div>
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}
