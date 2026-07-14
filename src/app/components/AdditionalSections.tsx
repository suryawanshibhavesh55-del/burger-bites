"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ThumbsUp, Sparkles, ShieldCheck, Clock, Star, MapPin, Mail, MessageSquare, Send } from "lucide-react";
import { menuItems, extrasData } from "../data/menuData";

export default function AdditionalSections() {
  const [activeMenuTab, setActiveMenuTab] = useState<"all" | "burgers" | "specials" | "fries" | "drinks" | "extras">("all");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const bestSellers = menuItems.filter(item => item.isBestSeller).slice(0, 4);
  const specials = menuItems.filter(item => item.category === "specials" || item.isPremium).slice(0, 4);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setContactForm({ name: "", email: "", message: "" });
      }, 3000);
    }
  };

  return (
    <div className="bg-[#070707] grain-bg relative z-20">
      
      {/* ==========================================
          1. WHY CHOOSE BIGG BURGER BITE?
         ========================================== */}
      <section id="about-us" className="py-24 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-[#FFC400] sub-heading text-xs sm:text-sm font-bold tracking-widest block mb-2">
              OUR MISSION
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white distressed-heading tracking-tight select-none">
              WHY CHOOSE BIGG BURGER BITE?
            </h2>
            <div className="w-24 h-1 bg-[#FFC400] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Unusual Size */}
            <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 hover:border-[#FFC400]/30 transition-all group">
              <div className="bg-[#FFC400]/10 p-4 rounded-2xl w-fit mb-6 text-[#FFC400] group-hover:scale-110 transition-transform">
                <Sparkles size={28} />
              </div>
              <h3 className="text-xl font-bold font-oswald text-white mb-3 uppercase tracking-wider">
                UNUSUAL SIZE
              </h3>
              <p className="text-[#F5F5F5]/60 text-sm font-sans leading-relaxed">
                Our burgers are intentionally crafted bigger than your hunger. Satisfying, heavy-weight gourmet buns baked daily.
              </p>
            </div>

            {/* Unbeatable Value */}
            <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 hover:border-[#FFC400]/30 transition-all group">
              <div className="bg-[#FFC400]/10 p-4 rounded-2xl w-fit mb-6 text-[#FFC400] group-hover:scale-110 transition-transform">
                <ThumbsUp size={28} />
              </div>
              <h3 className="text-xl font-bold font-oswald text-white mb-3 uppercase tracking-wider">
                UNBEATABLE VALUE
              </h3>
              <p className="text-[#F5F5F5]/60 text-sm font-sans leading-relaxed">
                Enjoy authentic restaurant-quality meals at local pocket-friendly prices. Big portions that are worth every rupee.
              </p>
            </div>

            {/* Craft Recipes */}
            <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 hover:border-[#FFC400]/30 transition-all group">
              <div className="bg-[#FFC400]/10 p-4 rounded-2xl w-fit mb-6 text-[#FFC400] group-hover:scale-110 transition-transform">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold font-oswald text-white mb-3 uppercase tracking-wider">
                CRAFT RECIPES
              </h3>
              <p className="text-[#F5F5F5]/60 text-sm font-sans leading-relaxed">
                Prepared with our signature sauces, freshly chopped premium veggies, and carefully selected patties.
              </p>
            </div>

            {/* Hot & Fast Delivery */}
            <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 hover:border-[#FFC400]/30 transition-all group">
              <div className="bg-[#FFC400]/10 p-4 rounded-2xl w-fit mb-6 text-[#FFC400] group-hover:scale-110 transition-transform">
                <Clock size={28} />
              </div>
              <h3 className="text-xl font-bold font-oswald text-white mb-3 uppercase tracking-wider">
                HOT & FRESH
              </h3>
              <p className="text-[#F5F5F5]/60 text-sm font-sans leading-relaxed">
                Direct packaging and fast logistics keep our burgers piping hot, preserving the crisp lettuce and melted cheese.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          2. BEST SELLERS
         ========================================== */}
      <section className="py-24 bg-[#0d0d0d] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-[#F4511E] sub-heading text-xs sm:text-sm font-bold tracking-widest block mb-2">
              POPULAR CHOICES
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white distressed-heading tracking-tight select-none">
              BEST SELLERS
            </h2>
            <div className="w-24 h-1 bg-[#F4511E] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(item => (
              <div key={item.id} className="bg-[#111111] rounded-3xl p-5 border border-white/5 hover:border-[#FFC400]/30 transition-all group relative">
                <div className="relative w-full h-[180px] rounded-2xl overflow-hidden mb-4">
                  <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="240px" />
                </div>
                <h3 className="text-lg font-bold font-oswald text-white mb-2 uppercase">{item.name}</h3>
                <p className="text-[#F5F5F5]/60 text-xs font-sans mb-4 line-clamp-2">{item.description}</p>
                <div className="flex justify-between items-center border-t border-white/5 pt-3">
                  <span className="text-[#FFC400] font-black text-lg">₹{item.price}</span>
                  <span className="bg-[#FFC400] text-[#070707] text-[9px] font-black tracking-wider px-2 py-0.5 rounded font-sans uppercase">BEST SELLER</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          3. OUR UNUSUAL SPECIALS
         ========================================== */}
      <section id="specials" className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-[#FFC400] sub-heading text-xs sm:text-sm font-bold tracking-widest block mb-2">
              UNUSUAL TWISTS
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white distressed-heading tracking-tight select-none">
              OUR UNUSUAL SPECIALS
            </h2>
            <div className="w-24 h-1 bg-[#FFC400] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specials.map(item => (
              <div key={item.id} className="bg-[#111111] rounded-3xl p-6 border border-white/5 hover:border-[#FFC400]/30 transition-all flex flex-col sm:flex-row gap-6 relative group overflow-hidden">
                <div className="relative w-full sm:w-[160px] h-[160px] rounded-2xl overflow-hidden flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="160px" />
                </div>
                <div className="flex flex-col justify-between py-1 flex-grow">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold font-oswald text-white uppercase tracking-wide">{item.name}</h3>
                      <span className="bg-[#F4511E] text-white text-[8px] font-black tracking-widest px-2 py-0.5 rounded font-sans">SPECIAL</span>
                    </div>
                    <p className="text-[#F5F5F5]/60 text-xs sm:text-sm font-sans mb-4 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="flex justify-between items-center border-t border-white/5 pt-3">
                    <span className="text-[#FFC400] font-black text-xl">₹{item.price}</span>
                    <Link href="#contact" className="text-xs text-[#FFC400] font-bold hover:underline">ORDER NOW ↗</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          4. FULL MENU SECTION
         ========================================== */}
      <section className="py-24 bg-[#0d0d0d] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-[#F4511E] sub-heading text-xs sm:text-sm font-bold tracking-widest block mb-2">
              COMPLETE CATALOG
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white distressed-heading tracking-tight select-none">
              FULL MENU
            </h2>
            <div className="w-24 h-1 bg-[#F4511E] mx-auto mt-4 rounded-full" />
          </div>

          {/* Catalog Selection Tabs */}
          <div className="flex justify-center mb-12 overflow-x-auto pb-4 no-scrollbar">
            <div className="flex bg-[#111111] p-1.5 rounded-full border border-white/5 space-x-1 whitespace-nowrap">
              {(["all", "burgers", "specials", "fries", "drinks", "extras"] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveMenuTab(tab)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                    activeMenuTab === tab
                      ? "bg-[#FFC400] text-[#070707]"
                      : "text-[#F5F5F5]/70 hover:text-[#FFC400]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout of Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Show burgers if tab is all/burgers */}
            {(activeMenuTab === "all" || activeMenuTab === "burgers") && (
              <>
                {menuItems.filter(item => item.category === "non-veg-burger" || item.category === "veg-burger").map(item => (
                  <div key={item.id} className="flex justify-between items-center py-4 border-b border-white/5 group">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="text-base font-bold font-oswald text-white tracking-wide uppercase group-hover:text-[#FFC400] transition-colors">{item.name}</h4>
                        <span className={`w-2 h-2 rounded-full ${item.category === "veg-burger" ? "bg-green-600" : "bg-red-600"}`} />
                      </div>
                      <p className="text-[#F5F5F5]/50 text-xs mt-1 font-sans">{item.description}</p>
                    </div>
                    <span className="text-[#FFC400] font-bold text-base ml-4 flex-shrink-0">₹{item.price}</span>
                  </div>
                ))}
              </>
            )}

            {/* Show specials if tab is all/specials */}
            {(activeMenuTab === "all" || activeMenuTab === "specials") && (
              <>
                {menuItems.filter(item => item.category === "specials").map(item => (
                  <div key={item.id} className="flex justify-between items-center py-4 border-b border-white/5 group">
                    <div>
                      <h4 className="text-base font-bold font-oswald text-white tracking-wide uppercase group-hover:text-[#FFC400] transition-colors">{item.name}</h4>
                      <p className="text-[#F5F5F5]/50 text-xs mt-1 font-sans">{item.description}</p>
                    </div>
                    <span className="text-[#FFC400] font-bold text-base ml-4 flex-shrink-0">₹{item.price}</span>
                  </div>
                ))}
              </>
            )}

            {/* Show fries if tab is all/fries */}
            {(activeMenuTab === "all" || activeMenuTab === "fries") && (
              <>
                {menuItems.filter(item => item.category === "fries").map(item => (
                  <div key={item.id} className="flex justify-between items-center py-4 border-b border-white/5 group">
                    <div>
                      <h4 className="text-base font-bold font-oswald text-white tracking-wide uppercase group-hover:text-[#FFC400] transition-colors">{item.name}</h4>
                      <p className="text-[#F5F5F5]/50 text-xs mt-1 font-sans">{item.description}</p>
                    </div>
                    <span className="text-[#FFC400] font-bold text-base ml-4 flex-shrink-0">₹{item.price}</span>
                  </div>
                ))}
              </>
            )}

            {/* Show drinks if tab is all/drinks */}
            {(activeMenuTab === "all" || activeMenuTab === "drinks") && (
              <>
                {menuItems.filter(item => item.category === "shakes-drinks").map(item => (
                  <div key={item.id} className="flex justify-between items-center py-4 border-b border-white/5 group">
                    <div>
                      <h4 className="text-base font-bold font-oswald text-white tracking-wide uppercase group-hover:text-[#FFC400] transition-colors">{item.name}</h4>
                      <p className="text-[#F5F5F5]/50 text-xs mt-1 font-sans">{item.description}</p>
                    </div>
                    <span className="text-[#FFC400] font-bold text-base ml-4 flex-shrink-0">₹{item.price}</span>
                  </div>
                ))}
              </>
            )}

            {/* Show Extras & Dips */}
            {(activeMenuTab === "all" || activeMenuTab === "extras") && (
              <>
                {extrasData.map((extra, idx) => (
                  <div key={idx} className="flex justify-between items-center py-4 border-b border-white/5 group">
                    <h4 className="text-base font-bold font-oswald text-[#F5F5F5]/80 uppercase tracking-wide group-hover:text-[#FFC400] transition-colors">{extra.name}</h4>
                    <span className="text-[#FFC400] font-bold text-base ml-4 flex-shrink-0">₹{extra.price}</span>
                  </div>
                ))}
              </>
            )}
          </div>

        </div>
      </section>

      {/* ==========================================
          5. GALLERY
         ========================================== */}
      <section id="gallery" className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-[#FFC400] sub-heading text-xs sm:text-sm font-bold tracking-widest block mb-2">
              VISUAL FEED
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white distressed-heading tracking-tight select-none">
              GALLERY
            </h2>
            <div className="w-24 h-1 bg-[#FFC400] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {/* Gallery Images using generated food assets */}
            {[
              "/images/hero_burger.jpg",
              "/images/family_meal.jpg",
              "/images/max_chicken.jpg",
              "/images/cheese_potato.jpg",
              "/images/cheese_garlic_bun.jpg",
              "/images/french_fries.jpg"
            ].map((img, idx) => (
              <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-white/5 group shadow-lg cursor-pointer">
                <Image src={img} alt={`Bigg Burger Bite gallery ${idx + 1}`} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="180px" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-xs font-bold uppercase tracking-wider">VIEW</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          6. CUSTOMER REVIEWS
         ========================================== */}
      <section className="py-24 bg-[#0d0d0d] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-[#F4511E] sub-heading text-xs sm:text-sm font-bold tracking-widest block mb-2">
              TESTIMONIALS
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white distressed-heading tracking-tight select-none">
              CUSTOMER REVIEWS
            </h2>
            <div className="w-24 h-1 bg-[#F4511E] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 relative">
              <div className="flex space-x-1 text-[#FFC400] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-[#F5F5F5]/70 text-sm font-sans leading-relaxed italic mb-6">
                &ldquo;The size of the B3 Max Chicken is absolutely insane for the price! Tastes amazing. Pune has needed this!&rdquo;
              </p>
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-sm font-bold text-white font-oswald uppercase tracking-wider">Rohan M.</h4>
                <span className="text-[11px] text-[#F5F5F5]/40 font-sans uppercase">Local Guide</span>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 relative">
              <div className="flex space-x-1 text-[#FFC400] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-[#F5F5F5]/70 text-sm font-sans leading-relaxed italic mb-6">
                &ldquo;Unusual size indeed! The burgers are giant, and the cheese garlic bun is melt-in-your-mouth good. Highly recommend.&rdquo;
              </p>
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-sm font-bold text-white font-oswald uppercase tracking-wider">Priya S.</h4>
                <span className="text-[11px] text-[#F5F5F5]/40 font-sans uppercase">Verified Foodie</span>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 relative">
              <div className="flex space-x-1 text-[#FFC400] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-[#F5F5F5]/70 text-sm font-sans leading-relaxed italic mb-6">
                &ldquo;Fast delivery, hot food, and very friendly service. Swiggy/Zomato orders are super fast too. Tastes epic!&rdquo;
              </p>
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-sm font-bold text-white font-oswald uppercase tracking-wider">Amit K.</h4>
                <span className="text-[11px] text-[#F5F5F5]/40 font-sans uppercase">Customer</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          7. CONTACT / DELIVERY & FIND US
         ========================================== */}
      <section id="contact" className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-[#FFC400] sub-heading text-xs sm:text-sm font-bold tracking-widest block mb-2">
              GET IN TOUCH
            </span>
            <h2 className="text-4xl sm:text-6xl font-black text-white distressed-heading tracking-tight select-none">
              CONTACT & DELIVERY
            </h2>
            <div className="w-24 h-1 bg-[#FFC400] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Contact Information & Form (Column 1-7) */}
            <div className="lg:col-span-7 bg-[#111111] p-8 sm:p-12 rounded-3xl border border-white/5">
              <h3 className="text-2xl font-bold font-oswald text-white uppercase tracking-wider mb-6">
                SEND US A MESSAGE
              </h3>

              {formSubmitted ? (
                <div className="bg-[#FFC400]/10 border border-[#FFC400]/20 text-[#FFC400] p-6 rounded-2xl mb-6 text-sm font-bold tracking-wide flex items-center space-x-3">
                  <Send size={18} />
                  <span>THANK YOU! WE WILL GET BACK TO YOU SHORTLY.</span>
                </div>
              ) : null}

              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label htmlFor="form-name" className="block text-xs uppercase tracking-widest text-[#F5F5F5]/50 mb-2 font-bold font-sans">
                    YOUR NAME
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full bg-[#070707] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#FFC400] transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label htmlFor="form-email" className="block text-xs uppercase tracking-widest text-[#F5F5F5]/50 mb-2 font-bold font-sans">
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full bg-[#070707] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#FFC400] transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label htmlFor="form-msg" className="block text-xs uppercase tracking-widest text-[#F5F5F5]/50 mb-2 font-bold font-sans">
                    YOUR MESSAGE
                  </label>
                  <textarea
                    id="form-msg"
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full bg-[#070707] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#FFC400] transition-colors resize-none"
                    placeholder="Tell us what you crave..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FFC400] text-[#070707] hover:bg-[#FFC400]/95 py-4 rounded-xl text-sm font-extrabold uppercase tracking-widest transition-opacity"
                >
                  SUBMIT MESSAGE
                </button>
              </form>
            </div>

            {/* Right Map/Locations (Column 8-12) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              {/* Address Details */}
              <div className="bg-[#111111] p-8 rounded-3xl border border-white/5 flex-grow">
                <h3 className="text-xl font-bold font-oswald text-white uppercase tracking-wider mb-6 flex items-center space-x-2">
                  <MapPin size={20} className="text-[#FFC400]" />
                  <span>FIND US</span>
                </h3>
                <div className="space-y-4 text-sm leading-relaxed text-[#F5F5F5]/70 font-sans">
                  <div>
                    <h4 className="font-bold text-[#FFC400] uppercase text-xs mb-1">MAIN STORE ADDRESS</h4>
                    <p>Bigg Burger Bite, Main Road, Pune, Maharashtra 411001, India</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#FFC400] uppercase text-xs mb-1">OPERATING HOURS</h4>
                    <p>Open Daily: 11:00 AM — 11:00 PM</p>
                    <p className="text-xs text-[#F5F5F5]/40 mt-1">Preparation Time: 15 to 20 Min.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#FFC400] uppercase text-xs mb-1">ONLINE DELIVERY HOTLINES</h4>
                    <p className="font-bold text-white">7020174812 / 7083132908</p>
                  </div>
                </div>
              </div>

              {/* Decorative Mock Map */}
              <div className="relative h-[240px] rounded-3xl overflow-hidden border border-white/5 shadow-inner">
                {/* Background representation of map */}
                <div className="absolute inset-0 bg-[#161616] flex items-center justify-center flex-col">
                  <MapPin size={48} className="text-[#F4511E] animate-bounce mb-2" />
                  <span className="text-[#F5F5F5]/60 text-sm font-bold uppercase tracking-wider font-oswald">Bigg Burger Bite, Pune</span>
                  <span className="text-[#F5F5F5]/30 text-xs mt-1">18.5204° N, 73.8567° E</span>
                </div>
                {/* Visual grid lines to mock a map */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          8. FOOTER
         ========================================== */}
      <footer className="bg-[#070707] border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-white/5 pb-12 mb-8">
            {/* Logo on Left */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start">
              <span className="text-2xl font-black font-bebas text-white tracking-wider select-none leading-none mb-1">
                BIGG BURGER BITE
              </span>
              <span className="bg-[#FFC400] text-[#070707] font-bold text-[9px] px-2 py-0.5 rounded font-bebas tracking-widest rotate-[-1deg]">
                UNUSUAL — SIZE • PRICE • TASTE
              </span>
            </div>

            {/* Nav links in center */}
            <div className="md:col-span-6 flex flex-wrap justify-center gap-6">
              <Link href="#home" className="text-xs text-[#F5F5F5]/60 hover:text-[#FFC400] uppercase font-bold tracking-wider transition-colors">HOME</Link>
              <Link href="#menu" className="text-xs text-[#F5F5F5]/60 hover:text-[#FFC400] uppercase font-bold tracking-wider transition-colors">MENU</Link>
              <Link href="#specials" className="text-xs text-[#F5F5F5]/60 hover:text-[#FFC400] uppercase font-bold tracking-wider transition-colors">SPECIALS</Link>
              <Link href="#deals" className="text-xs text-[#F5F5F5]/60 hover:text-[#FFC400] uppercase font-bold tracking-wider transition-colors">DEALS</Link>
              <Link href="#gallery" className="text-xs text-[#F5F5F5]/60 hover:text-[#FFC400] uppercase font-bold tracking-wider transition-colors">GALLERY</Link>
              <Link href="#about-us" className="text-xs text-[#F5F5F5]/60 hover:text-[#FFC400] uppercase font-bold tracking-wider transition-colors">ABOUT US</Link>
            </div>

            {/* Socials on right */}
            <div className="md:col-span-2 flex justify-center md:justify-end space-x-4">
              <Link href="https://instagram.com" target="_blank" className="p-3 rounded-full bg-[#111111] hover:bg-[#FFC400] text-[#F5F5F5] hover:text-[#070707] transition-all border border-white/5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </Link>
              <Link href="https://facebook.com" target="_blank" className="p-3 rounded-full bg-[#111111] hover:bg-[#FFC400] text-[#F5F5F5] hover:text-[#070707] transition-all border border-white/5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-[#F5F5F5]/40 space-y-4 sm:space-y-0">
            <p>&copy; {new Date().getFullYear()} BIGG BURGER BITE. ALL RIGHTS RESERVED.</p>
            <div className="flex space-x-4">
              <span>UNUSUAL SIZE • PRICE • TASTE</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
