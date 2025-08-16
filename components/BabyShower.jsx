'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const babyDecorations = [
  {
    title: "Welcome Baby Decoration",
    image: "/baby-shower/welcome.jpg",
  },
  {
    title: "Oh Baby Decoration",
    image: "/baby-shower/oh-baby.jpg",
  },
  {
    title: "Ring Theme Decoration",
    image: "/baby-shower/ring-decor.jpg",
  },
  {
    title: "Baby Shower Decoration",
    image: "/baby-shower/baby.jpeg",
  },
];

export default function BabyShowerDecorationsSection() {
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
    <section className="px-6 py-12 bg-white">
      {/* Section Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-[#e91e63]">Baby Shower Decoration</h2>
        <Link
          href="/baby-shower"
          className="text-[#e91e63] font-semibold hover:underline"
        >
          View More
        </Link>
      </div>

      {/* <h3 className="text-xl font-semibold text-[#e91e63] mb-4">
        Baby Shower Decorations
      </h3> */}

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                objectFit="cover"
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
  );
}
