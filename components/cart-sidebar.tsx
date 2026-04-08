"use client"

import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react"
import { useCart } from "./cart-provider"
import { Button } from "./ui/button"
import Image from "next/image"
import Link from "next/link"

export function CartSidebar() {
  const { items, isOpen, setIsOpen, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart()

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-background/60 backdrop-blur-md transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col glass shadow-2xl transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/50 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary shadow-md shadow-primary/20">
              <ShoppingBag className="h-5 w-5 text-primary-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Your Cart</h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg transition-all hover:bg-muted/50 hover:scale-110"
            aria-label="Close cart"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl glass-card">
                <ShoppingBag className="h-10 w-10 text-muted-foreground/50" />
              </div>
              <p className="text-lg font-medium text-foreground">Your cart is empty</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Add some delicious items to get started!
              </p>
              <Button
                onClick={() => setIsOpen(false)}
                className="mt-6 bg-primary shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/25"
                variant="default"
              >
                Browse Menu
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item, index) => (
                <li
                  key={item.id}
                  className="glass-card flex gap-4 rounded-2xl p-3 transition-all hover:scale-[1.02] animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <h3 className="font-medium text-foreground">{item.name}</h3>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted-foreground transition-all hover:text-destructive hover:scale-110"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted/50 text-foreground transition-all hover:bg-primary hover:text-primary-foreground hover:scale-110"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-semibold text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted/50 text-foreground transition-all hover:bg-primary hover:text-primary-foreground hover:scale-110"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-bold gradient-text">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border/50 px-6 py-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span className="text-primary">Free</span>
            </div>
            <div className="mb-4 flex items-center justify-between border-t border-border/50 pt-2">
              <span className="font-medium text-foreground">Total</span>
              <span className="text-2xl font-bold gradient-text">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <Link href="/checkout" onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/25 transition-all" size="lg">
                Proceed to Checkout
              </Button>
            </Link>
            <button
              onClick={clearCart}
              className="mt-3 w-full text-center text-sm text-muted-foreground transition-colors hover:text-destructive"
            >
              Clear Cart
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
