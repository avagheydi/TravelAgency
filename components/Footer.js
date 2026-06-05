import Link from "next/link";
import { HiGlobeAlt } from "react-icons/hi2";
import { HiPhone, HiMail, HiLocationMarker } from "react-icons/hi";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <HiGlobeAlt className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-white">Avva Travel</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your trusted partner for unforgettable travel experiences. Explore
              the world with confidence and comfort.
            </p>
            <div className="flex gap-4 mt-6">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary flex items-center justify-center transition-colors duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/tours", label: "Tours" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Top Destinations</h3>
            <ul className="space-y-3 text-sm">
              {[
                "Bali, Indonesia",
                "Swiss Alps",
                "Tokyo, Japan",
                "Santorini, Greece",
                "Maldives",
              ].map((dest) => (
                <li key={dest}>
                  <Link
                    href="/tours"
                    className="hover:text-primary transition-colors duration-200"
                  >
                    {dest}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <HiLocationMarker className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>123 Travel Street, NY 10001, USA</span>
              </li>
              <li className="flex items-center gap-3">
                <HiPhone className="w-5 h-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <HiMail className="w-5 h-5 text-primary shrink-0" />
                <span>info@avvatravel.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Avva Travel Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
