import { Link } from 'react-router-dom';
import { Sparkles, Instagram, Facebook, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-midnight/50 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="h-6 w-6 text-platinum" strokeWidth={1.5} />
              <span className="text-xl font-montserrat font-bold text-platinum">
                Santana's Detailing
              </span>
            </div>
            <p className="text-off-white/70 text-sm leading-relaxed">
              Premier mobile car detailing service in Los Angeles. We bring professional detailing to your doorstep.
            </p>
          </div>

          <div>
            <h3 className="text-platinum font-montserrat font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-off-white/70 hover:text-platinum transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-off-white/70 hover:text-platinum transition-colors text-sm">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-off-white/70 hover:text-platinum transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-off-white/70 hover:text-platinum transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-platinum font-montserrat font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <a
                href="#"
                className="text-off-white/70 hover:text-platinum transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="text-off-white/70 hover:text-platinum transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} strokeWidth={1.5} />
              </a>
              <a
                href="mailto:contact@santanasdetailing.com"
                className="text-off-white/70 hover:text-platinum transition-colors"
                aria-label="Email"
              >
                <Mail size={20} strokeWidth={1.5} />
              </a>
            </div>
            <div className="space-y-2 text-sm text-off-white/70">
              <div className="flex items-center space-x-2">
                <Phone size={16} strokeWidth={1.5} />
                <span>(323) 555-0123</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-off-white/50 text-sm">
          <p>&copy; {currentYear} Santana's Detailing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
