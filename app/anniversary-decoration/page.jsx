"use client";

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FaWhatsapp, FaPhone } from 'react-icons/fa';

const AnniversaryDecorations = [
  {
    title: "25th Anniversary Decoration",
    image: "/anniversary/silver.jpg",
  },
  {
    title: "Stage Anniversary Decoration",
    image: "/anniversary/stage.webp",
  },
  {
    title: "Room Decoration",
    image: "/anniversary/room.jpg",
  },
  {
    title: "Roof Devoration",
    image: "/anniversary/outdoor.jpg",
  },
  {
    title: "Canopy Setup Theme",
    image: "/anniversary/canopy.jpg",
  },
  {
    title: "Hall Decoration",
    image: "/anniversary/hall.webp",
  },
  {
    title: "Home Anniversary Decoration",
    image: "/anniversary/home.jpeg",
  },
  {
    title: "Bed Room Anniversary Decoration",
    image: "/anniversary/bedroom.jpeg",
  },
  {
    title: "Fifty Year Anniversary Decoration",
    image: "/anniversary/fifty.webp",
  },
  
];

export default function AnniversaryPage() {
  const [activeIndex, setActiveIndex] = useState(null);
    const [isMobile, setIsMobile] = useState(false);
  
    useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth <= 768);
      };
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
    }, []);
  
    const handleImageClick = (index) => {
      if (isMobile) {
        setActiveIndex(index === activeIndex ? null : index);
      }
    };
  return (
    <div className="bg-[#fff4f6] text-[#333]">
      {/* SEO Head */}
      <Head>
        <title>Anniversary Decoration Service in Bangalore, Near me 9990246224</title>
        <meta
          name="description"
          content="Celebrate your anniversary with OneClick Events in Bangalore. Elegant decorations for 25th, 50th anniversaries, candlelight dinners & more. Book your special setup today!"
        />
        <meta
          name="robots"
          content="index, follow"
        />
        <link
          rel="canonical"
          href="https://oneclickevents.in/anniversary-decoration"
        />
        {/* Open Graph for social media sharing */}
        <meta property="og:title" content="Anniversary Decoration Service in Bangalore, Near me 9990246224" />
        <meta
          property="og:description"
          content="Celebrate your love with elegant anniversary decorations in Bangalore — candlelight, floral themes & more by OneClick Events."
        />
        <meta
          property="og:url"
          content="https://oneclickevents.in/anniversary-decoration"
        />
        <meta
          property="og:type"
          content="website"
        />
        <meta
          property="og:image"
          content="https://oneclickevents.in/og-anniversary.jpg" // Replace with your actual image path
        />
      </Head>

      {/* Hero Section */}
      <section className="relative bg-black text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            Anniversary Decoration
          </h1>
          <p className="text-base md:text-xl text-white/90">
            Celebrate timeless love with elegant anniversary decorations
            designed to make every year memorable.
          </p>
        </div>
      </section>

      {/* Decoration Types */}
      <section className="py-10 px-4 lg:px-16">
        <h3 className="md:text-4xl text-2xl font-bold text-pink-500 mb-8 text-center">
          Types of Anniversary Decorations
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {AnniversaryDecorations.map((item, index) => (
          <div
            key={index}
            className="group relative bg-white shadow-lg rounded-xl overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            {/* Image */}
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

            {/* CALL NOW button */}
            <a
              href="tel:+919990246224"
              className={`absolute top-4 right-4 ${
                isMobile
                  ? activeIndex === index
                    ? 'opacity-100'
                    : 'opacity-0'
                  : 'opacity-0 group-hover:opacity-100'
              } transition-opacity duration-300 bg-[#e91e63] text-white text-sm px-3 py-1 rounded-full shadow-lg flex items-center gap-1`}
              title="Call Now"
            >
              <FaPhone />
              Call Now
            </a>

            {/* Title and WhatsApp Button */}
            <div className="p-4 text-center">
              <h4 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h4>
              <a
                href={`https://wa.me/919990246224?text=${encodeURIComponent(
                  `Hello, I'm interested in the "${item.title}" anniversary decoration.\nImage: http://www.oneclickevents.info${item.image}\nPlease share more details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center text-[#e91e63] font-semibold hover:text-white hover:bg-[#e91e63] border border-[#e91e63] px-4 py-2 rounded-full transition duration-300"
              >
                GET QUOTES <FaWhatsapp className="ml-2" />
              </a>
            </div>
          </div>
        ))}
      </div>
      </section>

      {/* Call to Action */}
      <section className="text-center py-12 bg-[#fde8ec] mt-10">
        <h3 className="text-2xl font-bold text-pink-500">
          Make Your Anniversary Truly Special
        </h3>
        <p className="text-gray-700 mt-2 mb-4">
          Get in touch with OneClick Events and let us create a magical ambiance
          for your special day!
        </p>
        <Link
          href="/get-quote"
          className="bg-black text-white px-6 py-2 rounded-lg hover:bg-pink-500 transition"
        >
          Book Your Decoration
        </Link>
      </section>
    </div>
  );
}
