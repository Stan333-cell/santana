import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-obsidian/80 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-platinum" strokeWidth={1.5} />
            <span className="text-2xl font-montserrat font-bold text-platinum">
              Santana's Detailing
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-off-white hover:text-platinum transition-colors duration-300 text-sm font-medium tracking-wide"
              >
                {link.name}
              </Link>
            ))}
            <button className="relative px-6 py-2.5 bg-gradient-to-r from-platinum/10 to-midnight/10 rounded border border-transparent hover:border-platinum/50 transition-all duration-300 overflow-hidden group">
              <span className="relative z-10 text-platinum font-medium text-sm">
                Book Now
              </span>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-platinum hover:text-off-white transition-colors"
          >
            {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-midnight/95 backdrop-blur-lg border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-off-white hover:text-platinum transition-colors duration-300 text-lg font-medium py-2"
                >
                  {link.name}
                </Link>
              ))}
              <button className="w-full px-6 py-3 bg-gradient-to-r from-platinum/10 to-midnight/10 rounded border border-platinum/30 hover:border-platinum/50 transition-all duration-300">
                <span className="text-platinum font-medium">Book Now</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
