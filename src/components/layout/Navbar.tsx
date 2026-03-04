import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, Globe, Phone, MessageSquare } from 'lucide-react';
import { cn } from '../../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  {
    name: 'Destinations',
    path: '#',
    children: [
      { name: 'Malta', path: '/destinations/malta', code: 'mt' },
      { name: 'UK', path: '/destinations/uk', code: 'gb' },
      { name: 'Canada', path: '/destinations/canada', code: 'ca' },
      { name: 'Australia', path: '/destinations/australia', code: 'au' },
      { name: 'Europe', path: '/destinations/europe', code: 'eu' },
      { name: 'USA', path: '/destinations/usa', code: 'us' },
    ]
  },
  {
    name: 'Services',
    path: '#',
    children: [
      { name: 'All Services', path: '/services' },
      { name: 'Visa Assistance', path: '/visa-assistance' },
    ]
  },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <>
      <nav className={cn(
        "fixed top-0 left-0 w-full z-[100] transition-all duration-500",
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-sm py-2"
          : "bg-transparent py-4"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 bg-primary-deep rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <Globe className="text-white w-5 h-5" />
              </div>
              <span className={cn(
                "text-lg font-display font-bold tracking-tight transition-colors",
                scrolled ? "text-slate-900" : "text-slate-900"
              )}>
                Megamind<span className="text-primary-light">Overseas</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group px-1">
                  {link.children ? (
                    <button
                      className={cn(
                        "flex items-center space-x-1 px-4 py-2 rounded-full text-sm font-bold transition-all hover:bg-slate-50",
                        scrolled ? "text-slate-600" : "text-slate-600"
                      )}
                      onMouseEnter={() => setActiveDropdown(link.name)}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-50" />
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-bold transition-all relative",
                        location.pathname === link.path
                          ? "text-primary-deep bg-primary-light/10"
                          : "text-slate-600 hover:bg-slate-50"
                      )}
                    >
                      {link.name}
                    </Link>
                  )}

                  {/* Dropdown */}
                  {link.children && (
                    <AnimatePresence>
                      {activeDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          onMouseLeave={() => setActiveDropdown(null)}
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden py-3"
                        >
                          <div className="px-4 py-2 mb-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">{link.name}</span>
                          </div>
                          {link.children.map((child) => (
                            <Link
                              key={child.name}
                              to={child.path}
                              className="flex items-center space-x-3 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary-deep transition-colors"
                            >
                              {child.code && (
                                <img
                                  src={`https://flagcdn.com/w20/${child.code}.png`}
                                  alt=""
                                  className="w-4 h-auto rounded-[1px]"
                                  referrerPolicy="no-referrer"
                                />
                              )}
                              <span>{child.name}</span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}

              <div className="pl-4">
                <Link
                  to="/contact"
                  className="bg-primary-deep text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg hover:bg-primary-light transition-all transform hover:-translate-y-0.5"
                >
                  Apply Now
                </Link>
              </div>
            </div>

            {/* Mobile Toggle */}
            <div className="lg:hidden flex items-center space-x-4">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                  "p-2 rounded-lg",
                  scrolled ? "text-slate-700" : "text-slate-900"
                )}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Moved COMPLETELY outside <nav> */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[9999] lg:hidden bg-white flex flex-col"
            style={{ backgroundColor: '#ffffff' }}
          >
            {/* Mobile Menu Header */}
            <div className="px-4 py-4 flex justify-between items-center border-b border-slate-100 bg-white">
              <Link to="/" className="flex items-center space-x-3" onClick={() => setIsOpen(false)}>
                <div className="w-8 h-8 bg-primary-deep rounded-lg flex items-center justify-center shadow-md">
                  <Globe className="text-white w-4 h-4" />
                </div>
                <span className="text-lg font-display font-bold tracking-tight text-slate-900">
                  Megamind<span className="text-primary-light">Overseas</span>
                </span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-slate-900 hover:bg-slate-50 rounded-full transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Menu Content */}
            <div className="flex-1 overflow-y-auto bg-white">
              <div className="px-6 py-8 flex flex-col space-y-8">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 + 0.1 }}
                  >
                    {link.children ? (
                      <div className="space-y-4">
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                          {link.name}
                        </div>
                        <div className="grid grid-cols-1 gap-2 pl-2">
                          {link.children.map((child) => (
                            <Link
                              key={child.name}
                              to={child.path}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center space-x-3 py-2 text-lg font-medium text-slate-700 hover:text-primary-deep transition-colors"
                            >
                              {child.code && (
                                <img
                                  src={`https://flagcdn.com/w40/${child.code}.png`}
                                  alt=""
                                  className="w-6 h-auto rounded-sm"
                                  referrerPolicy="no-referrer"
                                />
                              )}
                              <span>{child.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className="text-xl font-display font-semibold text-slate-900 hover:text-primary-deep transition-colors"
                      >
                        {link.name}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile Menu Footer */}
            <div className="p-6 border-t border-slate-100 bg-slate-50">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-primary-deep text-white px-6 py-3.5 rounded-xl font-bold shadow-lg hover:bg-primary-light transition-all active:scale-[0.98]"
              >
                Apply Now
              </Link>
              <div className="mt-6 flex justify-center space-x-8">
                <a href="tel:+1234567890" className="text-slate-400 hover:text-primary-deep transition-colors">
                  <Phone className="w-6 h-6" />
                </a>
                <a href="https://wa.me/1234567890" className="text-slate-400 hover:text-primary-deep transition-colors">
                  <MessageSquare className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
