'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp, FaPhone } from 'react-icons/fa';

const IndependenceDecorations = [
  {
    title: 'Tricolor Balloon Arch',
    image: '/independence/img1.webp',
  },
  {
    title: 'Flag-Themed Stage Setup',
    image: '/independence/img2.jpeg',
  },
  {
    title: 'Freedom Wall Backdrop',
    image: '/independence/img3.jpg',
  },
  {
    title: 'Patriotic Floral Decor',
    image: '/independence/img4.webp',
  },
];

export default function IndependenceDecorationsSection() {
  return (
    <section className="px-6 py-12 bg-white">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-[#e91e63]">Independence Day Decoration</h2>
        <Link
          href="/independence-decoration"
          className="text-[#e91e63] font-semibold hover:underline"
        >
          View More
        </Link>
      </div>

      {/* <h3 className="text-xl font-semibold text-[#e91e63] mb-4">Independence Day Decorations</h3> */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                className="rounded-t-xl object-cover"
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
  );
}
