'use client';

import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#fff4f6] text-gray-800 py-12 px-6 md:px-16">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-[#f5d0d7]">
        <h1 className="text-3xl font-bold text-[#b76e79] mb-6 text-center">
          Privacy Policy
        </h1>

        <p className="mb-4">
          At <strong>OneClick Events</strong>, we are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your personal information.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">1. Information We Collect</h2>
        <ul className="list-disc ml-6 mb-4">
          <li>Your name, email, phone number, and event details when you contact us.</li>
          <li>Data collected via quote forms, contact forms, or chat.</li>
          <li>Technical information like IP address, browser type, etc., for analytics.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">2. How We Use Your Information</h2>
        <ul className="list-disc ml-6 mb-4">
          <li>To communicate with you about your event needs.</li>
          <li>To provide quotes and service details.</li>
          <li>To improve our website and user experience.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">3. Data Protection</h2>
        <p className="mb-4">
          We take necessary security measures to protect your data. However, no transmission over the internet is 100% secure.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">4. Third-Party Services</h2>
        <p className="mb-4">
          We may use third-party tools like Google Analytics or WhatsApp links. They may collect limited user data as per their policies.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">5. Your Consent</h2>
        <p className="mb-4">
          By using our site and submitting your information, you consent to our privacy policy.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">6. Contact Us</h2>
        <p className="mb-4">
          If you have any questions or concerns about our privacy practices, please reach out at:
          <br />
          <strong>Email:</strong> enquiry@oneclickevents.info <br />
          <strong>Phone:</strong> +91-9990246224
        </p>

        <p className="text-sm text-gray-500 mt-6 text-center">
          Last Updated: July 2025
        </p>
      </div>
    </div>
  );
}
