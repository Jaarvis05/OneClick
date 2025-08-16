'use client';

import React from 'react';

export default function WhyChooseUs() {
  return (
    <section
      className="relative bg-fixed bg-center bg-cover text-white"
      style={{
        backgroundImage: "url('/logo/bg-choose.avif')", // Replace with your image path
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="bg-black/50 py-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-pink-500">
            Why Choose Us
          </h2>
          <p className="text-lg md:text-xl mb-12 text-white">
            At OneClick Events, we craft unforgettable experiences with elegance, creativity, and professionalism.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: 'Experienced Team',
                desc: 'Our expert decorators bring years of experience to every occasion.',
              },
              {
                title: 'Custom Themes',
                desc: 'We design personalized themes that match your vision perfectly.',
              },
              {
                title: 'Timely Execution',
                desc: 'Punctuality and perfection are at the heart of our service.',
              },
              {
                title: 'Affordable Packages',
                desc: 'Get premium decoration without compromising your budget.',
              },
              {
                title: 'One-Stop Solution',
                desc: 'From planning to execution, we handle it all seamlessly.',
              },
              {
                title: 'Customer Satisfaction',
                desc: 'Happy clients are our top priority. We go the extra mile.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white/10 border border-white/20 rounded-xl p-6 backdrop-blur-md shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <h3 className="text-xl font-semibold mb-2 text-[#ffd5d5]">
                  {item.title}
                </h3>
                <p className="text-sm text-white">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
