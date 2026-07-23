import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

function LandingPage() {
  const navigate = useNavigate();
  const [searchMake, setSearchMake] = useState('');
  const [searchCategory, setSearchCategory] = useState('');

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, []);

  const featuredCars = [
    {
      id: 'f1',
      name: 'Porsche 911 GT3 RS',
      category: 'Coupe',
      price: '223,800',
      image:
        'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80',
      specs: { power: '518 HP', acceleration: '3.0s', topSpeed: '184 mph' },
    },
    {
      id: 'f2',
      name: 'Ferrari Roma Spider',
      category: 'Convertible',
      price: '247,310',
      image:
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop&q=80',
      specs: { power: '612 HP', acceleration: '3.4s', topSpeed: '199 mph' },
    },
    {
      id: 'f3',
      name: 'Aston Martin DBS Volante',
      category: 'Convertible',
      price: '349,800',
      image:
        'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&auto=format&fit=crop&q=80',
      specs: { power: '715 HP', acceleration: '3.6s', topSpeed: '211 mph' },
    },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    let query = '';
    if (searchMake) query += `make=${encodeURIComponent(searchMake)}`;
    if (searchCategory) {
      if (query) query += '&';
      query += `category=${encodeURIComponent(searchCategory)}`;
    }
    navigate(`/dashboard${query ? `?${query}` : ''}`);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert(
      'Thank you for contacting VeloceAuto Concierge. A client advisor will reach out to you shortly.'
    );
  };

  return (
    <div className="bg-brand-bg text-brand-text min-h-screen flex flex-col font-sans transition-colors duration-300">
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-[95vh] w-full flex items-center justify-center pb-24 md:pb-32 overflow-hidden bg-zinc-950 border-b border-brand-border/20"
      >
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1600&auto=format&fit=crop&q=80')] bg-cover bg-center"
          style={{ filter: 'brightness(0.25)' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/40 to-transparent"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-zinc-950/80"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-brand-red font-sans text-xs md:text-sm font-black tracking-[0.4em] uppercase mb-4"
          >
            VeloceAuto Heritage
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-8xl font-sans font-black uppercase text-white tracking-tight leading-none mb-6"
          >
            Elevate Your{' '}
            <span className="font-display font-light italic lowercase text-brand-red">
              automotive journey
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl text-zinc-300 text-sm md:text-base mb-10 font-light leading-relaxed"
          >
            {
              "Experience bespoke luxury and motorsport-derived engineering. Curating the world's most exceptional supercars and hypercars."
            }
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center"
          >
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-3.5 rounded-xl bg-brand-red hover:bg-red-600 font-sans font-bold text-xs uppercase tracking-widest text-white shadow-xl shadow-brand-red/20 hover:shadow-brand-red/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Enter Showroom
            </button>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-xl bg-brand-surface/40 backdrop-blur-md border border-brand-border/40 hover:bg-brand-surface/80 text-xs uppercase tracking-widest font-sans font-bold text-white hover:border-brand-red/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Contact Concierge
            </a>
          </motion.div>
        </div>

        {/* Floating Search Preview */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 z-20 hidden md:block">
          <form
            onSubmit={handleSearchSubmit}
            className="bg-brand-card/70 backdrop-blur-2xl border border-brand-border/40 rounded-2xl p-4 shadow-2xl flex items-center gap-4"
          >
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[8px] font-bold text-brand-text-muted uppercase tracking-widest mb-1.5 ml-1">
                  Manufacturer / Make
                </label>
                <input
                  type="text"
                  value={searchMake}
                  onChange={(e) => setSearchMake(e.target.value)}
                  placeholder="e.g. Porsche"
                  className="w-full bg-brand-bg/50 border border-brand-border/30 focus:border-brand-red focus:ring-1 focus:ring-brand-red/10 rounded-xl px-3.5 py-2 text-xs text-brand-text placeholder-brand-text-muted/40 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[8px] font-bold text-brand-text-muted uppercase tracking-widest mb-1.5 ml-1">
                  Vehicle Category
                </label>
                <input
                  type="text"
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  placeholder="e.g. Coupe"
                  className="w-full bg-brand-bg/50 border border-brand-border/30 focus:border-brand-red focus:ring-1 focus:ring-brand-red/10 rounded-xl px-3.5 py-2 text-xs text-brand-text placeholder-brand-text-muted/40 outline-none transition-all"
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-6 py-4.5 bg-brand-red hover:bg-red-600 rounded-xl font-sans font-bold text-xs uppercase tracking-widest text-white transition-all duration-300 self-end shadow-lg shadow-brand-red/10"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Brand Showcase Strip */}
      <section className="bg-brand-surface/40 border-b border-brand-border/20 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-10 md:gap-20 text-[10px] font-mono tracking-[0.4em] uppercase text-brand-text-muted/40">
          <span className="hover:text-brand-text transition-colors duration-300 cursor-default">
            Aston Martin
          </span>
          <span className="hover:text-brand-text transition-colors duration-300 cursor-default">
            Ferrari
          </span>
          <span className="hover:text-brand-text transition-colors duration-300 cursor-default">
            Porsche
          </span>
          <span className="hover:text-brand-text transition-colors duration-300 cursor-default">
            Lamborghini
          </span>
          <span className="hover:text-brand-text transition-colors duration-300 cursor-default">
            Bentley
          </span>
        </div>
      </section>

      {/* Featured Vehicles Section */}
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
        <div className="text-center mb-16">
          <span className="text-brand-red text-xs font-black tracking-widest uppercase block mb-3">
            Handpicked Curations
          </span>
          <h2 className="text-3xl md:text-6xl font-sans font-black uppercase text-brand-text tracking-tight">
            Featured Vehicles
          </h2>
          <p className="text-brand-text-muted text-sm mt-3 max-w-xl mx-auto font-light leading-relaxed">
            Unveil our stellar models configured with bespoke specs and ready for private booking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCars.map((car, idx) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="bg-brand-card/40 border border-brand-border/40 rounded-3xl overflow-hidden flex flex-col justify-between shadow-2xl transition-colors transition-shadow duration-300 h-full"
              >
                <div>
                  {/* Image Wrap */}
                  <div className="relative aspect-[16/10] overflow-hidden group">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-transparent to-transparent opacity-80"></div>
                    <span className="absolute top-4 left-4 bg-brand-bg/85 border border-brand-border/40 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold text-brand-text uppercase tracking-widest shadow-sm">
                      {car.category}
                    </span>
                    <div className="absolute bottom-4 right-4 text-right">
                      <span className="block text-[10px] text-brand-text-muted uppercase tracking-widest">
                        Base Price
                      </span>
                      <span className="text-lg font-black text-white">${car.price}</span>
                    </div>
                  </div>

                  {/* Details Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-black uppercase text-brand-text tracking-tight mb-4">
                      {car.name}
                    </h3>
                    <div className="grid grid-cols-3 gap-3 border-t border-brand-border/30 pt-4 text-center">
                      <div>
                        <span className="block text-[8px] text-brand-text-muted uppercase tracking-wider font-medium">
                          Power
                        </span>
                        <span className="text-[11px] font-bold text-brand-text mt-0.5 block">
                          {car.specs.power}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-brand-text-muted uppercase tracking-wider font-medium">
                          0-60 mph
                        </span>
                        <span className="text-[11px] font-bold text-brand-text mt-0.5 block">
                          {car.specs.acceleration}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-brand-text-muted uppercase tracking-wider font-medium">
                          V-Max
                        </span>
                        <span className="text-[11px] font-bold text-brand-text mt-0.5 block">
                          {car.specs.topSpeed}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    to="/dashboard"
                    className="w-full py-3 bg-brand-surface border border-brand-border/60 hover:border-brand-red/50 hover:bg-brand-surface/80 rounded-xl text-[10px] font-bold uppercase tracking-widest text-brand-text-muted hover:text-brand-text transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    View Catalog Profile
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us & Heritage Section */}
      <section
        id="about"
        className="bg-brand-surface/15 border-y border-brand-border/10 py-24 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-brand-red text-xs font-black tracking-widest uppercase block mb-3">
                Pedigree & Service
              </span>
              <h2 className="text-3xl md:text-5xl font-sans font-black uppercase text-brand-text tracking-tight mb-6">
                Redefining the Luxury Purchase Standard
              </h2>
              <p className="text-brand-text-muted text-sm font-light leading-relaxed mb-6">
                At VeloceAuto, we do not simply supply vehicles. We cultivate life-long partnerships
                with high-performance collectors. Our bespoke concierge caters to every
                specification requirement.
              </p>
              <div className="border-l-2 border-brand-red pl-5 py-2 mb-6">
                <p className="text-xs italic text-brand-text-muted">
                  {
                    '"Every curve represents master craftsmanship; every ignition sparks pure performance engineering."'
                  }
                </p>
              </div>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-red hover:bg-red-600 font-sans font-bold text-xs uppercase tracking-widest text-white shadow-lg shadow-brand-red/10 transition-colors cursor-pointer"
              >
                Become a Member
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-brand-card/40 border border-brand-border/40 p-6 rounded-3xl shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red mb-4 shadow-sm">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text mb-2">
                  Bespoke Customization
                </h3>
                <p className="text-[11px] text-brand-text-muted leading-relaxed font-light">
                  Tailor paint schemes, carbon options, and interior leather stitching via Veloce
                  Concierge.
                </p>
              </div>

              <div className="bg-brand-card/40 border border-brand-border/40 p-6 rounded-3xl shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red mb-4 shadow-sm">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text mb-2">
                  Certified Pedigree
                </h3>
                <p className="text-[11px] text-brand-text-muted leading-relaxed font-light">
                  All inventory profiles undergo dynamic track inspections and visual certificate
                  verification.
                </p>
              </div>

              <div className="bg-brand-card/40 border border-brand-border/40 p-6 rounded-3xl shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red mb-4 shadow-sm">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2a2.5 2.5 0 002.5-2.5V14a2 2 0 012-2h.08"
                    />
                  </svg>
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text mb-2">
                  Global Transport
                </h3>
                <p className="text-[11px] text-brand-text-muted leading-relaxed font-light">
                  Closed single-vehicle transporters ship your vehicle securely directly to your
                  garage.
                </p>
              </div>

              <div className="bg-brand-card/40 border border-brand-border/40 p-6 rounded-3xl shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red mb-4 shadow-sm">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text mb-2">
                  Concierge Support
                </h3>
                <p className="text-[11px] text-brand-text-muted leading-relaxed font-light">
                  Direct contact lines open 24/7 to support service booking and track maintenance
                  requests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="relative py-24 bg-zinc-950 overflow-hidden border-b border-brand-border/20 text-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1600&auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-4xl mx-auto px-4 z-10">
          <h2 className="text-3xl md:text-5xl font-sans font-black uppercase text-white tracking-tight mb-6">
            Experience the Veloce Standard
          </h2>
          <p className="text-zinc-400 text-sm max-w-md mx-auto mb-10 font-light leading-relaxed">
            Create an account to gain access to our administrative inventory controls, catalog
            purchase systems, and customized specification records.
          </p>
          <div className="flex gap-4 justify-center items-center flex-wrap">
            <Link
              to="/register"
              className="px-8 py-3.5 bg-brand-red hover:bg-red-600 rounded-xl font-sans font-bold text-xs uppercase tracking-widest text-white shadow-xl shadow-brand-red/15 hover:shadow-brand-red/35 active:scale-95 transition-all cursor-pointer"
            >
              Register Showroom Access
            </Link>
            <Link
              to="/login"
              className="px-8 py-3.5 border border-brand-border/60 hover:border-brand-text bg-brand-surface/40 hover:bg-brand-surface/85 text-brand-text rounded-xl font-sans font-bold text-xs uppercase tracking-widest hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-brand-red text-xs font-black tracking-widest uppercase block mb-3">
              Concierge Desk
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-black uppercase text-brand-text tracking-tight mb-6">
              {"Let's Coordinate Your Showroom Profile"}
            </h2>
            <p className="text-brand-text-muted text-sm font-light leading-relaxed mb-10">
              Submit your inquiry and our elite client services team will coordinate your access
              verification process.
            </p>

            <ul className="space-y-6 text-xs text-brand-text-muted">
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-card border border-brand-border/40 flex items-center justify-center text-brand-red shadow-sm">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="block text-[8px] font-bold text-brand-text uppercase tracking-widest mb-0.5">
                    Telephone
                  </span>
                  <span>(713) 555-0198</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-card border border-brand-border/40 flex items-center justify-center text-brand-red shadow-sm">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="block text-[8px] font-bold text-brand-text uppercase tracking-widest mb-0.5">
                    Email Support
                  </span>
                  <span>concierge@velocauto.com</span>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-card border border-brand-border/40 flex items-center justify-center text-brand-red shadow-sm">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <span className="block text-[8px] font-bold text-brand-text uppercase tracking-widest mb-0.5">
                    Showroom Address
                  </span>
                  <span>2500 West Loop South, Houston, TX 77027</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Form Box */}
          <form
            onSubmit={handleContactSubmit}
            className="bg-brand-card/40 border border-brand-border/40 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-5 w-full"
          >
            <div>
              <label className="block text-[9px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Your Name
              </label>
              <input
                type="text"
                required
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. John Doe"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="name@example.com"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Message Detail
              </label>
              <textarea
                rows="4"
                required
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none resize-none"
                placeholder="Briefly state your spec specifications or inquiry details..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-brand-red hover:bg-red-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default LandingPage;
