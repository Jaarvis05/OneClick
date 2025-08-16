"use client";

import React from "react";

export default function MSection() {
  return (
    <section className="py-12 px-4 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="p-6">
            <h2 className="text-2xl md:text-3xl font-bold text-pink-500 mb-2">
              Visit Our Location
            </h2>
            <p className="text-gray-600 mb-4">
              We are located at the heart of the city. Drop by or contact us
              through the map below.
            </p>
          </div>

          {/* Google Map */}
          <div className="w-full h-[300px] md:h-[450px]">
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
    </section>
  );
}
