import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { logoImg } from '../data/galleryData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Founder Legacy', href: '#founder' },
    { name: 'Our Chairman', href: '#chairman' },
    { name: 'Initiatives', href: '#initiatives' },
    { name: 'Atal Awards', href: '#awards' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'glass-nav py-3 shadow-lg' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Info */}
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-0.5 border border-primary/20 shadow-md group-hover:scale-105 transition-transform duration-300">
              <img src={logoImg} alt="RKCT Logo" className="w-full h-full object-contain rounded-full" />
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-bold text-lg leading-tight tracking-wide transition-colors duration-300 ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}>
                RKCT
              </span>
              <span className={`text-[9px] uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                isScrolled ? 'text-gray-500' : 'text-gray-200'
              }`}>
                Ramvati Kasana Trust
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold tracking-wide hover:text-gold transition-colors duration-200 relative py-1 after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${
                  isScrolled ? 'text-text-dark' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}

            {/* Donate Action Button */}
            <a
              href="#donate"
              className="bg-gold text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-yellow-600 transition-all duration-300 hover:scale-[1.03] shadow-md flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              Donate Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md focus:outline-none ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu panel */}
      <div className={`lg:hidden fixed inset-0 top-[68px] bg-white z-40 transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="px-6 py-8 space-y-4 shadow-inner">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-semibold text-text-dark hover:text-primary border-b border-gray-100 pb-3 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4">
            <a
              href="#donate"
              onClick={() => setIsOpen(false)}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-navy-dark transition-all shadow-lg text-base"
            >
              <Heart className="w-5 h-5 fill-white" />
              Donate Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
