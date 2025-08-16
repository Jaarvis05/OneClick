"use client";

import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaWhatsapp, FaPhone } from 'react-icons/fa';

const birthdayDecorations = [
  {
    title: "Dino-Theme Decoration",
    image: "/birthday/dino-theme.webp",
  },
  {
    title: "Adult Theme Decoration",
    image: "/birthday/adult-theme.jpg",
  },
  {
    title: "Baby Theme Decoration",
    image: "/birthday/baby-theme.jpeg",
  },
  {
    title: "Roof Theme Decoration",
    image: "/birthday/roof-theme.jpg",
  },
  {
    title: "Room Decoration",
    image: "/birthday/room.jpg",
  },
  {
    title: "Car Decoration",
    image: "/birthday/car.jpeg",
  },
  {
    title: "Kids Theme Party",
    image: "/birthday/Kids.jpeg",
  },
  {
    title: "Baby Girl Birthday",
    image: "/birthday/baby-girl.jpg",
  },
   {
    title: "Garden Theme Birthday",
    image: "/birthday/garden.webp",
  },
];

export default function BirthdayPage() {
  const [activeCard, setActiveCard] = useState(null);
  
    const handleImageClick = (index) => {
      setActiveCard((prev) => (prev === index ? null : index));
    };
  return (
    <div className="bg-[#fff4f6] text-[#333]">
      <Head>
        <title>Birthday Decoration Service in Bangalore, Near me 9990246224</title>
        <meta
          name="description"
          content="Celebrate birthdays in style with OneClick Events' stunning birthday decoration services in Bangalore. Unique themes, vibrant setups, and professional service."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://oneclickevents.in/birthday" />

        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="Birthday Decoration Service in Bangalore, Near me 9990246224" />
        <meta
          property="og:description"
          content="Make birthdays unforgettable with custom decorations, fun themes, and creative setups by OneClick Events in Bangalore."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://oneclickevents.in/birthday" />
        <meta property="og:image" content="https://oneclickevents.in/og/birthday.jpg" />
      </Head>

      {/* Header Section */}
      <section className="relative bg-black text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            Birthday Decoration
          </h1>
          <p className="text-base md:text-xl text-white/90">
            Celebrate every moment with stunning birthday setups tailored to
            your style and dreams.
          </p>
        </div>
      </section>


      {/* Decoration Types */}
      <section className="py-10 px-4 lg:px-16">
        <h3 className="md:text-4xl text-2xl font-bold text-pink-500 mb-8 text-center">
          Types of Birthday Decorations
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {birthdayDecorations.map((item, index) => (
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
                        layout="fill"
                        // objectFit="cover"
                        className="rounded-t-xl"
                      />
                    </div>
        
                    {/* Call Now Button */}
                    <a
                      href="tel:+919990246224"
                      className={`absolute top-4 right-4 z-10 bg-[#e91e63] text-white text-sm px-3 py-1 rounded-full shadow-lg flex items-center gap-1 transition-opacity duration-300 ${
                        activeCard === index
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100'
                      }`}
                      title="Call Now"
                    >
                      <FaPhone />
                      Call Now
                    </a>
        
                    {/* Title and WhatsApp Button */}
                    <div className="p-4 text-center">
                      <h4 className="text-lg font-semibold text-gray-800">{item.title}</h4>
                      <a
                        href={`https://wa.me/919990246224?text=${encodeURIComponent(
                          `Hello, I'm interested in the "${item.title}" birthday decoration.\nImage: http://www.oneclickevents.info${item.image}\nPlease share more details.`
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
          Ready to Plan a Memorable Birthday?
        </h3>
        <p className="text-gray-700 mt-2 mb-4">
          Contact OneClick Events today and let’s bring your dream celebration to
          life!
        </p>
        <Link
          href="/get-quote"
          className="bg-black text-white px-6 py-2 rounded-lg hover:bg-pink-500 transition"
        >
          Get a Free Quote
        </Link>
      </section>
    </div>
  );
}
