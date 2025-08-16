"use client";

import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaGlassCheers,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-12 pb-6 px-4 sm:px-6 lg:px-8">
      {/* Top Grid Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10 md:gap-y-14 text-center md:text-left">
        {/* Logo & Description */}
        <div>
          <div className="h-35 grid grid-rows-2 justify-center text-center">
            {/* Logo */}
            <Link
              href="/"
              className="flex flex-col items-center justify-center space-y-2"
            >
              {/* <Image
                src="/logo/logo12.jpg"
                width={560}
                height={540}
                alt="logo"
                className="h-36 w-[180px] object-contain mt-10 -mb-11 rounded-xl"
                priority
              /> */}
            <h1 className="text-3xl font-semibold text-pink-500 italic text-center mt-15">
                𝒪𝓃𝑒𝐶𝓁𝒾𝒸𝓀 𝐸𝓋𝑒𝓃𝓉𝓈
              </h1>
              <h3 className="text-xl font-semibold text-pink-500 italic text-center">
                +91-9990246224
              </h3>
            </Link>
          </div>
          <p className="text-base text-white leading-relaxed break-words">
            Bringing your vision to life with elegance and creativity. From
            intimate gatherings to grand weddings, we make every event magical.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:ml-6">
          <h3 className="text-xl font-bold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-base text-white">
            <li>
              <Link href="/" className="hover:underline hover:text-yellow-400">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:underline hover:text-yellow-400"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/gallery"
                className="hover:underline hover:text-yellow-400"
              >
                Gallery
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:underline hover:text-yellow-400"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-bold mb-3">Our Services</h3>
          <ul className="space-y-2 text-base text-white">
            <li>
              <Link href="/birthday-decoration">
                🎉{" "}
                <span className="hover:underline hover:text-yellow-400">
                  Birthday Decorations
                </span>
              </Link>
            </li>
            <li>
              <Link href="/engagement-decoration">
                💍{" "}
                <span className="hover:underline hover:text-yellow-400">
                  Engagement Decoration
                </span>
              </Link>
            </li>
            <li>
              <Link href="/baby-shower">
                👶{" "}
                <span className="hover:underline hover:text-yellow-400">
                  Baby Shower & Welcome
                </span>
              </Link>
            </li>
            <li>
              <Link href="/independence-decoration">
                🎊{" "}
                <span className="hover:underline hover:text-yellow-400">
                  Independence Day
                </span>
              </Link>
            </li>
            <li>
              <Link href="/haldi-decoration">
                📷{" "}
                <span className="hover:underline hover:text-yellow-400">
                  Haldi Decoration
                </span>
              </Link>
            </li>
            <li className="flex items-start gap-2 justify-center md:justify-start">
              <FaGlassCheers className="mt-1" />
              <Link href="/anniversary-decoration">
                <span className="hover:underline hover:text-yellow-400">
                  Anniversary Decoration
                </span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-3">Get In Touch</h3>
          <ul className="space-y-3 text-base text-white break-words">
            <li className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
              <FaPhoneAlt /> +91 9990246224
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
              <FaEnvelope /> enquiry@oneclickevents.info
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <FaMapMarkerAlt /> 17, P Ramaiah Layout Maragondanahalli, KR Puram Bengaluru, 560036 Karnataka India
            </li>
          </ul>
        </div>
      </div>

      {/* Social Media */}
      <div className="max-w-7xl mx-auto mt-10 md:mt-12 text-center md:text-left">
        <h3 className="text-xl font-bold mb-4">Follow Us</h3>
        <div className="flex justify-center md:justify-start gap-4 text-2xl mb-6 flex-wrap">
          <a
            href="#"
            className="hover:text-blue-400 transition-transform hover:scale-105"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="hover:text-pink-500 transition-transform hover:scale-105"
          >
            <FaInstagram />
          </a>
          <a
            href="#"
            className="hover:text-blue-700 transition-transform hover:scale-105"
          >
            <FaTwitter />
          </a>
          <a
            href="#"
            className="hover:text-blue-500 transition-transform hover:scale-105"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white pt-5 mt-8 max-w-7xl mx-auto text-center text-white/80 text-base flex flex-col md:flex-row md:justify-between gap-3">
        <p className="space-x-3">
          <Link href="/privacy-policy" className="hover:underline hover:text-yellow-400">
            Privacy Policy
          </Link>
          <span>|</span>
          <Link href="/terms-conditions" className="hover:underline hover:text-yellow-400">
            Terms & Conditions
          </Link>
          <span>|</span>
          <Link href="/cancellation" className="hover:underline hover:text-yellow-400">
            Cancellation
          </Link>
        </p>
        <p>
          © {new Date().getFullYear()} OneClick Events. Decoration with ❤️ in
          Haryana
        </p>
        <p>
          Designed by{" "}
          <Link
            href="https://webralecon.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-400 hover:underline"
          >
            Webralecon India Pvt. Ltd.
          </Link>
        </p>
      </div>

      {/* Fixed Call & WhatsApp Buttons */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
        <a
          href="https://wa.me/919990246224"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110"
          aria-label="WhatsApp"
        >
          <FaWhatsapp className="text-2xl" />
        </a>
        <a
          href="tel:+919990246224"
          className="bg-blue-500 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110"
          aria-label="Call Now"
        >
          <FaPhoneAlt className="text-2xl" />
        </a>
      </div>
    </footer>
  );
}
