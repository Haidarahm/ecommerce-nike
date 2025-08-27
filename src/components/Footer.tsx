import Link from "next/link";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  const footerSections = [
    {
      title: "Products",
      links: [
        { name: "Shoes", href: "/shoes" },
        { name: "Clothing", href: "/clothing" },
        { name: "Accessories", href: "/accessories" },
        { name: "Sports", href: "/sports" },
        { name: "New Arrivals", href: "/new-arrivals" },
        { name: "Sale", href: "/sale" },
      ],
    },
    {
      title: "Sports",
      links: [
        { name: "Running", href: "/running" },
        { name: "Basketball", href: "/basketball" },
        { name: "Soccer", href: "/soccer" },
        { name: "Training", href: "/training" },
        { name: "Golf", href: "/golf" },
        { name: "Tennis", href: "/tennis" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Help", href: "/help" },
        { name: "Contact Us", href: "/contact" },
        { name: "Returns", href: "/returns" },
        { name: "Order Status", href: "/order-status" },
        { name: "Size Guide", href: "/size-guide" },
        { name: "Store Locator", href: "/store-locator" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Nike", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "News", href: "/news" },
        { name: "Sustainability", href: "/sustainability" },
        { name: "Investors", href: "/investors" },
        { name: "Press", href: "/press" },
      ],
    },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/nike" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/nike" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/nike" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com/nike" },
  ];

  return (
    <footer className="bg-black text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo and description */}
          <div className="lg:col-span-1">
            <div className="text-3xl font-bold mb-4">NIKE</div>
            <p className="text-gray-400 text-sm mb-6">
              Just Do It. The world's leading athletic footwear, apparel, and
              equipment company.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-center text-gray-400 text-sm">
                <Mail className="h-4 w-4 mr-2" />
                <span>support@nike.com</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <Phone className="h-4 w-4 mr-2" />
                <span>1-800-344-6453</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <MapPin className="h-4 w-4 mr-2" />
                <span>Beaverton, OR</span>
              </div>
            </div>
          </div>

          {/* Footer sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter signup */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-4">Stay in the Loop</h3>
            <p className="text-gray-400 text-sm mb-4">
              Get early access to new releases, exclusive offers, and athlete
              stories.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
              />
              <button className="px-6 py-2 bg-white text-black font-semibold rounded-r-lg hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social media and bottom links */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social media */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            {/* Bottom links */}
            <div className="flex flex-wrap justify-center space-x-6 text-sm text-gray-400">
              <Link
                href="/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="hover:text-white transition-colors"
              >
                Cookie Settings
              </Link>
              <Link
                href="/accessibility"
                className="hover:text-white transition-colors"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Nike, Inc. All rights reserved. Nike and the Swoosh design
            are registered trademarks of Nike, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
