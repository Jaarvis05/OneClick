"use client";

import Image from "next/image";
import { FaQuoteRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Deepa Jain",
    image: "",
    quote:
      "Excellent service and very responsive team! They decorated my son's engagement ceremony with vibrant colors and creative floral designs. Guests couldn't stop complimenting the setup.",
  },
  {
    name: "Ankita Sharma",
    image: "",
    quote:
      "Truly magical! The balloon arch and birthday setup were picture-perfect. Very friendly team and professional execution. Thank you for making our day special.",
  },
  {
    name: "Kritika Verma",
    image: "",
    quote:
      "Loved the decor! The team was punctual and set up everything beautifully before time. Definitely hiring again for my anniversary!",
  },
  {
    name: "Nikhil Chauhan",
    image: "",
    quote:
      "From the color scheme to the finishing touches, everything was beyond expectations. They truly understand how to elevate a simple party into something grand!",
  },
  {
    name: "Priya Soni",
    image: "",
    quote:
      "Amazing decoration service! I had a theme in mind, and they executed it perfectly. My guests were impressed and so was I!",
  },
  {
    name: "Rajeev Mehta",
    image: "",
    quote:
      "Professional, quick, and creative! Their team added charm to our baby shower event. Highly recommended for event decoration needs.",
  },
];

// Helper: Get initials from name
const getInitials = (name) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

export default function Review() {
  return (
    <section className="bg-[#fff0f3] py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-pink-500 mb-12">
          Customer Testimonials
        </h2>

        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          modules={[Pagination, Autoplay]}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
          }}
        >
          {testimonials
            .filter((review) => review.name && review.quote)
            .map((review, idx) => (
              <SwiperSlide key={idx}>
                <div className="bg-white p-8 rounded-2xl shadow-md h-full flex flex-col items-start text-left hover:shadow-[#b76e79]/40 transition-shadow min-h-[340px] border border-[#f3dcdc]">
                  {/* Avatar */}
                  {review.image ? (
                    <Image
                      src={review.image}
                      alt={review.name}
                      width={90}
                      height={90}
                      className="rounded-full object-cover mb-4 border-2 border-[#b76e79]"
                    />
                  ) : (
                    <div className="w-[90px] h-[90px] flex items-center justify-center rounded-full bg-[#f8e4e8] text-pink-500 text-2xl font-bold mb-4 border-2 border-[#b76e79]">
                      {getInitials(review.name)}
                    </div>
                  )}

                  {/* Quote */}
                  <p className="text-gray-700 text-base mb-6 italic">
                    {review.quote}
                  </p>

                  <FaQuoteRight className="text-[#b76e79] text-2xl mb-4 self-end" />

                  {/* Name */}
                  <div>
                    <p className="font-semibold text-[#4b3b2a] uppercase tracking-wide">
                      {review.name}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </section>
  );
}
