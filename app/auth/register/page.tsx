"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Phone, Mail, Lock, User, ArrowRight, Eye, EyeOff, Smartphone, MapPin, CheckCircle2 } from "lucide-react"

export default function ClientRegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  
  // Step 1: Phone verification
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  
  // Step 2: Personal info
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  
  // Step 3: Address
  const [address, setAddress] = useState("")
  const [neighborhood, setNeighborhood] = useState("")
  const [landmark, setLandmark] = useState("")
  
  const [acceptTerms, setAcceptTerms] = useState(false)

  const handleSendOtp = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setOtpSent(true)
    setIsLoading(false)
  }

  const handleVerifyOtp = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setStep(2)
    setIsLoading(false)
  }

  const handleSubmitPersonalInfo = async (e: React.FormEvent) => {
    e.preventDefault()
    setStep(3)
  }

  const handleCompleteRegistration = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    router.push("/order")
  }

  const neighborhoods = [
    "Kaloum", "Dixinn", "Matam", "Ratoma", "Matoto",
    "Cosa", "Gbessia", "Hamdallaye", "Lambanyi", "Sonfonia"
  ]

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map((s, index) => (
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
            {index < 2 && (
              <div 
                className={`w-16 h-1 mx-2 rounded ${
                  step > s ? "bg-secondary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <Card className="shadow-xl border-border/50">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl">
            {step === 1 && "Verification du telephone"}
            {step === 2 && "Informations personnelles"}
            {step === 3 && "Adresse de livraison"}
          </CardTitle>
          <CardDescription>
            {step === 1 && "Entrez votre numero pour recevoir un code de verification"}
            {step === 2 && "Completez votre profil"}
            {step === 3 && "Ou souhaitez-vous etre livre ?"}
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          {/* Step 1: Phone Verification */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Numero de telephone</Label>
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
                    disabled={otpSent}
                  />
                </div>
              </div>

              {!otpSent ? (
                <Button 
                  onClick={handleSendOtp}
                  className="w-full"
                  disabled={isLoading || phone.length < 9}
                >
                  {isLoading ? "Envoi en cours..." : "Recevoir le code OTP"}
                </Button>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="otp">Code de verification</Label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="otp"
                        type="text"
                        placeholder="XXXXXX"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="pl-10 text-center tracking-widest"
                        maxLength={6}
                        required
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Code envoye au +224 {phone}
                    </p>
                  </div>
                  <Button 
                    onClick={handleVerifyOtp}
                    className="w-full"
                    disabled={isLoading || otp.length < 6}
                  >
                    {isLoading ? "Verification..." : "Verifier et continuer"}
                  </Button>
                </>
              )}
            </div>
          )}

          {/* Step 2: Personal Information */}
          {step === 2 && (
            <form onSubmit={handleSubmitPersonalInfo} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prenom</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="Mamadou"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom</Label>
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
                <Label htmlFor="email">Adresse email (optionnel)</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="vous@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Repetez le mot de passe"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-xs text-destructive">Les mots de passe ne correspondent pas</p>
                )}
              </div>

              <Button 
                type="submit"
                className="w-full"
                disabled={!firstName || !lastName || !password || password !== confirmPassword}
              >
                Continuer
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          )}

          {/* Step 3: Address */}
          {step === 3 && (
            <form onSubmit={handleCompleteRegistration} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="neighborhood">Quartier</Label>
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
                <Label htmlFor="address">Adresse complete</Label>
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
                <Label htmlFor="landmark">Point de repere (optionnel)</Label>
                <Input
                  id="landmark"
                  type="text"
                  placeholder="Ex: A cote de la mosquee, face au marche..."
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                />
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
                    conditions d&apos;utilisation
                  </Link>{" "}
                  et la{" "}
                  <Link href="/privacy" className="text-primary hover:underline">
                    politique de confidentialite
                  </Link>
                </label>
              </div>

              <Button 
                type="submit"
                className="w-full"
                disabled={isLoading || !neighborhood || !address || !acceptTerms}
              >
                {isLoading ? "Creation du compte..." : (
                  <>
                    Creer mon compte
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          )}
        </CardContent>
        
        <CardFooter className="flex flex-col gap-4 pt-6 border-t border-border">
          {step > 1 && (
            <Button 
              variant="ghost" 
              onClick={() => setStep(step - 1)}
              className="w-full"
            >
              Retour
            </Button>
          )}
          <p className="text-sm text-muted-foreground text-center">
            Deja un compte ?{" "}
            <Link href="/auth/login" className="text-primary font-medium hover:underline">
              Se connecter
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
