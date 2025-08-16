'use client';

import React from 'react';

export default function CancellationPolicy() {
  return (
    <div className="bg-[#fff4f6] text-gray-800 py-12 px-6 md:px-16">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-[#f5d0d7]">
        <h1 className="text-3xl font-bold text-[#b76e79] mb-6 text-center">
          Cancellation & Refund Policy
        </h1>

        <p className="mb-4">
          At OneClick Events, we understand that plans can change. Our cancellation policy is designed to be transparent and fair to both parties.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">1. Cancellation Requests</h2>
        <ul className="list-disc ml-6 mb-4">
          <li>Cancellations must be submitted in writing via email or WhatsApp.</li>
          <li>The date of cancellation is the date on which we receive your request.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">2. Refund Eligibility</h2>
        <ul className="list-disc ml-6 mb-4">
          <li><strong>More than 7 days before the event:</strong> 50% refund of the total advance paid.</li>
          <li><strong>Within 3–7 days of the event:</strong> 25% refund of the advance.</li>
          <li><strong>Less than 3 days before the event:</strong> No refund.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">3. Non-Refundable Charges</h2>
        <p className="mb-4">
          Certain services or custom orders may carry non-refundable charges, which will be communicated at the time of booking.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">4. Rescheduling</h2>
        <p className="mb-4">
          If you wish to reschedule your event, we will do our best to accommodate your new date based on availability. A rescheduling fee may apply.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">5. Force Majeure</h2>
        <p className="mb-4">
          No refunds will be issued for cancellations due to circumstances beyond our control such as natural disasters, government restrictions, or acts of God.
        </p>

        <h2 className="text-xl font-semibold text-[#b76e79] mt-6 mb-2">6. Contact for Cancellation</h2>
        <p className="mb-4">
          For all cancellation or rescheduling requests, please contact:
          <br />
          <strong>Email:</strong> enquiry@oneclickevents.info
          <br />
          <strong>Phone:</strong> +91-9990246224
        </p>

        <p className="text-sm text-gray-500 mt-6 text-center">
          Last Updated: July 2025
        </p>
      </div>
    </div>
  );
}
