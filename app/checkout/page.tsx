"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCart } from "@/components/cart-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  ArrowLeft, 
  CreditCard, 
  Wallet, 
  Banknote, 
  MapPin, 
  CheckCircle2,
  ShoppingBag
} from "lucide-react"

type PaymentMethod = "card" | "wallet" | "cash"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, totalPrice, clearCart } = useCart()
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    notes: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setOrderPlaced(true)
    clearCart()
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center px-4">
        <div className="glass-card rounded-3xl p-8 md:p-12 text-center max-w-md w-full animate-fade-in-up">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/25">
            <CheckCircle2 className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-4">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your order. Your delicious food is being prepared and will be delivered soon.
          </p>
          <div className="flex flex-col gap-3">
            <Link href="/orders">
              <Button className="w-full bg-primary shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/25">
                Track Order
              </Button>
            </Link>
            <Link href="/menu">
              <Button variant="outline" className="w-full border-primary/20 hover:bg-primary/5">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center px-4">
        <div className="glass-card rounded-3xl p-8 md:p-12 text-center max-w-md w-full animate-fade-in-up">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl glass">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">
            Add some delicious items to your cart before checking out.
          </p>
          <Link href="/menu">
            <Button className="bg-primary shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/25">
              Browse Menu
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen gradient-hero py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Back button */}
        <Link 
          href="/menu" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-8 animate-fade-in-up">Checkout</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left - Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <section className="glass-card rounded-2xl p-6 animate-fade-in-up">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary shadow-md shadow-primary/20">
                  <MapPin className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Delivery Address</h2>
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Full Name
                  </label>
                  <Input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="glass border-border/50 focus:border-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Phone Number
                  </label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                    className="glass border-border/50 focus:border-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Street Address
                  </label>
                  <Input
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="123 Main Street, Apt 4"
                    className="glass border-border/50 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    City
                  </label>
                  <Input
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="New York"
                    className="glass border-border/50 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    ZIP Code
                  </label>
                  <Input
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    placeholder="10001"
                    className="glass border-border/50 focus:border-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Delivery Notes (Optional)
                  </label>
                  <Input
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Leave at door, ring doorbell..."
                    className="glass border-border/50 focus:border-primary"
                  />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="glass-card rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary shadow-md shadow-primary/20">
                  <CreditCard className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Payment Method</h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`flex flex-col items-center gap-3 rounded-2xl p-4 transition-all ${
                    paymentMethod === "card"
                      ? "bg-primary/10 border-2 border-primary shadow-md shadow-primary/10"
                      : "bg-secondary hover:bg-secondary/80"
                  }`}
                >
                  <CreditCard className={`h-8 w-8 ${paymentMethod === "card" ? "text-primary" : "text-muted-foreground"}`} />
                  <span className={`font-medium ${paymentMethod === "card" ? "text-foreground" : "text-muted-foreground"}`}>
                    Credit Card
                  </span>
                </button>

                <button
                  onClick={() => setPaymentMethod("wallet")}
                  className={`flex flex-col items-center gap-3 rounded-2xl p-4 transition-all ${
                    paymentMethod === "wallet"
                      ? "bg-primary/10 border-2 border-primary shadow-md shadow-primary/10"
                      : "bg-secondary hover:bg-secondary/80"
                  }`}
                >
                  <Wallet className={`h-8 w-8 ${paymentMethod === "wallet" ? "text-primary" : "text-muted-foreground"}`} />
                  <span className={`font-medium ${paymentMethod === "wallet" ? "text-foreground" : "text-muted-foreground"}`}>
                    Digital Wallet
                  </span>
                </button>

                <button
                  onClick={() => setPaymentMethod("cash")}
                  className={`flex flex-col items-center gap-3 rounded-2xl p-4 transition-all ${
                    paymentMethod === "cash"
                      ? "bg-primary/10 border-2 border-primary shadow-md shadow-primary/10"
                      : "bg-secondary hover:bg-secondary/80"
                  }`}
                >
                  <Banknote className={`h-8 w-8 ${paymentMethod === "cash" ? "text-primary" : "text-muted-foreground"}`} />
                  <span className={`font-medium ${paymentMethod === "cash" ? "text-foreground" : "text-muted-foreground"}`}>
                    Cash on Delivery
                  </span>
                </button>
              </div>

              {paymentMethod === "card" && (
                <div className="mt-6 grid gap-4 animate-fade-in-up">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Card Number
                    </label>
                    <Input
                      placeholder="1234 5678 9012 3456"
                      className="glass border-border/50 focus:border-primary"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Expiry Date
                      </label>
                      <Input
                        placeholder="MM/YY"
                        className="glass border-border/50 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        CVV
                      </label>
                      <Input
                        placeholder="123"
                        className="glass border-border/50 focus:border-primary"
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right - Order Summary */}
          <div className="lg:col-span-1">
            <section className="glass-card rounded-2xl p-6 sticky top-24 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-xl font-semibold text-foreground mb-6">Order Summary</h2>

              <div className="space-y-4 max-h-64 overflow-y-auto mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-foreground">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-border/50 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="text-primary">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-foreground">${(totalPrice * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-border/50 pt-3">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-2xl font-bold gradient-text">
                    ${(totalPrice * 1.08).toFixed(2)}
                  </span>
                </div>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={isProcessing || !formData.fullName || !formData.address}
                className="w-full mt-6 btn-glow bg-gradient-to-r from-primary to-accent text-primary-foreground disabled:opacity-50"
                size="lg"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Processing...
                  </span>
                ) : (
                  "Place Order"
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground mt-4">
                By placing your order, you agree to our Terms of Service and Privacy Policy.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
