import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Heart, 
  ArrowRight, 
  Award, 
  BookOpen, 
  Stethoscope, 
  Sparkles, 
  Smile, 
  Shield, 
  Users, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar,
  Gift,
  CheckCircle,
  Volume2,
  Compass
} from 'lucide-react';

// Import data
import { 
  galleryImages, 
  founderImages, 
  chairmanImages, 
  testimonials, 
  galleryCategories 
} from './data/galleryData';

// Import components
import Navbar from './components/Navbar';
import Lightbox from './components/Lightbox';
import ImpactCounters from './components/ImpactCounters';
import ParticleCanvas from './components/ParticleCanvas';
import Footer from './components/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeGalleryFilter, setActiveGalleryFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(-1);
  const [activeHeroBgIndex, setActiveHeroBgIndex] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // References for GSAP animations
  const appRef = useRef(null);
  const heroTextRef = useRef(null);

  // Background images for Hero slideshow
  const heroBackgrounds = [
    galleryImages.find(img => img.id === 'hc-camp-1')?.src || chairmanImages[2].src,
    galleryImages.find(img => img.id === 'edu-college')?.src || founderImages[1].src,
    galleryImages.find(img => img.id === 'ev-temple')?.src || chairmanImages[1].src,
    galleryImages.find(img => img.id === 'aw-atal-show')?.src || galleryImages[0].src
  ];

  // Auto-rotating backgrounds for hero section
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroBgIndex((prev) => (prev + 1) % heroBackgrounds.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroBackgrounds.length]);

  // Auto-rotating testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  // GSAP Animations trigger on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero headline characters animation
      gsap.fromTo(
        '.hero-title span',
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out', delay: 0.3 }
      );

      gsap.fromTo(
        '.hero-subtitle',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 1 }
      );

      gsap.fromTo(
        '.hero-cta',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 1.2 }
      );

      // Scroll reveal for sections
      const sections = gsap.utils.toArray('.reveal-section');
      sections.forEach((section) => {
        gsap.fromTo(
          section.querySelectorAll('.reveal-element'),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        );
      });

      // Parallax effect on hero background
      gsap.to('.hero-parallax-bg', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Floating items animation
      gsap.to('.floating-card', {
        y: -10,
        duration: 2,
        ease: 'power1.easeInOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.2
      });

    }, appRef);

    return () => ctx.revert();
  }, []);

  // Gallery handlers
  const filteredGallery = activeGalleryFilter === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeGalleryFilter);

  const openLightbox = (image) => {
    const idx = galleryImages.findIndex(img => img.id === image.id);
    setSelectedImage(image);
    setCurrentImageIndex(idx);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    setCurrentImageIndex(-1);
  };

  const nextImage = () => {
    const nextIdx = (currentImageIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIdx]);
    setCurrentImageIndex(nextIdx);
  };

  const prevImage = () => {
    const prevIdx = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedImage(galleryImages[prevIdx]);
    setCurrentImageIndex(prevIdx);
  };

  // Form submission handler
  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your inquiry has been received. Our team will contact you shortly.');
    e.target.reset();
  };

  return (
    <div ref={appRef} className="bg-white text-text-dark selection:bg-gold selection:text-white">
      {/* Navigation Header */}
      <Navbar />

      {/* SECTION 1: FULLSCREEN CINEMATIC HERO */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Cinematic Slide Backgrounds */}
        <div className="absolute inset-0 z-0 hero-parallax-bg">
          {heroBackgrounds.map((bg, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                activeHeroBgIndex === idx ? 'opacity-40 scale-100' : 'opacity-0 scale-105'
              }`}
              style={{ backgroundImage: `url(${bg})` }}
            />
          ))}
          {/* Dark luxury color gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/50 to-transparent" />
        </div>

        {/* Floating Particles Canvas */}
        <ParticleCanvas />

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
          <div className="space-y-6 md:space-y-8" ref={heroTextRef}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/15 backdrop-blur-md text-gold text-xs font-semibold uppercase tracking-wider mb-2 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              Serving Humanity, Empowering Lives
            </div>
            
            <h1 className="hero-title text-4xl sm:text-6xl md:text-8xl font-display font-extrabold text-white tracking-tight leading-[1.15] max-w-5xl mx-auto">
              <span className="char-reveal block">Serving Humanity,</span>
              <span className="char-reveal block text-gold italic">Empowering Lives</span>
            </h1>
            
            <p className="hero-subtitle text-gray-300 text-lg sm:text-2xl font-light max-w-3xl mx-auto leading-relaxed">
              Creating meaningful change through healthcare, education, social welfare and community development.
            </p>
            
            <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a 
                href="#about" 
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-navy-light shadow-lg hover:shadow-primary/30 transition-all duration-300 flex items-center justify-center gap-2 border border-white/10"
              >
                Explore Our Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#donate" 
                className="w-full sm:w-auto px-8 py-4 bg-gold text-white rounded-full font-semibold hover:bg-yellow-600 shadow-lg hover:shadow-gold/30 transition-all duration-300 flex items-center justify-center gap-2 border border-gold/10"
              >
                Donate Now
                <Heart className="w-4 h-4 fill-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2">
          <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-3 bg-gold rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT TRUST */}
      <section id="about" className="reveal-section py-24 bg-white relative">
        {/* Subtle background graphics */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Storytelling Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="reveal-element space-y-4">
                <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Our Identity & Mission</span>
                <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-dark leading-tight">
                  Ramvati Kasana Charitable Trust
                </h2>
                <div className="w-20 h-[3px] bg-gold" />
              </div>

              <p className="reveal-element text-gray-600 text-lg font-light leading-relaxed">
                Established with a vision to cultivate a compassional society, Ramvati Kasana Charitable Trust (RKCT) serves as a cornerstone of social reform and humanitarian service. We are dedicated to providing accessible healthcare, educational resources, and empowerment opportunities to disadvantaged populations, building a stronger and more inclusive nation.
              </p>

              {/* Mission & Vision cards */}
              <div className="reveal-element grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-6 rounded-2xl bg-accent border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Compass className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-navy-dark mb-2">Our Mission</h3>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    Empowering communities through accessible healthcare, transformative education, social support, and sustainable development.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-accent border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                    <Award className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-navy-dark mb-2">Our Vision</h3>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    To build a compassionate society where every individual has access to high-quality healthcare, educational pathways, and self-reliance.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Values visual display */}
            <div className="lg:col-span-5 reveal-element">
              <div className="bg-navy-dark text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden border border-white/5">
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full filter blur-2xl pointer-events-none" />
                
                <h3 className="font-display font-bold text-2xl mb-8 border-b border-white/10 pb-4 text-white">
                  Our Core Values
                </h3>

                <ul className="space-y-6">
                  {[
                    { title: 'Service', desc: 'Putting communities first through selfless service.', icon: <Heart className="w-5 h-5" /> },
                    { title: 'Compassion', desc: 'Empathizing with suffering and working to relieve it.', icon: <Smile className="w-5 h-5" /> },
                    { title: 'Integrity', desc: 'Maintaining high moral character and transparent work.', icon: <Shield className="w-5 h-5" /> },
                    { title: 'Empowerment', desc: 'Enabling self-reliance through skills and education.', icon: <Sparkles className="w-5 h-5" /> },
                    { title: 'Community', desc: 'Uplifting society as one collective family.', icon: <Users className="w-5 h-5" /> }
                  ].map((value) => (
                    <li key={value.title} className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold shrink-0">
                        {value.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-white">{value.title}</h4>
                        <p className="text-gray-400 text-xs font-light">{value.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: OUR FOUNDER */}
      <section id="founder" className="reveal-section py-24 bg-accent relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute -left-20 top-20 w-80 h-80 bg-gold/10 rounded-full filter blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Portrait side */}
            <div className="lg:col-span-5 reveal-element flex flex-col items-center">
              <div className="relative group max-w-sm w-full">
                {/* Premium Gold Frame */}
                <div className="absolute -inset-4 rounded-3xl border border-gold/40 transform -rotate-3 transition-transform duration-500 group-hover:rotate-0" />
                <div className="absolute -inset-2 bg-gradient-to-tr from-gold/20 to-primary/10 rounded-3xl opacity-50 transform rotate-2" />
                
                {/* Portrait */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white border border-gray-100 z-10 aspect-[3/4]">
                  <img 
                    src={founderImages[0].src} 
                    alt={founderImages[0].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6 text-white z-20">
                    <p className="font-display italic text-lg text-gold">Founder Legacy</p>
                    <h4 className="text-xl font-bold font-display">{founderImages[0].title}</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Story side */}
            <div className="lg:col-span-7 space-y-8 reveal-element">
              <div className="space-y-4">
                <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Legacy of Compassion</span>
                <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-dark leading-tight">
                  In Loving Memory of<br />
                  Smt. Ramvati Kasana
                </h2>
                <div className="w-20 h-[3px] bg-gold" />
              </div>

              <blockquote className="border-l-4 border-gold pl-6 py-2 italic font-display text-xl sm:text-2xl text-navy-light leading-relaxed">
                "Smt. Ramvati Kasana devoted her life to service, compassion and uplifting humanity. Her values of kindness, generosity and community welfare became the foundation of the trust."
              </blockquote>

              <p className="text-gray-600 font-light text-base sm:text-lg leading-relaxed">
                Today, her visionary values continue to inspire every single healthcare initiative, educational program, women empowerment project, and social welfare activity organized across marginalized communities. We run each initiative as a tribute to her undying legacy of love and care.
              </p>

              {/* Legacy timeline blocks */}
              <div className="space-y-6 pt-4">
                <h4 className="font-display font-bold text-xl text-navy-dark">Legacy Timeline</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold">1</div>
                    <div>
                      <h5 className="font-bold text-navy-dark">Guiding Teachings</h5>
                      <p className="text-gray-500 text-xs font-light leading-relaxed">Deep-rooted values of service, feeding the needy, and hosting community medical events.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 text-gold font-bold">2</div>
                    <div>
                      <h5 className="font-bold text-navy-dark">Institutional Foundation</h5>
                      <p className="text-gray-500 text-xs font-light leading-relaxed">Establishment of the trust to formalize and scale community welfare activities.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: OUR CHAIRMAN & VISIONARY LEADER */}
      <section id="chairman" className="reveal-section py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Headline section */}
          <div className="reveal-element text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Visionary Leadership</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-dark leading-tight">
              Leading the Mission Forward
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto" />
            <p className="text-gray-500 font-light text-base">
              Bringing entrepreneurship and philanthropy together to empower rural lives under the guidance of the Chairman.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Story & Biography */}
            <div className="lg:col-span-7 space-y-8 reveal-element order-2 lg:order-1">
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-navy-dark">
                Er. K.P. Singh Kasana
              </h3>
              <p className="text-gold font-medium uppercase tracking-wider text-xs -mt-6">
                Philanthropist, entrepreneur, and community leader
              </p>

              <div className="text-gray-600 space-y-4 font-light text-base leading-relaxed">
                <p>
                  Er. K.P. Singh Kasana is a respected entrepreneur, philanthropist, and social leader. As the Managing Director of **Kasana Builders Pvt. Ltd.** and Chairman of the **Rajour Pilot College Management Committee**, he has made significant contributions to education and community development.
                </p>
                <p>
                  Through the **Smt. Raghuvanti Devi Trust** and RKCT, he supports major healthcare initiatives and welfare programs for underprivileged families. His dedication to social upliftment earned him the prestigious national appointment as the **National Vice President of Akhil Bharatiya Gurjar Mahasabha**, and he serves as a key pillar of the **Gurjar Education Welfare Trust**.
                </p>
              </div>

              {/* Achievement Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  'Annual blanket distribution drives',
                  'Marriage financial assistance for needy families',
                  'Educational support and scholarships',
                  'Healthcare welfare programs in rural areas',
                  'Community infrastructure & development',
                  'National social governance representation'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-accent rounded-xl p-3 border border-gray-100 shadow-sm">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                    <span className="text-navy-dark text-xs sm:text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chairman Portrait & College Visual */}
            <div className="lg:col-span-5 reveal-element flex flex-col items-center order-1 lg:order-2">
              <div className="relative w-full max-w-sm">
                
                {/* Premium Gold Frame */}
                <div className="absolute -inset-4 rounded-3xl border border-gold/40 transform rotate-3" />
                <div className="absolute -inset-2 bg-navy-dark/10 rounded-3xl transform -rotate-2" />

                {/* Main Image Container */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white z-10">
                  <div className="aspect-[4/5] relative">
                    <img 
                      src={chairmanImages[0].src} 
                      alt={chairmanImages[0].title}
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-transparent opacity-40" />
                  </div>
                  
                  {/* Biography Quick Details */}
                  <div className="p-6 bg-navy-dark text-white border-t border-gold/30">
                    <h5 className="font-display font-bold text-lg text-white">Er. K.P. Singh Kasana</h5>
                    <p className="text-xs text-gold font-light mt-1">Managing Director, Kasana Builders</p>
                    <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest">Rajour Pilot College Chairman</p>
                  </div>
                </div>

                {/* Additional Leadership / Office image thumbnail */}
                <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-xl overflow-hidden border-4 border-white shadow-2xl z-20 hidden sm:block">
                  <img 
                    src={chairmanImages[1].src} 
                    alt="Chairman at Work" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: OUR IMPACT (GSAP Counter Animation) */}
      <section className="reveal-section py-20 bg-gradient-to-br from-navy-dark to-navy-light relative overflow-hidden">
        {/* Background visual graphics */}
        <div className="absolute inset-0 opacity-10 bg-radial-gradient from-white to-transparent" />
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-gold/15 rounded-full filter blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="reveal-element text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Our Footprint</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white leading-tight">
              Making a Tangible Difference
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto" />
            <p className="text-gray-300 font-light text-base">
              With your support and Er. K.P. Singh Kasana's leadership, we have touched thousands of lives.
            </p>
          </div>

          <div className="reveal-element">
            <ImpactCounters />
          </div>
        </div>
      </section>

      {/* INITIATIVES PORTFOLIO (SECTIONS 6, 7, 8, 9) */}
      <section id="initiatives" className="reveal-section py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="reveal-element text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Core Domains</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-dark leading-tight">
              Welfare Initiatives
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto" />
            <p className="text-gray-500 font-light text-base">
              We address structural needs across rural communities through targeted, highly impactful campaigns.
            </p>
          </div>

          <div className="space-y-24">
            
            {/* SECTION 6: HEALTHCARE INITIATIVES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center reveal-element">
              <div className="lg:col-span-5 space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-3xl text-navy-dark">01. Healthcare Initiatives</h3>
                <p className="text-gray-600 font-light text-base leading-relaxed">
                  We deploy mobile medical units and expert clinical groups to organize rural checkup camps. Patients receive free physician consultations, eye exams, basic lab diagnostics, and high-quality medicines. 
                </p>
                <ul className="space-y-2.5 text-sm font-medium text-navy-dark">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Rural Primary Health Camps
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Free Doctor Consultations & Diagnostics
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Yoga & Wellness Awareness Drives
                  </li>
                </ul>
              </div>

              {/* Visual image stack */}
              <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden shadow-lg h-60">
                  <img src={galleryImages.find(img => img.id === 'hc-camp-2')?.src} alt="Consultations" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg h-60 mt-8">
                  <img src={galleryImages.find(img => img.id === 'hc-camp-1')?.src} alt="Healthcare camp" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>

            {/* SECTION 7: EDUCATION INITIATIVES */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center reveal-element">
              {/* Visual image stack first on desktop */}
              <div className="lg:col-span-7 grid grid-cols-2 gap-4 order-2 lg:order-1">
                <div className="rounded-2xl overflow-hidden shadow-lg h-60 mt-8">
                  <img src={galleryImages.find(img => img.id === 'edu-school-1')?.src} alt="School Material" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg h-60">
                  <img src={galleryImages.find(img => img.id === 'edu-scholarship')?.src} alt="Scholarship distribution" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-3xl text-navy-dark">02. Education Initiatives</h3>
                <p className="text-gray-600 font-light text-base leading-relaxed">
                  We believe quality education is the ultimate tool for poverty alleviation. Through Rajour Pilot College and community initiatives, we distribute learning materials, finance scholarships, and fund school upgrades for rural kids.
                </p>
                <ul className="space-y-2.5 text-sm font-medium text-navy-dark">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Merit Scholarships & Support
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Free Backpacks & Stationery Distribution
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Rajour Pilot College Committee Governance
                  </li>
                </ul>
              </div>
            </div>

            {/* SECTION 8: WOMEN EMPOWERMENT */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center reveal-element">
              <div className="lg:col-span-5 space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-3xl text-navy-dark">03. Women Empowerment</h3>
                <p className="text-gray-600 font-light text-base leading-relaxed">
                  Uplifting women changes entire family dynamics. We host specialized vocational courses (such as tailoring, handicraft, and digital basics) and organize legal and hygiene workshops to establish absolute self-reliance.
                </p>
                <ul className="space-y-2.5 text-sm font-medium text-navy-dark">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Vocational & Stitching Courses
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Hygiene & Health Awareness Camps
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Self-Reliance Financial Counseling
                  </li>
                </ul>
              </div>

              {/* Visual image */}
              <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-xl h-80">
                <img src={galleryImages.find(img => img.id === 'edu-girls')?.src} alt="Women Empowerment support" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>

            {/* SECTION 9: COMMUNITY WELFARE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center reveal-element">
              {/* Visual image */}
              <div className="lg:col-span-7 grid grid-cols-2 gap-4 order-2 lg:order-1">
                <div className="rounded-2xl overflow-hidden shadow-lg h-60">
                  <img src={galleryImages.find(img => img.id === 'wf-blanket')?.src} alt="Blanket drive" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg h-60 mt-8">
                  <img src={galleryImages.find(img => img.id === 'wf-marriage')?.src} alt="Marriage help check" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Gift className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-3xl text-navy-dark">04. Community Welfare</h3>
                <p className="text-gray-600 font-light text-base leading-relaxed">
                  Direct social support acts as a lifeline. We coordinate extensive winter blanket donation drives for the homeless and financially assist needy parents in conducting marriages for their daughters.
                </p>
                <ul className="space-y-2.5 text-sm font-medium text-navy-dark">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Annual Winter Blanket Distributions
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Marriage Assistance Schemes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold inline-block"></span>
                    Nutritious Food Drives
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 10: AWARDS & RECOGNITIONS */}
      <section id="awards" className="reveal-section py-24 bg-accent relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="reveal-element text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Recognizing Service</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-dark leading-tight">
              Awards & Achievements
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto" />
            <p className="text-gray-500 font-light text-base">
              Er. K.P. Singh Kasana's tireless community leadership acknowledged at national levels.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Award Image focus */}
            <div className="lg:col-span-6 reveal-element">
              <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img 
                  src={galleryImages.find(img => img.id === 'aw-atal-show')?.src} 
                  alt="National Atal Award Presentation" 
                  className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="bg-gold text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full inline-block mb-3">
                    Atal Award Ceremony
                  </span>
                  <h4 className="font-display font-bold text-2xl text-white">National Atal Award</h4>
                  <p className="text-gray-300 text-xs font-light mt-1">
                    Conferred upon Er. K.P. Singh Kasana by central dignitaries for public service.
                  </p>
                </div>
              </div>
            </div>

            {/* Awards Timeline / Certificates list */}
            <div className="lg:col-span-6 reveal-element space-y-6">
              <h3 className="font-display font-bold text-2xl text-navy-dark">Honor & Credentials</h3>
              <p className="text-gray-600 font-light text-base leading-relaxed">
                The trust's governance and localized relief campaigns are verified by several bodies. Below are key certificate archives celebrating Er. K.P. Singh's appointment and work:
              </p>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: 'aw-cert-1', img: galleryImages.find(img => img.id === 'aw-cert-1')?.src, title: 'Certificate 1' },
                  { id: 'aw-cert-2', img: galleryImages.find(img => img.id === 'aw-cert-2')?.src, title: 'Certificate 2' },
                  { id: 'aw-cert-3', img: galleryImages.find(img => img.id === 'aw-cert-3')?.src, title: 'Certificate 3' }
                ].map((cert) => (
                  <div 
                    key={cert.id} 
                    onClick={() => openLightbox(galleryImages.find(img => img.id === cert.id))}
                    className="relative cursor-pointer group rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <img src={cert.img} alt={cert.title} className="w-full aspect-square object-cover" />
                    <div className="absolute inset-0 bg-navy-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold uppercase tracking-widest bg-gold/90 px-2.5 py-1 rounded-md">View</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-navy-dark text-base">Akhil Bharatiya Gurjar Mahasabha</h4>
                  <p className="text-gray-500 text-xs font-light leading-relaxed mt-1">
                    Er. K.P. Singh Kasana appointed as National Vice President, leading administrative support for education and backward class upliftment.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 11: EVENTS & ACTIVITIES */}
      <section className="reveal-section py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="reveal-element text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Calendar Events</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-dark leading-tight">
              Community Programs
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto" />
            <p className="text-gray-500 font-light text-base">
              Snapshots of public programs, socio-cultural assemblies, and temple events.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-element">
            
            {/* Event 1 */}
            <div className="bg-accent rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={galleryImages.find(img => img.id === 'ev-gathering-1')?.src} 
                  alt="Public program" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center text-xs text-gold font-bold gap-2">
                  <Calendar className="w-4 h-4" />
                  ANNUAL RALLY
                </div>
                <h4 className="font-display font-bold text-lg text-navy-dark">Public Welfare Assemblies</h4>
                <p className="text-gray-500 text-sm font-light leading-relaxed">
                  Community-driven planning meets presided by Er. K.P. Singh Kasana to identify neighborhood infrastructure gaps.
                </p>
              </div>
            </div>

            {/* Event 2 */}
            <div className="bg-accent rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={galleryImages.find(img => img.id === 'ev-temple')?.src} 
                  alt="Temple gathering" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center text-xs text-gold font-bold gap-2">
                  <Calendar className="w-4 h-4" />
                  CULTURAL MEETING
                </div>
                <h4 className="font-display font-bold text-lg text-navy-dark">Temple Social Gathering</h4>
                <p className="text-gray-500 text-sm font-light leading-relaxed">
                  Fostering harmony, shared spiritual values, and distribution of prasad/clothing during traditional temple functions.
                </p>
              </div>
            </div>

            {/* Event 3 */}
            <div className="bg-accent rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group">
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={galleryImages.find(img => img.id === 'ld-meeting')?.src} 
                  alt="Administrative meeting" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center text-xs text-gold font-bold gap-2">
                  <Calendar className="w-4 h-4" />
                  BOARD PRESIDENCY
                </div>
                <h4 className="font-display font-bold text-lg text-navy-dark">Rajour Pilot Committee Meet</h4>
                <p className="text-gray-500 text-sm font-light leading-relaxed">
                  Structuring modern curricula, reviewing girl-student support schemes, and launching tech courses.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 12: PREMIUM GALLERY (Advanced filterable masonry layout) */}
      <section id="gallery" className="reveal-section py-24 bg-accent relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="reveal-element text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Visual Archives</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-dark leading-tight">
              Our Gallery of Impact
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto" />
            <p className="text-gray-500 font-light text-base">
              Explore real photos mapping our educational, healthcare, and humanitarian campaigns.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="reveal-element flex flex-wrap items-center justify-center gap-2 mb-12">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveGalleryFilter(cat.id)}
                className={`px-5 py-2.5 rounded-full font-semibold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-sm ${
                  activeGalleryFilter === cat.id
                    ? 'bg-primary text-white scale-[1.02]'
                    : 'bg-white text-navy-dark border border-gray-200 hover:border-primary hover:text-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <div className="reveal-element masonry-grid">
            {filteredGallery.map((image) => {
              const tall = image.size === 'tall';
              const wide = image.size === 'wide';
              return (
                <div
                  key={image.id}
                  onClick={() => openLightbox(image)}
                  className={`relative cursor-pointer overflow-hidden rounded-2xl border border-gray-100 group shadow-md hover:shadow-2xl transition-all duration-300 ${
                    tall ? 'masonry-item-tall' : wide ? 'masonry-item-wide' : ''
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Glass overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-gold font-semibold text-[10px] uppercase tracking-widest mb-1">
                      {image.category}
                    </span>
                    <h4 className="font-display font-bold text-white text-lg">
                      {image.title}
                    </h4>
                    <p className="text-gray-300 text-xs font-light mt-1 truncate">
                      {image.description || image.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 13: TESTIMONIALS (Auto Sliding Cards) */}
      <section className="reveal-section py-24 bg-white relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <span className="text-gold font-semibold uppercase tracking-wider text-sm block mb-4">Voices of Gratitude</span>
          <div className="w-12 h-1 bg-gold mx-auto mb-10" />

          {/* Testimonial slider viewport */}
          <div className="relative min-h-[280px] sm:min-h-[220px] flex items-center justify-center">
            {testimonials.map((test, idx) => (
              <div
                key={test.id}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-in-out ${
                  activeTestimonial === idx 
                    ? 'opacity-100 translate-y-0 scale-100 z-10' 
                    : 'opacity-0 translate-y-4 scale-95 pointer-events-none z-0'
                }`}
              >
                <p className="font-display italic text-lg sm:text-2xl text-navy-dark max-w-4xl leading-relaxed">
                  "{test.content}"
                </p>
                <div className="mt-8 flex flex-col items-center">
                  <h4 className="font-bold text-primary text-base sm:text-lg">{test.name}</h4>
                  <span className="text-gray-400 text-xs tracking-wider uppercase mt-0.5">{test.role}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center space-x-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeTestimonial === idx ? 'bg-gold w-6' : 'bg-gray-200'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 14: VOLUNTEER SECTION */}
      <section id="volunteer" className="reveal-section py-24 bg-accent border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Call to action text */}
            <div className="lg:col-span-6 reveal-element space-y-6">
              <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Join Our Mission</span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-dark leading-tight">
                Become a Volunteer
              </h2>
              <div className="w-16 h-[3px] bg-gold" />
              <p className="text-gray-600 font-light text-base leading-relaxed">
                Our campaigns succeed because of dedicated community volunteers. Whether you are a healthcare professional wanting to serve at our medical camps, an educator aiming to assist rural classrooms, or a citizen wanting to coordinate winter blanket distributions, we welcome you.
              </p>
              
              <div className="space-y-4 pt-2">
                {[
                  'Hands-on support at rural healthcare camps',
                  'Mentoring and tutoring kids at Rajour Pilot College',
                  'Coordinating winter blanket and dry ration collection',
                  'Spreading awareness about social hygiene'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <span className="text-gray-700 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Form */}
            <div className="lg:col-span-6 reveal-element">
              <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-gray-100">
                <h3 className="font-display font-bold text-2xl text-navy-dark mb-6">Volunteer Registration</h3>
                
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">First Name</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full bg-accent border border-gray-200 focus:border-gold rounded-xl px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Last Name</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full bg-accent border border-gray-200 focus:border-gold rounded-xl px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      className="w-full bg-accent border border-gray-200 focus:border-gold rounded-xl px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Phone Number</label>
                    <input 
                      type="tel" 
                      required 
                      className="w-full bg-accent border border-gray-200 focus:border-gold rounded-xl px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">How would you like to assist?</label>
                    <select className="w-full bg-accent border border-gray-200 focus:border-gold rounded-xl px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-1 focus:ring-gold">
                      <option>Medical Camp Volunteer</option>
                      <option>Educational Teaching Support</option>
                      <option>Welfare Distribution Coordinator</option>
                      <option>General Support / Office Admin</option>
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-primary text-white py-3.5 rounded-xl font-semibold hover:bg-navy-light shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-pointer text-sm"
                  >
                    Submit Application
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 15: DONATION CTA (Rupees-only) */}
      <section id="donate" className="reveal-section py-24 bg-gradient-to-tr from-navy-dark via-primary to-navy-dark text-white relative overflow-hidden text-center">
        {/* Visual elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10 bg-no-repeat pointer-events-none" style={{ backgroundImage: `url(${galleryImages.find(img => img.id === 'wf-blanket')?.src})` }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/10 rounded-full filter blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 reveal-element">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/15 backdrop-blur-md text-gold text-xs font-semibold uppercase tracking-wider mb-2">
            <Heart className="w-3.5 h-3.5 fill-gold" />
            Empower Underprivileged Families
          </div>

          <h2 className="text-4xl sm:text-6xl font-display font-bold text-white tracking-tight leading-tight">
            Together We Can Transform Lives
          </h2>
          
          <p className="text-gray-300 text-lg sm:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Your generous contribution fuels rural health camps, distributes winter blankets, funds girl child education scholarships, and supports widows and poor families.
          </p>

          {/* Quick Rupees donation tiers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto pt-6">
            {[
              { amount: '₹1,100', benefit: 'Feeds a family for a month' },
              { amount: '₹2,500', benefit: 'Buys 15 winter blankets' },
              { amount: '₹5,000', benefit: 'Funds a girl child scholarship' },
              { amount: '₹10,000', benefit: 'Sponsors 1 rural health check' }
            ].map((tier) => (
              <div 
                key={tier.amount}
                className="bg-white/5 border border-white/10 hover:border-gold hover:bg-white/10 p-5 rounded-2xl text-center transition-all duration-300 shadow-lg cursor-pointer transform hover:-translate-y-1"
                onClick={() => alert(`Redirecting to payment gateway for a contribution of ${tier.amount}...`)}
              >
                <span className="block text-2xl font-extrabold text-gold tracking-tight">{tier.amount}</span>
                <span className="block text-gray-300 text-[10px] font-medium tracking-wide uppercase mt-2">{tier.benefit}</span>
              </div>
            ))}
          </div>

          <div className="pt-6">
            <button
              onClick={() => alert('Opening Secure Payment Gateway...')}
              className="px-10 py-4 bg-gold hover:bg-yellow-600 text-white rounded-full font-bold text-base shadow-2xl hover:shadow-gold/30 hover:scale-[1.03] transition-all duration-300 flex items-center gap-2.5 mx-auto cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-white" />
              Make a Custom Donation
            </button>
            <p className="text-xs text-gray-400 mt-4 font-light">
              All contributions are eligible for tax exemption under section 80G. Secure 256-bit encrypted gateway.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 16: CONTACT */}
      <section id="contact" className="reveal-section py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="reveal-element text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-gold font-semibold uppercase tracking-wider text-sm block">Get in Touch</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-navy-dark leading-tight">
              Connect With Us
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto" />
            <p className="text-gray-500 font-light text-base">
              For project collaborations, scholarship inquiries, or to visit our headquarters, reach out directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Contact details & Map */}
            <div className="lg:col-span-5 reveal-element space-y-8">
              <h3 className="font-display font-bold text-2xl text-navy-dark">Headquarters & Campus</h3>
              
              <div className="space-y-6 text-sm sm:text-base font-light text-gray-600">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-navy-dark text-base">Office Address</h5>
                    <p className="mt-1 leading-relaxed">
                      Smt. Ramvati Kasana Charitable Trust,<br />
                      Rajour Pilot College Campus,<br />
                      Kasana Complex, UP, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-navy-dark text-base">Phone Inquiries</h5>
                    <p className="mt-1">
                      <a href="tel:+919871554060" className="hover:text-gold transition-colors font-semibold text-navy-dark">+91 98715 54060</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-navy-dark text-base">Email Support</h5>
                    <p className="mt-1">
                      <a href="mailto:info@rkct.org" className="hover:text-gold transition-colors font-semibold text-navy-dark">info@rkct.org</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Styled Mock Google Map */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 h-64 bg-accent relative flex items-center justify-center shadow-inner group">
                <div className="absolute inset-0 bg-cover bg-center opacity-70 filter saturate-50 group-hover:scale-103 transition-transform duration-700" style={{ backgroundImage: `url(${galleryImages.find(img => img.id === 'edu-college')?.src})` }} />
                <div className="absolute inset-0 bg-navy-dark/40" />
                <div className="relative z-10 text-center text-white px-6 space-y-2">
                  <MapPin className="w-10 h-10 text-gold mx-auto animate-bounce" />
                  <h5 className="font-display font-bold text-lg">Rajour Pilot College Campus</h5>
                  <p className="text-xs text-gray-300 font-light">Kasana Complex, Uttar Pradesh, India</p>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-3 px-4 py-2 bg-gold hover:bg-yellow-600 rounded-lg text-xs font-semibold tracking-wider text-white uppercase transition-colors duration-200 shadow-md"
                  >
                    Open Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="lg:col-span-7 reveal-element">
              <div className="bg-accent rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-md">
                <h3 className="font-display font-bold text-2xl text-navy-dark mb-6">Send an Inquiry</h3>
                
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Full Name</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full bg-white border border-gray-200 focus:border-gold rounded-xl px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Email</label>
                      <input 
                        type="email" 
                        required 
                        className="w-full bg-white border border-gray-200 focus:border-gold rounded-xl px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Subject</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-white border border-gray-200 focus:border-gold rounded-xl px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Message / Inquiry Details</label>
                    <textarea 
                      rows="4" 
                      required 
                      className="w-full bg-white border border-gray-200 focus:border-gold rounded-xl px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-1 focus:ring-gold resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-primary text-white py-3.5 rounded-xl font-semibold hover:bg-navy-light shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-pointer text-sm"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 17: PREMIUM FOOTER */}
      <Footer />

      {/* Lightbox component */}
      <Lightbox
        isOpen={selectedImage !== null}
        image={selectedImage}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </div>
  );
}
