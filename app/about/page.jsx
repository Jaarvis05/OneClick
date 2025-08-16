"use client";

import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Lightbulb, Users, Clock } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="bg-[#fef4f6] text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            About OneClick Events
          </h1>
          <p className="text-base md:text-xl text-white/90">
            Crafting unforgettable memories with elegance, creativity, and passion.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-12 px-4 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <Image
            src="/Homebanner/about.jpg"
            alt="OneClick Events Decoration"
            width={400}
            height={300}
            className="rounded-2xl shadow-lg w-[450px] h-auto object-cover"
          />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-pink-500 mb-4">
            Who We Are
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            OneClick Events is a premier event decoration company based in Gurgaon,
            committed to turning your celebrations into cherished memories. With
            years of experience, we bring innovation, creativity, and a personal
            touch to every event.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Whether it's a birthday, engagement, baby shower, or a grand
            wedding, we take care of everything from theme planning to décor
            execution — all with love, precision, and flair.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-pink-500 mb-8">
            Our Mission & Vision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-[#fcecef] rounded-2xl p-6 shadow-md">
              <h3 className="text-lg font-semibold mb-2">🎯 Our Mission</h3>
              <p>
                To provide creative, reliable, and customized event decoration
                services that leave a lasting impression. We aim to delight
                every client with a smooth and joyful event experience.
              </p>
            </div>
            <div className="bg-[#fcecef] rounded-2xl p-6 shadow-md">
              <h3 className="text-lg font-semibold mb-2">🌟 Our Vision</h3>
              <p>
                To become the most trusted and loved event decorator in India by
                consistently exceeding expectations with elegance, dedication,
                and innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-pink-500 text-center mb-10">
          Why Choose OneClick Events?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <Lightbulb size={48} className="mx-auto mb-4 text-[#b76e79]" />
            <h3 className="font-semibold text-lg mb-2">Creative Designs</h3>
            <p>
              Every theme is tailored with fresh concepts and elegant setups.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <Users size={48} className="mx-auto mb-4 text-[#b76e79]" />
            <h3 className="font-semibold text-lg mb-2">Customer First</h3>
            <p>We listen, plan, and deliver what truly matters to you.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <Clock size={48} className="mx-auto mb-4 text-[#b76e79]" />
            <h3 className="font-semibold text-lg mb-2">On-Time & Reliable</h3>
            <p>Punctuality and professionalism guaranteed — always.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#b76e79] text-white py-14 px-4 text-center mb-10">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Let’s Make Your Event Memorable
          </h2>
          <p className="text-white/90 mb-6">
            Reach out today and let our team turn your vision into a beautiful celebration.
          </p>
          <Link
            href="https://wa.me/918816902541"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full sm:w-[260px] mx-auto bg-white text-[#b76e79] font-semibold px-6 py-3 rounded-full hover:bg-[#fdf7f8] hover:text-black transition"
          >
            <FaWhatsapp className="text-green-500 text-xl" />
            Contact Us on WhatsApp
          </Link>
        </div>
      </section>
    </main>
  );
}
