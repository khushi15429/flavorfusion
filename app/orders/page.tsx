"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Package, Clock, CheckCircle, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

interface OrderItem {
  id: string
  name: string
  price: number
  image: string
  quantity: number
}

interface Order {
  id: string
  items: OrderItem[]
  total: number
  status: "pending" | "preparing" | "delivered"
  date: string
}

// Demo orders for display
const demoOrders: Order[] = [
  {
    id: "ORD-001",
    items: [
      {
        id: "pizza-1",
        name: "Margherita Pizza",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=100&h=100&fit=crop",
        quantity: 2,
      },
      {
        id: "drink-1",
        name: "Fresh Lemonade",
        price: 4.99,
        image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=100&h=100&fit=crop",
        quantity: 2,
      },
    ],
    total: 39.96,
    status: "delivered",
    date: "2024-01-15",
  },
  {
    id: "ORD-002",
    items: [
      {
        id: "burger-1",
        name: "Classic Cheeseburger",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop",
        quantity: 1,
      },
      {
        id: "dessert-1",
        name: "Chocolate Lava Cake",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=100&h=100&fit=crop",
        quantity: 1,
      },
    ],
    total: 21.98,
    status: "preparing",
    date: "2024-01-20",
  },
  {
    id: "ORD-003",
    items: [
      {
        id: "sushi-1",
        name: "California Roll",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=100&h=100&fit=crop",
        quantity: 3,
      },
    ],
    total: 38.97,
    status: "pending",
    date: "2024-01-22",
  },
]

const statusConfig = {
  pending: {
    label: "Pending",
    icon: Clock,
    className: "bg-accent/30 text-accent",
  },
  preparing: {
    label: "Preparing",
    icon: Package,
    className: "bg-primary/30 text-primary",
  },
  delivered: {
    label: "Delivered",
    icon: CheckCircle,
    className: "bg-green-500/30 text-green-400",
  },
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    // Load orders from localStorage or use demo orders
    const savedOrders = localStorage.getItem("orders")
    if (savedOrders) {
      try {
        const parsed = JSON.parse(savedOrders)
        setOrders([...parsed, ...demoOrders])
      } catch {
        setOrders(demoOrders)
      }
    } else {
      setOrders(demoOrders)
    }
  }, [])

  return (
    <div className="min-h-screen gradient-hero py-8 lg:py-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl font-bold gradient-text md:text-4xl">Your Orders</h1>
          <p className="mt-2 text-muted-foreground">
            Track and view your past orders
          </p>
        </div>

        {/* Orders List */}
        {orders.length > 0 ? (
          <div className="space-y-6 stagger-children">
            {orders.map((order) => {
              const StatusIcon = statusConfig[order.status].icon
              return (
                <article
                  key={order.id}
                  className="overflow-hidden rounded-2xl glass-card transition-all hover:shadow-2xl hover:shadow-primary/10"
                >
                  {/* Order Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/50 bg-muted/20 px-6 py-4">
                    <div>
                      <p className="font-semibold text-foreground">
                        Order #{order.id}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Placed on {new Date(order.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div
                      className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${statusConfig[order.status].className}`}
                    >
                      <StatusIcon className="h-4 w-4" />
                      {statusConfig[order.status].label}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="divide-y divide-border/30 px-6">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 py-4">
                        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Qty: {item.quantity} x ${item.price.toFixed(2)}
                          </p>
                        </div>
                        <p className="font-semibold gradient-text">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer */}
                  <div className="flex items-center justify-between border-t border-border/50 bg-muted/20 px-6 py-4">
                    <p className="text-muted-foreground">
                      {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                    </p>
                    <p className="text-lg font-bold gradient-text">
                      Total: ${order.total.toFixed(2)}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="py-16 text-center glass-card rounded-2xl animate-fade-in-up">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl glass">
              <ShoppingBag className="h-10 w-10 text-muted-foreground/50" />
            </div>
            <p className="text-lg font-medium text-foreground">No orders yet</p>
            <p className="mt-2 text-muted-foreground">
              Start ordering delicious food from our menu
            </p>
            <Button asChild className="mt-6 btn-glow bg-gradient-to-r from-primary to-accent">
              <Link href="/menu">Browse Menu</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
