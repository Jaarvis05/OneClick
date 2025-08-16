'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import { useState } from 'react';

const birthdayDecorations = [
  {
    title: "Dinosaur Decoration",
    image: "/birthday/dino-theme.webp",
  },
  {
    title: "Roof Birthday Decoration",
    image: "/birthday/roof-theme.jpg",
  },
  {
    title: "Birthday Decor For Baby",
    image: "/birthday/adult-theme.jpg",
  },
  {
    title: "Car Decoration",
    image: "/birthday/car.jpeg",
  },
];

export default function BirthdayDecorationsSection() {
  const [activeCard, setActiveCard] = useState(null);

  const handleImageClick = (index) => {
    setActiveCard((prev) => (prev === index ? null : index));
  };

  return (
    <section className="px-6 py-12 bg-[#fdf7f8]">
      {/* Section Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-[#e91e63]">Birthday Decoration</h2>
        <Link
          href="/birthday-decoration"
          className="text-[#e91e63] font-semibold hover:underline"
        >
          View More
        </Link>
      </div>

      {/* <h3 className="text-xl font-semibold text-[#e91e63] mb-4">
        Birthday Decorations
      </h3> */}

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                objectFit="cover"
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
  );
}
