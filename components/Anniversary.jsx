'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import Link from 'next/link';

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
];

export default function AnniversayDecorationsSection() {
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
    <section className="px-6 py-12 bg-[#fdf7f8]">
      {/* Heading and CTA */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-[#e91e63]">
          Anniversary Decoration
        </h2>
        <Link
          href="/anniversary-decoration"
          className="text-[#e91e63] font-semibold hover:underline"
        >
          View More
        </Link>
      </div>

      {/* <h3 className="text-xl font-semibold text-[#e91e63] mb-4">
        Anniversary Decorations
      </h3> */}

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                objectFit="cover"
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
  );
}
