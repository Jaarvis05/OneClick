'use client';

import Image from 'next/image';

const galleryImages = [
  '/gallery/img1.jpeg',
  '/gallery/img2.webp',
  '/gallery/img3.jpg',
  '/gallery/img4.jpeg',
  '/gallery/img5.webp',
  '/gallery/img6.jpg',
  '/gallery/img7.jpg',
  '/gallery/img8.jpg',
  '/gallery/img9.jpg',
  '/gallery/img10.jpg',
  '/gallery/img11.jpg',
  '/gallery/img12.jpg',
  '/gallery/img13.jpg',
  '/gallery/img14.jpg',
  '/gallery/img15.jpg',
  '/gallery/img16.jpg',
  '/gallery/img17.jpg',
  '/gallery/img18.jpg',
  '/gallery/img19.jpg',
  '/gallery/img20.jpg',
  '/gallery/img21.jpg',
  '/gallery/img22.jpg',
  '/gallery/img23.jpg',
  '/gallery/img24.jpg',
  '/gallery/img25.jpg',
  '/gallery/img26.jpg',
  '/gallery/img27.jpg',
  '/gallery/img28.jpg',
];

export default function Gallery() {
  return (
    <section className="bg-[#fff4f6] py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {galleryImages.map((src, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-xl shadow-lg border border-[#f3dcdc]"
            >
              <Image
                src={src}
                alt={`Divya Event ${index + 1}`}
                width={400}
                height={300}
                className="object-cover w-full h-60 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
