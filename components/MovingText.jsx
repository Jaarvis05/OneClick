"use client";

import React from "react";

export default function MovingText() {
  return (
    <div className="bg-[#fdfaf5] overflow-hidden w-full py-3 border-y border-[#e6dccb]">
      <div
        className="whitespace-nowrap text-pink-500 text-base md:text-lg font-medium inline-block animate-marquee"
        style={{ paddingLeft: "100%" }}
      >
        🎈 Get 10% Off on Your First Balloon Decoration! |{" "}
        <span>✨ Turning Dreams into Elegant Celebrations</span>
        <span>✨ Where Every Detail Tells a Beautiful Story</span>
        <span>✨ Unforgettable Decor for Unforgettable Days</span> • Call Now:
        +91 9990246224 🎈
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-marquee {
          animation: marquee 23s linear infinite;
        }
      `}</style>
    </div>
  );
}
