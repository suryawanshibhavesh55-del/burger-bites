"use client";

import { motion } from "framer-motion";

export default function FeaturesStrip() {
  const features = [
    {
      title: "BIG SIZE",
      subtitle: "Extra big. Extra filling.",
      desc: "Totally worth it.",
      icon: (
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#070707]"
        >
          {/* Top Bun */}
          <path d="M3 10c0-3.5 3-5.5 9-5.5s9 2 9 5.5" />
          {/* Fillers (Lettuce, Cheese) */}
          <path d="M2 10h20" />
          <path d="M3 13c1.5-1 2.5 1 4 0s2.5 1 4 0 2.5 1 4 0 2.5 1 4 0" />
          <path d="M2 16h20" />
          {/* Bottom Bun */}
          <path d="M4 16c0 2.5 2.5 3.5 8 3.5s8-1 8-3.5" />
        </svg>
      )
    },
    {
      title: "BETTER PRICE",
      subtitle: "Unbeatable prices.",
      desc: "Always value for money.",
      icon: (
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#070707]"
        >
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      )
    },
    {
      title: "BOLD TASTE",
      subtitle: "Unique recipes.",
      desc: "Unforgettable flavors.",
      icon: (
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#070707]"
        >
          <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
        </svg>
      )
    },
    {
      title: "UNUSUAL TWIST",
      subtitle: "Unexpected combos.",
      desc: "Only at Bigg Burger Bite.",
      icon: (
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#070707]"
        >
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </svg>
      )
    },
    {
      title: "MADE WITH LOVE",
      subtitle: "Passion in every bite.",
      desc: "Made for you.",
      icon: (
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#070707]"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      )
    }
  ];

  // Distressed organic path for the torn paper edges
  const tornPathTop = "M0,20 L0,0 L1440,0 L1440,20 Q1420,15 1400,22 T1360,14 T1320,24 T1280,16 T1240,21 T1200,12 T1160,25 T1120,16 T1080,22 T1040,14 T1000,24 T960,15 T920,20 T880,13 T840,26 T800,15 T760,22 T720,14 T680,25 T640,16 T600,20 T560,12 T520,26 T480,15 T440,22 T400,14 T360,25 T320,16 T280,21 T240,12 T200,25 T160,16 T120,22 T80,14 T40,24 T0,20 Z";
  
  const tornPathBottom = "M0,0 L0,20 L1440,20 L1440,0 Q1420,5 1400,-2 T1360,6 T1320,-4 T1280,4 T1240,-1 T1200,8 T1160,-5 T1120,4 T1080,-2 T1040,6 T1000,-4 T960,5 T920,0 T880,7 T840,-6 T800,5 T760,-2 T720,6 T680,-5 T640,4 T600,0 T560,8 T520,-6 T480,5 T440,-2 T400,6 T360,-4 T320,5 T280,0 T240,8 T200,-5 T160,4 T120,-2 T80,6 T40,-4 T0,0 Z";

  return (
    <div className="relative bg-[#FFC400] text-[#070707] py-16 px-4 overflow-hidden z-20">
      
      {/* Top Torn Edge Mask */}
      <div className="absolute top-[-1px] left-0 w-full overflow-hidden leading-[0] z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 25"
          preserveAspectRatio="none"
          className="relative block w-full h-[25px] fill-[#070707]"
        >
          <path d={tornPathTop} />
        </svg>
      </div>

      {/* Content Container */}
      <div className="max-w-7xl mx-auto relative z-10 my-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 divide-y sm:divide-y-0 lg:divide-x divide-[#070707]/15">
          {features.map((feat, index) => (
            <motion.div
              key={feat.title}
              className="flex flex-col items-center text-center p-4 lg:px-2 first:pt-0 sm:first:pt-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Icon Container */}
              <div className="bg-[#070707]/5 p-3 rounded-full mb-4 transform hover:scale-110 transition-transform duration-300">
                {feat.icon}
              </div>

              {/* Distressed Header */}
              <h3 className="text-2xl font-black tracking-tight font-bebas mb-2 leading-none text-[#070707] select-none">
                {feat.title}
              </h3>

              {/* Subtitles */}
              <p className="text-[14px] font-bold font-sans text-[#070707]/90 leading-tight">
                {feat.subtitle}
              </p>
              
              <p className="text-[12px] font-medium font-sans text-[#070707]/70 leading-normal mt-0.5">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Torn Edge Mask */}
      <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-[0] z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 25"
          preserveAspectRatio="none"
          className="relative block w-full h-[25px] fill-[#070707]"
        >
          <path d={tornPathBottom} />
        </svg>
      </div>

    </div>
  );
}
