"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes, FaWhatsapp } from "react-icons/fa";
import { ChevronDown } from "lucide-react";
import MarqueeText from "./MovingText";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [decorOpen, setDecorOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const decorations = [
    { label: "Birthday Decoration", href: "/birthday-decoration" },
    { label: "Anniversary Decoration", href: "/anniversary-decoration" },
    { label: "Baby Shower Decoration", href: "/baby-shower" },
    { label: "First Night Room Decoration", href: "/room-decoration" },
    { label: "Haldi Decoration", href: "/haldi-decoration" },
    { label: "Engagement Decoration", href: "/engagement-decoration" },
    { label: "Mehendi Decoration", href: "/mehendi-decoration" },
    { label: "Independence Day Decoration", href: "/independence-decoration" },
  ];

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Decorations", hasDropdown: true },
    { label: "Gallery", href: "/gallery" },
    { label: "Get-Quote", href: "/get-quote" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <>
      <div>
        <MarqueeText />
      </div>

      <header className="bg-white text-[#4b3b2a] shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo and Phone */}
          <div className="h-44 flex flex-col items-center justify-center text-center">
            <Link href="/" className="flex flex-col items-center">
              {/* <Image
                src="/logo/logo12.jpg"
                width={760}
                height={640}
                alt="logo"
                className="w-[220px] h-[180px] object-contain rounded-xl"
                priority
              /> */}
              <h1 className="text-3xl font-semibold text-pink-500 italic text-center">
                𝒪𝓃𝑒𝐶𝓁𝒾𝒸𝓀 𝐸𝓋𝑒𝓃𝓉𝓈
              </h1>
              <h3 className="text-xl font-semibold text-pink-500 italic text-center">
                +91-9990246224
              </h3>
            </Link>
            {/* <h1 className="text-lg font-semibold text-black mt-1">
              +91-9990246224
            </h1> */}
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-base lg:text-lg font-medium relative">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                {!item.hasDropdown ? (
                  <Link
                    href={item.href}
                    className="hover:text-[#e91e63] transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <button className="flex items-center gap-1 hover:text-[#e91e63] transition-colors duration-200">
                      {item.label}
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                    </button>

                    {/* Dropdown */}
                    <div className="absolute left-0 top-full bg-white border border-gray-200 rounded-xl shadow-2xl z-50 w-56 py-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                      {decorations.map((decor) => (
                        <Link
                          key={decor.label}
                          href={decor.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#fdf7f8] hover:text-[#e91e63]"
                        >
                          {decor.label}
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}

            {/* Book Now Button */}
            <a
              href="https://wa.me/919990246224?text=Hi%2C%20I%20am%20interested%20in%20booking%20your%20event%20decoration%20services.%20Please%20share%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-[#1ebc58] transition"
            >
              <FaWhatsapp className="text-xl" />
              Book Now
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-2xl text-[#bfa35a] focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="md:hidden bg-[#fdfaf5] border-t border-[#e9e4d9] w-full">
            <nav className="flex flex-col p-5 space-y-4 text-base font-medium">
              {menuItems.map((item) =>
                item.hasDropdown ? (
                  <div key={item.label}>
                    <button
                      onClick={() => setDecorOpen(!decorOpen)}
                      className="flex items-center justify-between w-full text-left text-[#4b3b2a] hover:text-[#bfa35a]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          decorOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {decorOpen && (
                      <div className="mt-2 ml-4 space-y-2">
                        {decorations.map((decor) => (
                          <Link
                            key={decor.label}
                            href={decor.href}
                            className="block text-[#4b3b2a] hover:text-[#bfa35a]"
                            onClick={() => setMenuOpen(false)}
                          >
                            {decor.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-[#4b3b2a] hover:text-[#bfa35a]"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              )}

              {/* Book Now Button for Mobile */}
              <a
                href="https://wa.me/919990246224?text=Hi%2C%20I%20am%20interested%20in%20booking%20your%20event%20decoration%20services.%20Please%20share%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-full hover:bg-[#1ebc58] transition"
              >
                <FaWhatsapp className="text-xl" />
                Book Now
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
