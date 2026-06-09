import React from 'react';
import { Heart, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { logoImg } from '../data/galleryData';

export default function Footer() {
  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-dark text-white pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Gold top border element */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-gold to-primary"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info Column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-1 border border-gold/40">
                <img src={logoImg} alt="RKCT Logo" className="w-full h-full object-contain rounded-full" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg tracking-wide text-white">RKCT</h4>
                <p className="text-[10px] uppercase tracking-[0.15em] text-gold font-medium">Ramvati Kasana Trust</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm font-light leading-relaxed">
              Ramvati Kasana Charitable Trust is committed to rendering selfless humanitarian aid. We support rural healthcare, child education, women empowerment, and comprehensive community upliftment.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-white transition-all duration-300 shadow-md" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h3v-9h2.72l.42-3H12V6.5c0-.82.18-1 .85-1H15V2h-2.69C10.11 2 9 3.09 9 5.5V8z"/>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-white transition-all duration-300 shadow-md" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-display font-bold text-lg text-white mb-6 border-b border-white/10 pb-3 relative after:absolute after:bottom-0 after:left-0 after:w-12 after:h-[2px] after:bg-gold">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm font-light text-gray-400">
              <li>
                <a href="#about" className="hover:text-gold transition-colors duration-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>
                  About Our Trust
                </a>
              </li>
              <li>
                <a href="#founder" className="hover:text-gold transition-colors duration-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>
                  Founder Legacy
                </a>
              </li>
              <li>
                <a href="#chairman" className="hover:text-gold transition-colors duration-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>
                  Chairman's Message
                </a>
              </li>
              <li>
                <a href="#initiatives" className="hover:text-gold transition-colors duration-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>
                  Key Initiatives
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-gold transition-colors duration-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>
                  Photo Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="font-display font-bold text-lg text-white mb-6 border-b border-white/10 pb-3 relative after:absolute after:bottom-0 after:left-0 after:w-12 after:h-[2px] after:bg-gold">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm font-light text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>
                  Rajour Pilot College Campus,<br />
                  Kasana Complex, UP, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <a href="tel:+919999999999" className="hover:text-gold transition-colors">+91 98715 54060</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <a href="mailto:info@rkct.org" className="hover:text-gold transition-colors">info@rkct.org</a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="font-display font-bold text-lg text-white mb-6 border-b border-white/10 pb-3 relative after:absolute after:bottom-0 after:left-0 after:w-12 after:h-[2px] after:bg-gold">
              Our Newsletter
            </h4>
            <p className="text-gray-400 text-sm font-light mb-4 leading-relaxed">
              Stay updated with our latest healthcare campaigns, blanket drives, and public events.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <input
                type="email"
                placeholder="Enter email address"
                required
                className="w-full bg-white/5 border border-white/10 focus:border-gold rounded-lg px-4 py-2 text-sm text-white focus:outline-none placeholder-gray-500 transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-gold text-white py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-all duration-300 shadow-md text-sm cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Ramvati Kasana Charitable Trust. All Rights Reserved. | Designed with Compassion.
          </p>
          
          {/* Scroll to Top */}
          <a
            href="#"
            onClick={handleScrollTop}
            className="mt-4 md:mt-0 bg-white/5 hover:bg-gold text-gray-400 hover:text-white p-2.5 rounded-full transition-all duration-300 shadow-lg border border-white/5"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
