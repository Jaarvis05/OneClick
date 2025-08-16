'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaPhoneAlt } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';

export default function QuotationForm() {
  const [result, setResult] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append('access_key', '8b93c0a4-2bac-437b-85bb-be4397c78bf9');

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: json,
    });

    const data = await response.json();
    if (data.success) {
      setResult('Thank you! We’ll get back to you shortly 🎉');
      event.target.reset();
    } else {
      console.error('Error', data);
      setResult(`❌ ${data.message}`);
    }
  }

  return (
    <>
      {/* Quote Form */}
      <section className="py-16 px-4 md:px-10 bg-[#fff4f6]">
        <div className="text-center mb-8">
          <h2 className="text-xl md:text-4xl font-bold text-pink-500">Plan Your Event</h2>
        </div>
        <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          {/* Left Panel */}
          <div className="md:w-1/3 bg-black text-white p-8 flex flex-col justify-center">
            <h3 className="text-3xl font-bold mb-2">Book Your Event</h3>
            <p className="text-sm font-medium text-pink-100">
              Share your requirements and we’ll make your occasion unforgettable!
            </p>
          </div>

          {/* Form */}
          <div className="md:w-2/3 p-6 md:p-10 bg-white">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1 text-gray-700">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="Your Name"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1 text-gray-700">
                  Phone <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1 text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </div>

              <div>
                <label htmlFor="event_type" className="block text-sm font-medium mb-1 text-gray-700">
                  Event Type
                </label>
                <select
                  name="event_type"
                  id="event_type"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                >
                  <option>Birthday</option>
                  <option>Engagement</option>
                  <option>Anniversary</option>
                  <option>Corporate Event</option>
                  <option>Independence Day Event</option>
                  <option>Haldi Event</option>
                  <option>Mehendi Event</option>
                  <option>Baby Shower Event</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="message" className="block text-sm font-medium mb-1 text-gray-700">
                  Message / Requirements
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows="4"
                  placeholder="Tell us more about your event..."
                  className="w-full border border-gray-300 rounded px-3 py-2"
                ></textarea>
              </div>

              <div className="md:col-span-2 text-center pt-4">
                <button
                  type="submit"
                  className="bg-[#b76e79] text-white font-medium px-8 py-2 rounded-md hover:bg-[#a25c67] transition"
                >
                  Submit
                </button>
                {result && (
                  <p className="mt-3 text-sm text-green-700 font-medium">{result}</p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
