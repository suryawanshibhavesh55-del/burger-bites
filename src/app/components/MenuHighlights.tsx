"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { menuItems, MenuItem } from "../data/menuData";

export default function MenuHighlights() {
  const categories = [
    { id: "non-veg-burger", label: "NON-VEG BURGER" },
    { id: "veg-burger", label: "VEG BURGER" },
    { id: "specials", label: "SPECIALS" },
    { id: "fries", label: "FRIES" },
    { id: "shakes-drinks", label: "SHAKES & DRINKS" }
  ] as const;

  type CategoryId = typeof categories[number]["id"];

  const [activeCategory, setActiveCategory] = useState<CategoryId>("non-veg-burger");
  const carouselRef = useRef<HTMLDivElement>(null);

  // Filter items based on active tab
  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const cardWidth = 320; // card width + gap
      const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="menu" className="py-24 bg-[#070707] grain-bg relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-brand-yellow sub-heading text-xs sm:text-sm font-bold tracking-widest block mb-2">
            EXPLORE OUR
          </span>
          <h2 className="text-4xl sm:text-6xl font-black text-[#F5F5F5] distressed-heading tracking-tight select-none">
            MENU HIGHLIGHTS
          </h2>
          <div className="w-24 h-1 bg-[#FFC400] mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-4 no-scrollbar">
          <div className="flex bg-[#111111] p-1.5 rounded-full border border-white/5 space-x-1 whitespace-nowrap">
            {categories.map(cat => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors duration-300 focus:outline-none ${
                    isActive ? "text-[#070707]" : "text-[#F5F5F5]/70 hover:text-[#FFC400]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabPill"
                      className="absolute inset-0 bg-[#FFC400] rounded-full z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative group/carousel px-4">
          
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-[-16px] sm:left-0 top-1/2 -translate-y-1/2 z-35 bg-[#111111]/90 hover:bg-[#FFC400] hover:text-[#070707] text-[#F5F5F5] p-3 rounded-full border border-white/5 shadow-2xl transition-all opacity-100 sm:opacity-0 sm:group-hover/carousel:opacity-100"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Carousel Slider */}
          <div
            ref={carouselRef}
            className="flex overflow-x-auto gap-6 pb-8 pt-4 scroll-smooth no-scrollbar snap-x snap-mandatory"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="flex-shrink-0 w-[290px] sm:w-[310px] bg-[#111111] rounded-3xl p-5 menu-card snap-start select-none relative"
                >
                  {/* Item Image */}
                  <div className="relative w-full h-[180px] rounded-2xl overflow-hidden bg-[#070707] mb-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="270px"
                    />
                    {/* Shadow gradient bleed */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                    
                    {/* Premium / Best Seller Overlay Badge */}
                    {item.isPremium && (
                      <div className="absolute top-3 left-3 bg-[#F4511E] text-white text-[9px] font-black tracking-widest px-2 py-0.5 rounded-md uppercase font-sans">
                        PREMIUM
                      </div>
                    )}
                  </div>

                  {/* Food Info Header */}
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold font-oswald text-[#F5F5F5] uppercase tracking-wide truncate max-w-[80%]">
                      {item.name}
                    </h3>
                    
                    {/* Veg/Non-Veg Indicator Dot */}
                    <div className="mt-1 flex-shrink-0">
                      <div
                        className={`w-3.5 h-3.5 border flex items-center justify-center p-[2px] ${
                          item.category === "veg-burger" ? "border-green-600" : "border-red-600"
                        }`}
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.category === "veg-burger" ? "bg-green-600" : "bg-red-600"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[#F5F5F5]/50 text-xs line-clamp-2 h-8 mb-4 font-sans leading-relaxed">
                    {item.description}
                  </p>

                  {/* Labels (BEST SELLER) & Price footer */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-3">
                    <div className="h-6">
                      {item.isBestSeller && (
                        <span className="bg-[#F4511E] text-[#F5F5F5] text-[9px] font-black tracking-wider px-2 py-0.5 rounded uppercase font-sans">
                          BEST SELLER
                        </span>
                      )}
                    </div>
                    <span className="text-xl font-black text-[#FFC400] font-sans">
                      ₹{item.price}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-[-16px] sm:right-0 top-1/2 -translate-y-1/2 z-35 bg-[#111111]/90 hover:bg-[#FFC400] hover:text-[#070707] text-[#F5F5F5] p-3 rounded-full border border-white/5 shadow-2xl transition-all opacity-100 sm:opacity-0 sm:group-hover/carousel:opacity-100"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>

        </div>
      </div>
    </section>
  );
}
