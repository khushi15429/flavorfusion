"use client"

import Image from "next/image"
import { Plus, Star } from "lucide-react"
import { useCart } from "./cart-provider"
import type { FoodItem } from "@/lib/food-data"

interface FoodCardProps {
  item: FoodItem
}

export function FoodCard({ item }: FoodCardProps) {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    })
  }

  return (
    <article className="group relative overflow-hidden rounded-3xl glass-card transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/15">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        {item.popular && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground shadow-md">
            <Star className="h-3 w-3 fill-current" />
            Popular
          </span>
        )}

        {/* Quick add button on hover */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 opacity-0 transition-all duration-300 hover:scale-110 group-hover:opacity-100"
          aria-label={`Add ${item.name} to cart`}
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary">{item.name}</h3>
          <span className="whitespace-nowrap text-lg font-bold gradient-text">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
          {item.description}
        </p>
        <button
          onClick={handleAddToCart}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-2.5 font-medium text-primary-foreground shadow-md shadow-primary/20 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </article>
  )
}
