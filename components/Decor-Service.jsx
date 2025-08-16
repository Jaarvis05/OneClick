'use client';

import { FaBirthdayCake, FaHeart, FaBaby, FaStar } from 'react-icons/fa';

const services = [
  {
    title: 'Birthday Decoration',
    icon: <FaBirthdayCake className="text-[#b76e79] text-3xl" />,
    description:
      'Celebrate your special day with vibrant balloon setups, themed decor, and fun backdrops for unforgettable birthdays.',
  },
  {
    title: 'Anniversary Decoration',
    icon: <FaHeart className="text-[#b76e79] text-3xl" />,
    description:
      'Add sparkle to your anniversary with elegant lighting, roses, and romantic setups designed to impress.',
  },
  {
    title: 'Baby Shower Decoration',
    icon: <FaBaby className="text-[#b76e79] text-3xl" />,
    description:
      'Welcoming your little one? We offer pastel-themed baby showers, balloon arcs, and cute props for perfect memories.',
  },
  {
    title: 'Theme Party Decoration',
    icon: <FaStar className="text-[#b76e79] text-3xl" />,
    description:
      'From fairy tales to superheroes, our themed decorations transform your venue with props, banners, and immersive setups.',
  },
];

export default function DecorationServiceSection() {
  return (
    <section className="w-full px-4 py-12 bg-[#fff5f7]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[#f7d6d9] text-[#4b2c2c] rounded-3xl p-6 flex flex-col gap-4 shadow-xl border border-[#f1b5bd]"
          >
            <div>{service.icon}</div>
            <h3 className="text-lg font-semibold">{service.title}</h3>
            <p className="text-sm text-[#5c3a3a]/90">{service.description}</p>
            <a
              href="tel:+919990246224"
              className="mt-2 bg-[#ffe8e8] hover:bg-[#fcd8d8] text-[#4b2c2c] px-4 py-2 rounded-full font-medium text-center transition"
            >
              CALL NOW
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
