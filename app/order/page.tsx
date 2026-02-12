import { OrderHeader } from "@/components/order/header"
import { OrderSearch } from "@/components/order/search"
import { OrderCategories } from "@/components/order/categories"
import { OrderRestaurants } from "@/components/order/restaurants"
import { OrderCart } from "@/components/order/cart"

export const metadata = {
  title: "Commander | BANTABA - Food Delivery Guinea",
  description: "Commandez vos plats preferes a Conakry. Livraison rapide, paiement Orange Money, MTN MoMo ou cash.",
}

export default function OrderPage() {
  return (
    <div className="min-h-screen bg-background">
      <OrderHeader />
      <main className="container mx-auto px-4 pb-32 lg:pb-8">
        <OrderSearch />
        <OrderCategories />
        <OrderRestaurants />
      </main>
      <OrderCart />
    </div>
  )
}
