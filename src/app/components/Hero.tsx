"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bike, Play } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden grain-bg"
    >
      {/* Background Cinematic Warm Fire Glow */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#070707]/60 to-[#070707] z-0 pointer-events-none" />
      
      <div className="absolute top-[25%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-[#F4511E]/15 to-[#FFC400]/5 blur-[120px] fire-glow-effect z-0 pointer-events-none" />
      
      {/* Drifting Smoke / Steam Particles */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <div className="smoke-particle smoke-1 w-64 h-64 top-1/2 left-[60%]" style={{ background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 70%)" }} />
        <div className="smoke-particle smoke-2 w-96 h-96 top-1/3 left-[70%]" style={{ background: "radial-gradient(circle, rgba(244,81,30,0.03) 0%, rgba(244,81,30,0) 70%)" }} />
        <div className="smoke-particle smoke-3 w-80 h-80 top-[60%] left-[80%]" style={{ background: "radial-gradient(circle, rgba(255,196,0,0.02) 0%, rgba(255,196,0,0) 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content (Column 1-7) */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Distressed Slanted Label */}
            <div className="mb-4">
              <span className="distressed-label-yellow text-sm sm:text-base px-3 py-1 font-bold">
                UNUSUAL
              </span>
            </div>

            {/* Massive Heading */}
            <h1 className="text-6xl sm:text-8xl xl:text-9xl font-black leading-[0.85] tracking-tighter select-none mb-6">
              <span className="block text-[#F5F5F5] distressed-heading">IN EVERY</span>
              <span className="block text-[#FFC400] distressed-heading">BITE!</span>
            </h1>

            {/* Sub-tagline */}
            <h2 className="text-xl sm:text-2xl font-bold tracking-wider text-[#F5F5F5] mb-4 font-sans uppercase">
              BIGGER THAN YOUR HUNGER
            </h2>

            {/* Descriptions */}
            <p className="text-[#F5F5F5]/70 max-w-lg text-sm sm:text-base leading-relaxed mb-8 font-sans font-light">
              BOLD FLAVORS. FRESH INGREDIENTS.
              <br />
              MADE JUST FOR YOU.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 items-center mb-10 w-full sm:w-auto">
              <Link
                href="#contact"
                className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-[#FFC400] text-[#070707] hover:bg-[#FFC400]/90 px-8 py-4 rounded-full font-extrabold uppercase tracking-wider text-[14px] transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(255,196,0,0.4)]"
              >
                <Bike size={18} className="fill-current" />
                <span>ORDER NOW</span>
              </Link>
              
              <Link
                href="#menu"
                className="w-full sm:w-auto flex items-center justify-center space-x-3 border border-white/30 text-[#F5F5F5] hover:bg-white hover:text-[#070707] px-8 py-4 rounded-full font-extrabold uppercase tracking-wider text-[14px] transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                <span>VIEW MENU</span>
                <Play size={14} className="fill-current" />
              </Link>
            </div>

            {/* Delivery Integrations */}
            <div className="flex items-center space-x-4 border-t border-white/10 pt-6 w-full lg:max-w-md">
              <span className="text-[#F5F5F5]/40 text-xs uppercase tracking-widest font-sans">
                Also Available On
              </span>
              <div className="flex items-center space-x-4">
                {/* Swiggy Indicator */}
                <div className="flex items-center space-x-1 select-none">
                  <svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.9 6.8c0-3.3-2.3-5.3-5.9-5.3C3.4 1.5 1.1 3.5 1.1 6.8c0 1.9 1 3.6 2.3 4.7l.8.6v4.6l1.3-.9c.5-.3 1.2-.5 1.8-.5.8 0 1.6.3 2.2.8l1.3.9V12c.7-.6 1.4-1.3 1.7-2.1.3-.9.4-2.1.4-3.1z" fill="#FC8019"/>
                  </svg>
                  <span className="text-[#FC8019] text-[13px] font-black tracking-tight font-sans">SWIGGY</span>
                </div>
                {/* Zomato Indicator */}
                <div className="flex items-center space-x-1 select-none">
                  <span className="text-[#CB202D] text-[13px] font-black italic tracking-tighter font-sans">zomato</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hero Right Content (Column 8-12) - The Giant Burger */}
          <motion.div
            className="lg:col-span-5 relative flex justify-center items-center w-full min-h-[400px] lg:min-h-[500px]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          >
            {/* Soft backdrop radial light under burger */}
            <div className="absolute w-[350px] h-[350px] bg-gradient-radial from-[#F4511E]/30 to-transparent blur-3xl pointer-events-none z-0" />
            
            {/* The Huge Burger Image Wrapper */}
            <div className="relative w-[320px] sm:w-[420px] lg:w-[480px] h-[320px] sm:h-[420px] lg:h-[480px] z-10 transition-transform duration-500 hover:rotate-1 hover:scale-105 cursor-pointer">
              <Image
                src="/images/hero_burger.jpg"
                alt="Bigg Burger Bite Specialty Gourmet Burger"
                fill
                priority
                className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] filter brightness-[1.05] contrast-[1.05]"
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 420px, 480px"
              />
              
              {/* Circular Rotating Stamp Overlay (Top Left of Burger) */}
              <div className="absolute top-0 left-0 sm:left-4 z-20 pointer-events-none transform -translate-x-[15%] -translate-y-[15%]">
                <div className="relative w-28 h-28 sm:w-36 sm:h-36">
                  {/* Outer circle layout */}
                  <svg
                    viewBox="0 0 100 100"
                    className="spin-slow-anim w-full h-full text-[#FFC400] drop-shadow-lg"
                  >
                    <path
                      id="stampCirclePath"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                      fill="none"
                    />
                    <text fontSize="7.5" fontFamily="var(--font-oswald)" fontWeight="900" fill="var(--color-brand-yellow)" letterSpacing="1">
                      <textPath href="#stampCirclePath" startOffset="0%">
                        • FRESH INGREDIENTS • BOLD FLAVORS • MADE FOR YOU 
                      </textPath>
                    </text>
                  </svg>
                  {/* Center Star */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[#FFC400] text-xl font-bold select-none">★</span>
                  </div>
                </div>
              </div>

              {/* Distressed Yellow BEST SELLER Sticker (Bottom Right of Burger) */}
              <div className="absolute bottom-6 right-0 sm:right-4 z-20 pointer-events-none transform translate-x-[10%] translate-y-[10%] rotate-[12deg] filter url(#distressed-filter)">
                <div className="bg-[#FFC400] text-[#070707] px-4 py-2 border-2 border-dashed border-[#070707] font-black text-xl sm:text-2xl font-bebas tracking-wider shadow-xl select-none">
                  BEST SELLER
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
