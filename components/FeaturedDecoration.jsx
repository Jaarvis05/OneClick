"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function FeaturedDecorationsSection() {
  const cards = [
    {
      title: "Birthday Decoration",
      image: "/featured/birthday.jpg",
      slug: "birthday-decoration",
    },
    {
      title: "Anniversary Decoration",
      image: "/featured/anniversary.jpg",
      slug: "anniversary-decoration",
    },
    {
      title: "Baby Shower",
      image: "/featured/babyShower.jpg",
      slug: "baby-shower",
    },
    {
      title: "Independence-Day",
      image: "/featured/independence.jpg",
      slug: "independence-day",
    },
    {
      title: "Haldi Decoration",
      image: "/featured/haldi.jpg",
      slug: "haldi-decoration",
    },
    {
      title: "Engagement Decoration",
      image: "/featured/engagement.jpg",
      slug: "engagement-decoration",
    },
    {
      title: "Mehendi Decoration",
      image: "/featured/mehendi.jpg",
      slug: "mehendi-decoration",
    },
    {
      title: "Room Decoration",
      image: "/featured/first.jpg",
      slug: "room-decoration",
    },
  ];

  return (
    <section className="py-12 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[#e91e63]">
        Our Featured Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4 max-w-7xl mx-auto">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white border border-pink-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col"
          >
            <div className="relative w-full h-64">
              <Image
                src={card.image}
                alt={card.title}
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="p-5 flex flex-col items-center text-center">
              <h3 className="text-xl font-semibold text-[#e91e63] mb-4">
                {card.title}
              </h3>
              <Link
                href={`/${card.slug}`}
                className="bg-[#e91e63] hover:bg-[#a35a63] text-white px-6 py-2 rounded-full flex items-center justify-center gap-2 transition"
              >
                See More
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
