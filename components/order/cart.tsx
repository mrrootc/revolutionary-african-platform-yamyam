"use client"

import { useState } from "react"
import { ShoppingBag, ChevronUp, Minus, Plus, X, CreditCard, Smartphone, Banknote } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  options?: string[]
  image: string
}

const initialCart: CartItem[] = [
  {
    id: "1",
    name: "Riz Sauce Feuille",
    price: 25000,
    quantity: 2,
    options: ["Sans piment", "Viande supplementaire"],
    image: "🍛",
  },
  {
    id: "2",
    name: "Brochettes Poulet (4)",
    price: 20000,
    quantity: 1,
    options: ["Sauce piment"],
    image: "🍢",
  },
]

const paymentMethods = [
  { id: "orange", name: "Orange Money", icon: Smartphone, color: "bg-orange-500" },
  { id: "mtn", name: "MTN MoMo", icon: Smartphone, color: "bg-yellow-500" },
  { id: "card", name: "Carte bancaire", icon: CreditCard, color: "bg-blue-500" },
  { id: "cash", name: "Cash a la livraison", icon: Banknote, color: "bg-green-500" },
]

export function OrderCart() {
  const [cart, setCart] = useState<CartItem[]>(initialCart)
  const [isOpen, setIsOpen] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState("orange")

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = 8000
  const serviceFee = Math.round(subtotal * 0.02)
  const cashback = Math.round(subtotal * 0.05)
  const total = subtotal + deliveryFee + serviceFee

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta)
        return newQty === 0 ? null : { ...item, quantity: newQty }
      }
      return item
    }).filter(Boolean) as CartItem[])
  }

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  if (cart.length === 0) return null

  return (
    <>
      {/* Mobile Cart Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border lg:hidden z-40">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground gap-3 text-base">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                <span className="bg-primary-foreground/20 px-2 py-0.5 rounded-full text-sm">
                  {itemCount}
                </span>
              </div>
              <span className="flex-1">Voir le panier</span>
              <span className="font-bold">{total.toLocaleString()} GNF</span>
              <ChevronUp className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl">
            <CartContent 
              cart={cart}
              subtotal={subtotal}
              deliveryFee={deliveryFee}
              serviceFee={serviceFee}
              cashback={cashback}
              total={total}
              selectedPayment={selectedPayment}
              setSelectedPayment={setSelectedPayment}
              updateQuantity={updateQuantity}
              removeItem={removeItem}
            />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Cart Sidebar */}
      <div className="hidden lg:block fixed right-0 top-16 bottom-0 w-96 bg-card border-l border-border overflow-y-auto">
        <CartContent 
          cart={cart}
          subtotal={subtotal}
          deliveryFee={deliveryFee}
          serviceFee={serviceFee}
          cashback={cashback}
          total={total}
          selectedPayment={selectedPayment}
          setSelectedPayment={setSelectedPayment}
          updateQuantity={updateQuantity}
          removeItem={removeItem}
          isDesktop
        />
      </div>
    </>
  )
}

function CartContent({
  cart,
  subtotal,
  deliveryFee,
  serviceFee,
  cashback,
  total,
  selectedPayment,
  setSelectedPayment,
  updateQuantity,
  removeItem,
  isDesktop = false,
}: {
  cart: CartItem[]
  subtotal: number
  deliveryFee: number
  serviceFee: number
  cashback: number
  total: number
  selectedPayment: string
  setSelectedPayment: (id: string) => void
  updateQuantity: (id: string, delta: number) => void
  removeItem: (id: string) => void
  isDesktop?: boolean
}) {
  return (
    <div className={`flex flex-col h-full ${isDesktop ? "p-6" : ""}`}>
      {!isDesktop && (
        <SheetHeader className="pb-4 border-b border-border">
          <SheetTitle className="text-foreground">Votre panier</SheetTitle>
        </SheetHeader>
      )}
      
      {isDesktop && (
        <h2 className="text-xl font-bold mb-4 text-foreground">Votre panier</h2>
      )}

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex gap-3 p-3 bg-muted rounded-xl">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-3xl flex-shrink-0">
              {item.image}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-semibold text-foreground truncate">{item.name}</h4>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {item.options && (
                <p className="text-xs text-muted-foreground truncate">
                  {item.options.join(", ")}
                </p>
              )}
              <div className="flex items-center justify-between mt-2">
                <span className="font-bold text-primary">
                  {(item.price * item.quantity).toLocaleString()} GNF
                </span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center hover:bg-muted"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium text-foreground">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Payment Method */}
      <div className="py-4 border-t border-border">
        <h3 className="font-semibold mb-3 text-foreground">Mode de paiement</h3>
        <div className="grid grid-cols-2 gap-2">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedPayment(method.id)}
              className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                selectedPayment === method.id
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className={`w-8 h-8 rounded-lg ${method.color} flex items-center justify-center`}>
                <method.icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium text-foreground">{method.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="py-4 border-t border-border space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Sous-total</span>
          <span className="text-foreground">{subtotal.toLocaleString()} GNF</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Frais de livraison</span>
          <span className="text-foreground">{deliveryFee.toLocaleString()} GNF</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Frais de service</span>
          <span className="text-foreground">{serviceFee.toLocaleString()} GNF</span>
        </div>
        <div className="flex justify-between text-sm text-secondary">
          <span>Cashback (5%)</span>
          <span>+{cashback.toLocaleString()} GNF</span>
        </div>
        <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
          <span className="text-foreground">Total</span>
          <span className="text-primary">{total.toLocaleString()} GNF</span>
        </div>
      </div>

      {/* Checkout Button */}
      <Button className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-semibold">
        Confirmer la commande
      </Button>
    </div>
  )
}
