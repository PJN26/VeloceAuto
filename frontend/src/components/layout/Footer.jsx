import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-brand-bg border-t border-brand-border/30 pt-20 pb-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-red to-red-500 flex items-center justify-center shadow-lg shadow-brand-red/35">
                <svg
                  className="w-4.5 h-4.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="text-base font-poppins font-black uppercase tracking-wider text-brand-text">
                Veloce<span className="text-brand-red">Auto</span>
              </span>
            </Link>
            <p className="text-brand-text-muted text-xs leading-relaxed mt-2 max-w-xs font-light">
              {
                "We're more than a dealership. We're your luxury automotive partner for life. Dedicated to engineering, performance, and style."
              }
            </p>
            <div className="flex items-center gap-3.5 mt-2">
              <a
                href="#"
                className="w-8.5 h-8.5 rounded-lg bg-brand-card border border-brand-border/40 flex items-center justify-center text-brand-text-muted hover:text-white hover:bg-brand-red transition-all cursor-pointer shadow-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-8.5 h-8.5 rounded-lg bg-brand-card border border-brand-border/40 flex items-center justify-center text-brand-text-muted hover:text-white hover:bg-brand-red transition-all cursor-pointer shadow-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-8.5 h-8.5 rounded-lg bg-brand-card border border-brand-border/40 flex items-center justify-center text-brand-text-muted hover:text-white hover:bg-brand-red transition-all cursor-pointer shadow-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-text">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3 text-xs text-brand-text-muted font-light">
              <li>
                <Link
                  to="/dashboard"
                  className="hover:text-brand-red transition-colors cursor-pointer"
                >
                  Vehicle Inventory
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-brand-red transition-colors cursor-pointer">
                  Access Showroom
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:text-brand-red transition-colors cursor-pointer"
                >
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-text">
              Customer Care
            </h4>
            <ul className="flex flex-col gap-3 text-xs text-brand-text-muted font-light">
              <li>
                <span className="block font-bold text-brand-text uppercase tracking-wider text-[9px] mb-0.5">
                  Support line:
                </span>
                (713) 555-0198
              </li>
              <li>
                <span className="block font-bold text-brand-text uppercase tracking-wider text-[9px] mb-0.5">
                  Email support:
                </span>
                info@velocauto.com
              </li>
              <li>
                <span className="block font-bold text-brand-text uppercase tracking-wider text-[9px] mb-0.5">
                  Showroom address:
                </span>
                2500 West Loop South, Houston, TX 77027
              </li>
            </ul>
          </div>

          {/* Operation Hours */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-brand-text">
              Showroom Hours
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-brand-text-muted font-light">
              <li className="flex justify-between">
                <span>Mon - Sat:</span>
                <span className="font-semibold text-brand-text">9:00 AM - 7:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-semibold text-brand-text">Closed</span>
              </li>
              <li className="border-t border-brand-border/30 my-2 pt-2"></li>
              <li className="flex justify-between">
                <span>Service Hours:</span>
                <span className="font-semibold text-brand-text">Mon - Sat: 7am - 6pm</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row copyright */}
        <div className="border-t border-brand-border/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-brand-text-muted font-mono tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} VeloceAuto Group. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-brand-red transition-colors cursor-pointer">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-brand-red transition-colors cursor-pointer">
              Terms of Use
            </a>
            <a href="#" className="hover:text-brand-red transition-colors cursor-pointer">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
