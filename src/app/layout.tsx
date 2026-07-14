import type { Metadata } from "next";
import { Bebas_Neue, Oswald, Outfit } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bigg Burger Bite | Unusual Size, Price, Taste",
  description: "Bigg Burger Bite serves premium gourmet burgers, extra big, extra filling, at unbeatable prices. Bold flavors, fresh ingredients made just for you. Order now!",
  keywords: ["Bigg Burger Bite", "Burgers", "Gourmet Burgers", "Fast Food Delivery", "Veg Burger", "Chicken Burger", "Pune Burgers"],
  openGraph: {
    title: "Bigg Burger Bite | Unusual Size, Price, Taste",
    description: "Experience massive distressed typography and premium cinematic gourmet burgers. Made fresh just for you.",
    url: "https://biggburgerbite.com",
    siteName: "Bigg Burger Bite",
    images: [
      {
        url: "/images/hero_burger.jpg",
        width: 1200,
        height: 1200,
        alt: "Bigg Burger Bite Hero Burger",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bigg Burger Bite | Unusual Size, Price, Taste",
    description: "Bigg Burger Bite serves premium gourmet burgers, extra big, extra filling, at unbeatable prices.",
    images: ["/images/hero_burger.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Bigg Burger Bite",
    "image": "https://biggburgerbite.com/images/hero_burger.jpg",
    "@id": "https://biggburgerbite.com",
    "url": "https://biggburgerbite.com",
    "telephone": "+917020174812",
    "priceRange": "₹₹",
    "servesCuisine": "Fast Food, Burgers, Shakes",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Bigg Burger Bite Street",
      "addressLocality": "Pune",
      "addressRegion": "Maharashtra",
      "postalCode": "411001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 18.52043,
      "longitude": 73.856743
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "11:00",
        "closes": "23:00"
      }
    ],
    "sameAs": [
      "https://www.instagram.com/biggburgerbite",
      "https://www.facebook.com/biggburgerbite"
    ]
  };

  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${oswald.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[#070707] text-[#F5F5F5] font-sans selection:bg-[#FFC400] selection:text-[#070707]">
        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* SVG Distressed filter injected globally */}
        <svg
          style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
          width="0"
          height="0"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="distressed-filter">
              {/* Generate high frequency fractal noise for the grunge paper look */}
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.06"
                numOctaves="3"
                result="noise"
              />
              {/* Map coordinates of graphic based on the noise */}
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="4.5"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>

            {/* Slightly more aggressive filter for stamps/torn strips */}
            <filter id="distressed-heavy">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.08"
                numOctaves="4"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="7"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        {children}
      </body>
    </html>
  );
}
