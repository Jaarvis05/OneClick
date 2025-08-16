'use client';

import React, { useState } from 'react';

export default function ContactPage() {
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
      setResult('✅ Enquiry Submitted Successfully');
      event.target.reset();
    } else {
      console.error('Error', data);
      setResult('❌ Submission Failed. Try Again.');
    }
  }

  return (
    <div className="bg-[#fdfaf1] min-h-screen py-12 px-4 mt-1">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div className="bg-white border border-[#f3dcdc] rounded-2xl shadow-2xl p-6 md:p-10">
          <h2 className="text-3xl md:text-5xl font-bold text-pink-500 mb-4 text-center">
            Contact Us
          </h2>
          <p className="text-center text-gray-600 mb-8 text-base md:text-lg">
            Planning an event? Let's make it unforgettable together!
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="Ritika Sharma"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#b76e79]"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="you@example.com"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#b76e79]"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  placeholder="987654xxxx"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#b76e79]"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Tell us about your upcoming event..."
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#b76e79]"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-pink-500 hover:cursor-pointer hover:bg-pink-800 text-white text-lg font-semibold rounded-lg transition duration-300"
            >
              Send Message
            </button>

            {result && (
              <p className="text-center font-medium mt-4 text-green-600">{result}</p>
            )}
          </form>
        </div>

        {/* Map Sidebar */}
        <div className="bg-white border border-[#f3dcdc] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Visit Our Location</h2>
            <p className="text-gray-600">
              Our office is located in New Palam Vihar, Gurugram. Feel free to visit or reach out.
            </p>
          </div>
          <div className="w-full h-[300px] md:h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3891.9890640656636!2d77.63337767507141!3d13.016936087308307!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1720d6c46fdd%3A0x709c06b4f0497fc6!2sAl%20Arbi%20Residency%2C%2017%2C%203rd%20E-F%20Cross%20Rd%2C%20St%20Thomas%20Town%2C%20Ramaiah%20Layout%2C%20Kacharakanahalli%2C%20Bengaluru%2C%20Karnataka%20560043!5e0!3m2!1sen!2sin!4v1722589321021!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
