"use client"

import { useState, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { foodItems } from "@/lib/food-data"
import { FoodCard } from "./food-card"

export function PopularDishes() {
  const popularItems = foodItems.filter((item) => item.popular)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
      setTimeout(updateScrollButtons, 300)
    }
  }

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-10 flex items-end justify-between animate-fade-in-up">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider gradient-text">
              Favorites
            </span>
            <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">
              Popular Dishes
            </h2>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary text-foreground transition-all hover:bg-primary hover:text-primary-foreground hover:scale-105 hover:shadow-md hover:shadow-primary/20 disabled:opacity-50 disabled:hover:bg-secondary disabled:hover:scale-100"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary text-foreground transition-all hover:bg-primary hover:text-primary-foreground hover:scale-105 hover:shadow-md hover:shadow-primary/20 disabled:opacity-50 disabled:hover:bg-secondary disabled:hover:scale-100"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollButtons}
          className="no-scrollbar flex gap-6 overflow-x-auto pb-4"
        >
          {popularItems.map((item, index) => (
            <div 
              key={item.id} 
              className="w-[280px] flex-shrink-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <FoodCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
