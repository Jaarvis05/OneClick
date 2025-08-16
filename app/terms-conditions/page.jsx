'use client';

import React from 'react';

export default function TermsConditions() {
  return (
    <div className="bg-[#fff4f6] text-gray-800 py-12 px-6 md:px-16">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-[#f5d0d7]">
        <h1 className="text-3xl font-bold text-[#b76e79] mb-6 text-center">
          Terms & Conditions
        </h1>

        <p className="mb-4">
          These Terms and Conditions ("Terms") govern your use of OneClick Events' services and website. By accessing or using our services, you agree to be bound by these Terms.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">1. Booking & Payments</h2>
        <ul className="list-disc ml-6 mb-4">
          <li>All bookings must be confirmed in writing or through our official platforms.</li>
          <li>Advance payment is required to secure your event date.</li>
          <li>Full payment must be completed before the event date unless agreed otherwise.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">2. Cancellation Policy</h2>
        <ul className="list-disc ml-6 mb-4">
          <li>Cancellations made 7 days before the event will receive a 50% refund.</li>
          <li>No refund for cancellations within 48 hours of the event.</li>
          <li>All cancellations must be made in writing via email or WhatsApp.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">3. Changes to Bookings</h2>
        <p className="mb-4">
          We accommodate changes to event details subject to availability. Additional charges may apply for upgraded services or last-minute changes.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">4. Service Responsibility</h2>
        <p className="mb-4">
          OneClick Events is responsible for delivering the agreed decoration services. We are not liable for delays or failures caused by unforeseen circumstances (e.g., weather, venue access issues).
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">5. Client Responsibilities</h2>
        <p className="mb-4">
          Clients must ensure the venue is accessible and confirm setup permissions. Any delay due to incomplete information or venue restrictions is not our responsibility.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">6. Intellectual Property</h2>
        <p className="mb-4">
          All designs, photos, and content on our website are the property of OneClick Events and may not be copied or reused without permission.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">7. Modifications to Terms</h2>
        <p className="mb-4">
          OneClick Events reserves the right to update these Terms at any time. Continued use of our services implies acceptance of the updated terms.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">8. Contact Information</h2>
        <p className="mb-4">
          If you have any questions about our Terms & Conditions, contact us at:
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
