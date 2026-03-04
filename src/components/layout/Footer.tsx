import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-12 overflow-hidden relative">
      {/* Subtle Background Accent */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-light/5 rounded-full blur-[120px] -z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          {/* Brand & Mission */}
          <div className="lg:col-span-5 space-y-8">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
                <Globe className="text-black w-5 h-5" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight text-white">
                Megamind<span className="text-primary-light">Overseas</span>
              </span>
            </Link>
            <p className="text-white/50 text-lg leading-relaxed max-w-md font-light">
              We believe in education without borders. Our mission is to empower the next generation of global leaders through expert guidance and personalized support.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-8">Navigation</h4>
              <ul className="space-y-4">
                {['Home', 'About', 'Services', 'Blog', 'Contact'].map((item) => (
                  <li key={item}>
                    <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-white/60 hover:text-white transition-colors text-sm font-medium">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-8">Destinations</h4>
              <ul className="space-y-4">
                {['Malta', 'UK', 'Canada', 'Australia', 'USA'].map((item) => (
                  <li key={item}>
                    <Link to={`/destinations/${item.toLowerCase()}`} className="text-white/60 hover:text-white transition-colors text-sm font-medium">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-8">Contact</h4>
              <ul className="space-y-6">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-primary-light mt-1 shrink-0" />
                  <span className="text-white/60 text-sm font-medium leading-relaxed">123 Global Education Tower, New Delhi, India</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-primary-light shrink-0" />
                  <span className="text-white/60 text-sm font-medium">+91 98765 43210</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-primary-light shrink-0" />
                  <span className="text-white/60 text-sm font-medium">info@megamindoverseas.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            © {new Date().getFullYear()} Megamind Overseas. Crafted for Excellence.
          </div>
          <div className="flex space-x-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
