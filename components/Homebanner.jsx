'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import Image from 'next/image';
import Link from 'next/link';

const banners = [
  {
    image: '/Homebanner/img1.jpg',
    title: 'Celebrate Every Occasion with Elegance',
    subtitle: 'Book now and enjoy stunning decor with a personal touch!',
    buttonText: 'Book Now',
    offer: '10% OFF on First Booking',
    link: '/contact',
  },
  {
    image: '/Homebanner/img2.jpg',
    title: 'Anniversary, Birthdays, Engagement & More',
    subtitle: 'Crafting unforgettable memories for your big day.',
    buttonText: 'View Our Work',
    offer: 'Limited Time Offer: Save 10%',
    link: '/gallery',
  },
  {
    image: '/Homebanner/img3.jpg',
    title: 'Trusted Event Partner in Bangalore',
    subtitle: 'From concept to celebration, we handle it all!',
    buttonText: 'Let’s Plan Together',
    offer: 'Early Bird Offer: 10% OFF',
    link: 'https://wa.me/919990246224',
  },
];

export default function HomeBannerCarousel() {
  return (
    <section className="relative w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
        className="w-full h-[85vh] md:h-[90vh]"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <Image
                src={banner.image}
                alt={banner.title}
                layout="fill"
                objectFit="cover"
                priority
                className="z-0"
              />
              <div className="absolute inset-0 bg-black/50 z-10 flex flex-col items-center justify-center text-center px-4">
                <span className="bg-yellow-400 text-black font-bold text-sm px-4 py-1 rounded-full mb-4 animate-bounce shadow-lg">
                  🎉 {banner.offer}
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-pink-500 drop-shadow-lg">
                  {banner.title}
                </h2>
                <p className="text-lg md:text-2xl text-white/90 mb-6 max-w-2xl">
                  {banner.subtitle}
                </p>
                <Link
                  href={banner.link}
                  className="bg-[#e91e63] text-white font-semibold px-6 py-3 rounded-full hover:bg-white hover:text-[#e91e63] transition-all duration-300 shadow-md"
                >
                  {banner.buttonText}
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
