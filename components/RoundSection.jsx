'use client';

import Image from 'next/image';

const categories = [
  { label: 'Birthday-Decoration', src: '/category/birthday.avif' },
  { label: 'Anniversary-Decoration', src: '/category/anniversary.jpg' },
  { label: 'Baby Shower-Decoration', src: '/category/babyShower.webp' },
  { label: 'Haldi - Decoration', src: '/category/haldi.jpg' },
  { label: 'Mehendi-Decoration', src: '/category/mehendi.jpg' },
  { label: 'Engagement-Decoration', src: '/category/engagement.jpg' },
  { label: 'Temple-Decoration', src: '/category/temple.jpg' },
  { label: 'Banquet Hall-Decoration', src: '/category/banquet.jpeg' },
  { label: 'Get Together-Decoration', src: '/category/get-together.jpg' },
];

export default function CategoryGridSection() {
  return (
    <section className="w-full px-4 py-6 mt-4 md:mt-10">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-9 gap-3 justify-items-center -ml-2 md:ml-0">
        {categories.map((cat, index) => (
          <div key={index} className="text-center w-24 sm:w-28">
            <div className="w-28 h-28 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-gray-100 shadow-md">
              <Image
                src={cat.src}
                alt={cat.label}
                width={112}
                height={112}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm mt-2 font-medium text-gray-700">{cat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
