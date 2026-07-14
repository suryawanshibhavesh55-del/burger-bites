"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "HOME", href: "#home" },
    { label: "MENU", href: "#menu" },
    { label: "SPECIALS", href: "#specials" },
    { label: "DEALS", href: "#deals" },
    { label: "GALLERY", href: "#gallery" },
    { label: "ABOUT US", href: "#about-us" },
    { label: "CONTACT", href: "#contact" }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070707]/95 backdrop-blur-md border-b border-white/5 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <Link href="#home" className="flex items-center space-x-2 group">
            <div className="flex flex-col items-center">
              {/* Premium SVG Burger Logo */}
              <svg
                width="56"
                height="44"
                viewBox="0 0 100 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transform group-hover:scale-110 transition-transform duration-300"
              >
                {/* Top Bun */}
                <path
                  d="M10,40 C10,15 90,15 90,40 Z"
                  fill="#F4511E"
                  stroke="#070707"
                  strokeWidth="2"
                />
                {/* Sesame Seeds */}
                <circle cx="30" cy="24" r="2" fill="#F5F5F5" />
                <circle cx="50" cy="20" r="2" fill="#F5F5F5" />
                <circle cx="70" cy="25" r="2" fill="#F5F5F5" />
                <circle cx="40" cy="30" r="2" fill="#F5F5F5" />
                <circle cx="60" cy="28" r="2" fill="#F5F5F5" />
                
                {/* Lettuce */}
                <path
                  d="M5,42 Q15,35 25,43 T45,39 T65,44 T85,38 T95,43"
                  stroke="#4CAF50"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
                
                {/* Melted Cheese */}
                <path
                  d="M8,46 L92,46 L85,55 L75,48 L65,57 L45,46 L35,58 L25,48 L15,54 Z"
                  fill="#FFC400"
                />
                
                {/* Meat Patty */}
                <rect
                  x="8"
                  y="53"
                  width="84"
                  height="12"
                  rx="6"
                  fill="#5D4037"
                  stroke="#3E2723"
                  strokeWidth="1"
                />
                
                {/* Bottom Bun */}
                <path
                  d="M12,68 C12,78 88,78 88,68 Z"
                  fill="#F4511E"
                  stroke="#070707"
                  strokeWidth="2"
                />
              </svg>
              
              {/* Brand Text Stacking */}
              <div className="flex flex-col items-center -mt-0.5">
                <span className="text-[18px] sm:text-[20px] font-black tracking-tighter text-[#F5F5F5] font-bebas leading-[1.0] -mb-[2px]">
                  BIGG
                </span>
                <span className="text-[14px] sm:text-[15px] font-black tracking-tight text-[#F5F5F5] font-bebas leading-[1.0] -mb-[2px]">
                  BURGER BITE
                </span>
                <div className="bg-[#FFC400] text-[#070707] font-bold text-[8px] px-1.5 py-0.5 rounded-[2px] font-bebas tracking-widest mt-1 leading-[1.0]">
                  -UNUSUAL-
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[#F5F5F5]/80 hover:text-[#FFC400] text-[13px] font-medium tracking-wider transition-colors duration-200 relative group font-sans"
              >
                {item.label}
                <span className="absolute bottom-[-6px] left-0 w-0 h-[2px] bg-[#FFC400] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="#contact"
              className="inline-flex items-center space-x-2 border border-[#FFC400] text-[#FFC400] hover:bg-[#FFC400] hover:text-[#070707] px-5 py-2 rounded-full text-[13px] font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,196,0,0.3)] font-sans"
            >
              <span>ORDER NOW</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#F5F5F5] hover:text-[#FFC400] focus:outline-none p-1"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden fixed top-[72px] right-0 w-full h-[calc(100vh-72px)] bg-[#070707] border-l border-white/5 shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="px-6 py-8 flex flex-col space-y-6 h-full grain-bg">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-[#F5F5F5] hover:text-[#FFC400] text-[18px] font-bold tracking-wider font-oswald border-b border-white/5 pb-2 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 flex flex-col space-y-4">
            <Link
              href="tel:7020174812"
              className="flex items-center justify-center space-x-2 bg-[#FFC400] text-[#070707] font-bold py-3 rounded-md uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              <span>CALL TO ORDER</span>
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center space-x-2 border border-white/20 text-[#F5F5F5] font-bold py-3 rounded-md uppercase tracking-wider hover:bg-white/5 transition-colors"
            >
              <span>ORDER ONLINE</span>
            </Link>
          </div>
          <div className="mt-auto pb-8 text-center text-white/40 text-xs">
            <p>BIGG BURGER BITE — SIZE • PRICE • TASTE</p>
            <p className="mt-1">Fast delivery within Pune</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
