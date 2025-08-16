"use client";

import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const babyDecorations = [
  {
    title: "Baby Shower Decoration",
    image: "/baby-shower/baby.jpeg",
  },
  {
    title: "Stage Setup",
    image: "/baby-shower/stage.jpg",
  },
  {
    title: "Balloon Theme",
    image: "/baby-shower/ballon.jpg",
  },
  {
    title: "Oh Baby Theme",
    image: "/baby-shower/oh-baby.jpg",
  },
  {
    title: "Ring Theme Decoration",
    image: "/baby-shower/ring-decor.jpg",
  },
  {
    title: "Welcome Theme Decoration",
    image: "/baby-shower/welcome.jpg",
  },
  {
    title: "Hall Decoration",
    image: "/baby-shower/hall.jpeg",
  },
  {
    title: "Ballon Floral Decoration",
    image: "/baby-shower/ballon-floral.jpg",
  },
  {
    title: "Indore Ring Theme Setup",
    image: "/baby-shower/ring-indoor.jpg",
  },
];

export default function BabyShowerPage() {
  const [activeCard, setActiveCard] = useState(null);
    const [isMobile, setIsMobile] = useState(false);
  
    useEffect(() => {
      const handleResize = () => {
        setIsMobile(window.innerWidth <= 768);
      };
  
      handleResize(); // set initially
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);
  
    const handleImageClick = (index) => {
      if (isMobile) {
        setActiveCard((prev) => (prev === index ? null : index));
      }
    };
  return (
    <div className="bg-[#fff4f6] text-[#333]">
      <Head>
        <title>Baby Shower Decorations Service in Bangalore, Near me 9990246224</title>
        <meta
          name="description"
          content="Plan the perfect baby shower with OneClick Events in Bangalore. Adorable setups, themed props, and heartwarming decorations for a memorable celebration."
        />
        <meta property="og:title" content="Baby Shower Decorations Service in Bangalore, Near me 9990246224" />
        <meta
          property="og:description"
          content="Celebrate your baby's arrival with beautifully themed baby shower decorations by OneClick Events in Bangalore. Book your perfect setup today."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://oneclickevents.in/baby-shower" />
        <meta property="og:image" content="https://oneclickevents.in/baby-shower/baby.jpeg" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://oneclickevents.in/baby-shower" />
      </Head>

      <section className="relative bg-black text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            Baby Shower Decoration
          </h1>
          <p className="text-base md:text-xl text-white/90">
            Welcoming your little one with joy and charm through adorable and
            heartwarming baby shower setups.
          </p>
        </div>
      </section>


      {/* Decoration Types */}
      <section className="py-10 px-4 lg:px-16">
        <h3 className="md:text-4xl text-2xl font-bold text-pink-500 mb-8 text-center">
          Types of Baby Shower Decorations
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {babyDecorations.map((item, index) => (
          <div
            key={index}
            className="group relative bg-white shadow-lg rounded-xl overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            {/* Image with mobile tap handler */}
            <div
              className="relative w-full h-64 cursor-pointer"
              onClick={() => handleImageClick(index)}
            >
              <Image
                src={item.image}
                alt={item.title}
                layout="fill"
                // objectFit="cover"
                className="rounded-t-xl"
              />
            </div>

            {/* Call Now Button */}
            <a
              href="tel:+919990246224"
              className={`absolute top-4 right-4 z-10 bg-[#e91e63] text-white text-sm px-3 py-1 rounded-full shadow-lg flex items-center gap-1 transition-opacity duration-300 ${
                isMobile
                  ? activeCard === index
                    ? 'opacity-100'
                    : 'opacity-0'
                  : 'opacity-0 group-hover:opacity-100'
              }`}
              title="Call Now"
            >
              <FaPhone />
              Call Now
            </a>

            {/* Title and Quote Button */}
            <div className="p-4 text-center">
              <h4 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h4>
              <Link
                href={`https://wa.me/919990246224?text=${encodeURIComponent(
                  `Hello, I'm interested in the "${item.title}" baby shower decoration.\nImage: http://www.oneclickevents.info${item.image}\nPlease share more details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center text-[#e91e63] font-semibold hover:text-white hover:bg-[#e91e63] border border-[#e91e63] px-4 py-2 rounded-full transition duration-300"
              >
                GET QUOTES <FaWhatsapp className="ml-2" />
              </Link>
            </div>
          </div>
        ))}
      </div>
      </section>

      {/* Call to Action */}
      <section className="text-center py-12 bg-[#fde8ec] mt-10">
        <h3 className="text-2xl font-bold text-pink-500">
          Let’s Plan a Beautiful Baby Shower
        </h3>
        <p className="text-gray-700 mt-2 mb-4">
          Contact OneClick Events today to bring warmth, wonder, and wow-factor to
          your baby shower celebration!
        </p>
        <Link
          href="/get-quote"
          className="bg-black text-white px-6 py-2 rounded-lg hover:bg-pink-500 transition"
        >
          Book Now
        </Link>
      </section>
    </div>
  );
}
