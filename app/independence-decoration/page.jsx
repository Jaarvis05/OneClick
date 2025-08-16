"use client";

import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import { FaWhatsapp, FaPhone } from 'react-icons/fa';

const IndependenceDecorations = [
  {
    title: "Tricolor Balloon Arch",
    image: "/independence/img1.webp",
  },
  {
    title: "Flag-Themed Stage Setup",
    image: "/independence/img2.jpeg",
  },
  {
    title: "Freedom Wall Backdrop",
    image: "/independence/img3.jpg",
  },
  {
    title: "Patriotic Floral Decor",
    image: "/independence/img4.webp",
  },
  {
    title: "Office Decoration",
    image: "/independence/img5.jpg",
  },
  {
    title: "Outdoor Display Decoration",
    image: "/independence/img6.jpg",
  },
];

export default function IndependenceDayPage() {
  return (
    <div className="bg-[#fff4f6] text-[#333]">
      <Head>
        <title>Independence Day Decoration Service in Bangalore, Near me 9990246224</title>
        <meta
          name="description"
          content="Celebrate the spirit of freedom with vibrant Independence Day decorations in Bangalore by OneClick Events. From tricolor themes to patriotic setups, we make every celebration unforgettable."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://oneclickevents.in/independence-day-decoration"
        />
        <meta property="og:title" content="Independence Day Decoration Service in Bangalore, Near me 9990246224" />
        <meta
          property="og:description"
          content="Plan a patriotic celebration with creative Independence Day decor for schools, offices, apartments, and events in Bangalore. Get in touch with OneClick Events today!"
        />
        <meta
          property="og:url"
          content="https://oneclickevents.in/independence-day-decoration"
        />
        <meta
          property="og:image"
          content="https://oneclickevents.in/independence/og-banner.jpg"
        />
        <meta property="og:type" content="website" />
      </Head>

      {/* Header Section */}
      <section className="relative bg-black text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            Independence Day Decoration
          </h1>
          <p className="text-base md:text-xl text-white/90">
            Celebrate the spirit of freedom with patriotic and vibrant
            decorations that honor India’s pride and unity.
          </p>
        </div>
      </section>

      {/* Decoration Types */}
      <section className="py-10 px-4 lg:px-16">
        <h3 className="md:text-4xl text-2xl font-bold text-pink-500 mb-8 text-center">
          Independence Day Decoration Ideas
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {IndependenceDecorations.map((item, index) => (
          <div
            key={index}
            className="group relative bg-white shadow-lg rounded-xl overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="relative w-full h-64">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="rounded-t-xl"
              />
            </div>

            {/* Hover Call Now Button */}
            <a
              href="tel:+919990246224"
              className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#e91e63] text-white text-sm px-3 py-1 rounded-full shadow-lg flex items-center gap-1"
              title="Call Now"
            >
              <FaPhone />
              Call Now
            </a>

            <div className="p-4 text-center">
              <h4 className="text-lg font-semibold text-gray-800">{item.title}</h4>
              <Link
                href={`https://wa.me/919990246224?text=${encodeURIComponent(
                  `Hello, I'm interested in the "${item.title}" independence day decoration.\nImage: http://www.oneclickevents.info${item.image}\nPlease share more details.`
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
          Plan a Patriotic Celebration
        </h3>
        <p className="text-gray-700 mt-2 mb-4">
          Let OneClick Events bring your Independence Day event to life with
          meaningful and memorable decorations.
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
