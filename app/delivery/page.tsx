"use client";

import React from "react"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BantabaLogo } from "@/components/bantaba-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bike, Phone, Lock, ArrowRight, MapPin, Clock, Wallet } from "lucide-react";

export default function DeliveryLoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    await new Promise((resolve) => setTimeout(resolve, 1000));
    router.push("/delivery/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/10 via-background to-primary/5">
      {/* Header */}
      <header className="p-4">
        <BantabaLogo size="md" />
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left - Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium">
                <Bike className="w-4 h-4" />
                Espace Livreur
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground text-balance">
                Devenez livreur{" "}
                <span className="text-primary">BANTABA</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Rejoignez notre equipe de livreurs et gagnez de l&apos;argent a votre rythme. 
                Livraisons flexibles, paiements rapides.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-card p-4 rounded-xl border border-border">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Horaires Flexibles</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Travaillez quand vous voulez
                </p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border">
                <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center mb-3">
                  <Wallet className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-semibold text-foreground">Paiement Rapide</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Retirez vos gains chaque jour
                </p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border">
                <div className="w-10 h-10 bg-accent/30 rounded-lg flex items-center justify-center mb-3">
                  <MapPin className="w-5 h-5 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-foreground">Zone Locale</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Livrez dans votre quartier
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-2xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Livreurs actifs</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">15,000 GNF</div>
                <div className="text-sm text-muted-foreground">Gain moyen/livraison</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">30 min</div>
                <div className="text-sm text-muted-foreground">Temps moyen</div>
              </div>
            </div>
          </div>

          {/* Right - Login Form */}
          <div className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md shadow-xl border-border/50">
              <CardHeader className="text-center pb-2">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bike className="w-8 h-8 text-secondary" />
                </div>
                <CardTitle className="text-2xl">Connexion Livreur</CardTitle>
                <CardDescription>
                  Entrez vos informations pour acceder a votre espace
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Numero de telephone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="6XX XX XX XX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pin">Code PIN</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="pin"
                        type="password"
                        placeholder="****"
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        className="pl-10"
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      "Connexion..."
                    ) : (
                      <>
                        Se connecter
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t border-border text-center">
                  <p className="text-sm text-muted-foreground mb-3">
                    Pas encore livreur ?
                  </p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Devenir livreur BANTABA
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
