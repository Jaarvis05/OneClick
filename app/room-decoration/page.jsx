"use client";

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import { useState } from 'react';

const decorations = [
  {
    title: "Romantic Rose Petal Setup",
    image: "/first-night/rose.jpg",
  },
  {
    title: "Candlelight Room Theme",
    image: "/first-night/rose-petals.jpg",
  },
  {
    title: "Heart Balloon Ceiling",
    image: "/first-night/ballon-ceiling.jpg",
  },
  {
    title: "Love You Neon Theme",
    image: "/first-night/neon-theme.jpg",
  },
  {
    title: "Luxury Floral Setup",
    image: "/first-night/luxary-floral.jpg",
  },
  {
    title: "Bed Canopy Decoration",
    image: "/first-night/canopy.jpg",
  },
];

export default function FirstNightDecoration() {
  const [activeCard, setActiveCard] = useState(null);

  const handleImageClick = (index) => {
    setActiveCard((prev) => (prev === index ? null : index));
  };
  return (
    <div className="bg-[#fff4f6] text-[#333]">
      {/* SEO HEAD */}
      <Head>
        <title>
          First Night Room Decoration Service in Bangalore, Near me 9990246224
        </title>
        <meta
          name="description"
          content="Explore romantic first night room decoration ideas with OneClick Events. Rose petals, candlelight, neon themes & more to create a dreamy ambiance."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://www.oneclickevents.in/first-night-decoration"
        />

        {/* Open Graph Tags */}
        <meta
          property="og:title"
          content="First Night Room Decoration Service in Bangalore, Near me 9990246224"
        />
        <meta
          property="og:description"
          content="Create a romantic and dreamy ambiance with OneClick Events' first night decoration themes. Perfect for your special night."
        />
        <meta
          property="og:url"
          content="https://www.oneclickevents.in/first-night-decoration"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://www.oneclickevents.in/first-night/rose-petals.jpg"
        />
      </Head>

      {/* HERO Section */}
      <section className="relative bg-black text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            First Night Room Decoration
          </h1>
          <p className="text-base md:text-xl text-white/90">
            Create a romantic and dreamy ambiance for your special night with
            our elegant room decorations.
          </p>
        </div>
      </section>

      {/* Decoration Types */}
      <section className="py-5 px-4 lg:px-16">
        <h3 className="md:text-4xl text-2xl font-bold text-pink-500 mb-8 text-center">
          Types of First Night Decorations
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {decorations.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white shadow-lg rounded-xl overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image - click triggers on mobile */}
              <div
                className="relative w-full h-64"
                onClick={() => handleImageClick(index)}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="rounded-t-xl object-cover"
                />
              </div>

              {/* Call Now Button */}
              <a
                href="tel:+919990246224"
                className={`absolute top-4 right-4 z-10 bg-[#e91e63] text-white text-sm px-3 py-1 rounded-full shadow-lg flex items-center gap-1 transition-opacity duration-300 ${
                  activeCard === index
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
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
                <Link
                  href={`https://wa.me/919990246224?text=${encodeURIComponent(
                    `Hello, I'm interested in the "${item.title}" mehendi decoration.\nImage: http://www.oneclickevents.info${item.image}\nPlease share more details.`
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
          Plan a Dreamy First Night with Us
        </h3>
        <p className="text-gray-700 mt-2 mb-4">
          Reach out to OneClick Events to create an unforgettable romantic
          setting for your first night together.
        </p>
        <Link
          href="/get-quote"
          className="bg-black text-white px-6 py-2 rounded-lg hover:bg-pink-500 transition"
        >
          Book Decoration
        </Link>
      </section>
    </div>
  );
}
