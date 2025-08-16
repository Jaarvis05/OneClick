'use client';

import { useState } from 'react';
import Image from 'next/image';

const faqs = [
  {
    question: 'What does balloon decoration entail?',
    answer:
      'Balloon decoration includes designing arches, backdrops, table centerpieces, and themed balloon setups tailored to your event’s style.',
  },
  {
    question: 'Which types of events can benefit from balloon decoration?',
    answer:
      'Balloon decoration enhances birthdays, anniversaries, baby showers, corporate events, grand openings, and more!',
  },
  {
    question: 'Can I customize the colors and designs of balloons?',
    answer:
      'Yes! We offer full customization of balloon colors, shapes, and themes to match your event perfectly.',
  },
  {
    question: 'How far in advance should I book decoration services?',
    answer:
      'We recommend booking at least 1 to 2 weeks in advance to ensure availability and custom preparation.',
  },
  {
    question: 'Are balloon decorations suitable for outdoor events?',
    answer:
      'Absolutely! We use durable materials and secure setups to ensure balloon decorations last during outdoor events.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-4 bg-[#fff0f3]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Image */}
        <div>
          <Image
            src="/logo/faq.jpg" 
            alt="Balloon Decoration FAQ"
            width={600}
            height={500}
            className="rounded-2xl shadow-lg object-cover"
          />
        </div>

        {/* Right FAQ */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-pink-500 mb-6">Frequently Asked Questions</h2>
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-[#b76e79] pb-4">
              <button
                className="flex justify-between w-full text-left text-lg font-semibold text-[#4b2e2e]"
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                <span>{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <p className="mt-3 text-gray-700 text-base transition-all duration-300">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
