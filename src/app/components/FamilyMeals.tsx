"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Bike, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function FamilyMeals() {
  // Jagged vertical torn border for desktop (left edge of yellow section)
  const verticalTornPath = "M40,0 L20,0 L25,30 L10,60 L22,90 L12,120 L27,150 L10,180 L23,210 L12,240 L26,270 L15,300 L20,330 L10,360 L25,385 L40,400 Z";
  
  // Jagged horizontal torn border for mobile (top edge of yellow section)
  const horizontalTornPath = "M0,20 L0,20 L1440,20 L1440,0 Q1420,5 1400,-2 T1360,6 T1320,-4 T1280,4 T1240,-1 T1200,8 T1160,-5 T1120,4 T1080,-2 T1040,6 T1000,-4 T960,5 T920,0 T880,7 T840,-6 T800,5 T760,-2 T720,6 T680,-5 T640,4 T600,0 T560,8 T520,-6 T480,5 T440,-2 T400,6 T360,-4 T320,5 T280,0 T240,8 T200,-5 T160,4 T120,-2 T80,6 T40,-4 T0,0 Z";

  return (
    <section id="deals" className="py-24 bg-[#070707] grain-bg relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card Wrapper */}
        <div className="rounded-3xl bg-[#111111] border border-white/5 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative">
          
          {/* Left Meal Details (Column 1-4) */}
          <div className="lg:col-span-4 p-8 sm:p-12 flex flex-col justify-center">
            <span className="text-[#FFC400] text-xs font-black tracking-widest uppercase mb-2 block font-sans">
              PERFECT FOR SHARING
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-bebas tracking-wide mb-8 leading-none select-none">
              FAMILY MEALS
            </h2>

            {/* Chicken Meal Details */}
            <div className="border-l-2 border-[#FFC400] pl-4 mb-6 py-1">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-lg font-bold font-oswald text-white tracking-wide">
                  CHICKEN MEAL
                </h3>
                <span className="text-lg font-black text-[#FFC400] font-sans">₹449</span>
              </div>
              <p className="text-[#F5F5F5]/60 text-xs sm:text-sm font-sans tracking-wide leading-relaxed">
                3 BURGERS + 2 FRIES + 3 COKES
              </p>
              <Link href="#contact" className="inline-flex items-center text-[#FFC400] hover:underline text-xs mt-2 font-bold tracking-wide">
                <span>ORDER MEAL</span>
                <ArrowUpRight size={12} className="ml-1" />
              </Link>
            </div>

            {/* Veg Meal Details */}
            <div className="border-l-2 border-[#F4511E] pl-4 py-1">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-lg font-bold font-oswald text-white tracking-wide">
                  VEG MEAL
                </h3>
                <span className="text-lg font-black text-[#FFC400] font-sans">₹379</span>
              </div>
              <p className="text-[#F5F5F5]/60 text-xs sm:text-sm font-sans tracking-wide leading-relaxed">
                3 BURGERS + 2 FRIES + 3 COKES
              </p>
              <Link href="#contact" className="inline-flex items-center text-[#FFC400] hover:underline text-xs mt-2 font-bold tracking-wide">
                <span>ORDER MEAL</span>
                <ArrowUpRight size={12} className="ml-1" />
              </Link>
            </div>
          </div>

          {/* Center Combo Image (Column 5-8) */}
          <div className="lg:col-span-4 relative min-h-[300px] lg:min-h-full flex items-center justify-center bg-[#0d0d0d] overflow-hidden">
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#111111] z-10 pointer-events-none" />
            <div className="absolute w-[200px] h-[200px] bg-[#FFC400]/10 rounded-full blur-3xl z-0 fire-glow-effect" />
            
            {/* Combo Image */}
            <div className="relative w-full h-full min-h-[250px] z-10 transition-transform duration-500 hover:scale-105">
              <Image
                src="/images/family_meal.jpg"
                alt="Bigg Burger Bite Family Meal combo"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
          </div>

          {/* Right Delivery Strip (Column 9-12) */}
          <div className="lg:col-span-4 bg-[#FFC400] text-[#070707] p-8 sm:p-12 flex flex-col justify-center relative z-20">
            
            {/* Desktop Vertical Torn Paper Border */}
            <div className="hidden lg:block absolute left-0 top-0 h-full w-[25px] overflow-hidden leading-[0] z-30 pointer-events-none transform -translate-x-[99%]">
              <svg
                viewBox="0 0 40 400"
                preserveAspectRatio="none"
                className="relative block w-[25px] h-full fill-[#FFC400]"
              >
                <path d={verticalTornPath} />
              </svg>
            </div>

            {/* Mobile Horizontal Torn Paper Border */}
            <div className="lg:hidden absolute top-[-1px] left-0 w-full overflow-hidden leading-[0] z-30 pointer-events-none">
              <svg
                viewBox="0 0 1440 25"
                preserveAspectRatio="none"
                className="relative block w-full h-[25px] fill-[#070707] transform rotate-180"
              >
                <path d={horizontalTornPath} />
              </svg>
            </div>

            {/* Delivery Info */}
            <div className="relative z-10 flex flex-col items-start">
              <div className="flex items-center space-x-3 mb-4">
                <Bike size={32} className="stroke-[#070707] stroke-[2.5]" />
                <h3 className="text-xl sm:text-2xl font-black font-bebas text-[#070707] tracking-wider select-none leading-none">
                  FAST & HOT DELIVERY
                </h3>
              </div>

              {/* Delivery Numbers */}
              <div className="flex flex-col space-y-2 mb-6">
                <Link
                  href="tel:7020174812"
                  className="flex items-center space-x-3 text-2xl sm:text-3xl font-black font-sans text-[#070707] hover:opacity-85 transition-opacity"
                >
                  <Phone size={22} className="fill-[#070707]" />
                  <span>7020174812</span>
                </Link>
                <Link
                  href="tel:7083132908"
                  className="flex items-center space-x-3 text-2xl sm:text-3xl font-black font-sans text-[#070707] hover:opacity-85 transition-opacity"
                >
                  <Phone size={22} className="fill-[#070707]" />
                  <span>7083132908</span>
                </Link>
              </div>

              {/* Order Now CTA */}
              <Link
                href="tel:7020174812"
                className="inline-flex items-center space-x-2 border-2 border-[#070707] hover:bg-[#070707] hover:text-[#FFC400] text-[#070707] px-6 py-3 rounded-full text-sm font-extrabold uppercase tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md font-sans"
              >
                <span>ORDER NOW</span>
                <span className="text-lg">⤾</span>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
