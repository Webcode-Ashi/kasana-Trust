import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ isOpen, image, onClose, onPrev, onNext }) {
  // Listen for escape and arrow keys to navigate or close
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-6 lg:p-8"
        >
          {/* Close button outside */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all duration-200"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={onPrev}
            className="absolute left-4 z-40 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={onNext}
            className="absolute right-4 z-40 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Card container */}
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col lg:flex-row max-w-5xl w-full bg-navy-dark rounded-2xl overflow-hidden shadow-2xl border border-white/10"
          >
            {/* Image section */}
            <div className="flex-1 flex items-center justify-center bg-black/40 min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]">
              <img
                src={image.src}
                alt={image.title}
                className="max-h-[70vh] max-w-full object-contain p-2"
              />
            </div>

            {/* Description/Meta section */}
            <div className="w-full lg:w-[350px] p-6 sm:p-8 flex flex-col justify-between bg-navy-dark border-t lg:border-t-0 lg:border-l border-white/10 text-white">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider bg-gold/20 text-gold mb-4 uppercase">
                  {image.category}
                </span>
                <h3 className="font-display font-bold text-2xl mb-3 leading-snug">
                  {image.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed font-light">
                  {image.description || image.caption}
                </p>
              </div>

              {/* Bottom indicators */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                <span>Ramvati Kasana Trust</span>
                <span>RKCT Impact Archive</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
