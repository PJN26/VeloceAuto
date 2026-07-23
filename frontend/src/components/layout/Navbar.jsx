import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const scrollToSection = (id) => {
    const isLandingPage = window.location.pathname === '/';
    if (isLandingPage) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 bg-brand-surface/75 backdrop-blur-xl border-b border-brand-border/40 shadow-2xl ${
        scrolled ? 'py-1.5' : 'py-2.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 group">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 350, damping: 15 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-red to-red-500 flex items-center justify-center shadow-lg shadow-brand-red/30 cursor-pointer"
              >
                <svg
                  className="w-5 h-5 text-white"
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
              </motion.div>
              <span className="text-xl font-poppins font-black uppercase tracking-wider text-brand-text">
                Veloce<span className="text-brand-red">Auto</span>
              </span>
            </Link>

            {isAuthenticated && user?.role === 'admin' && (
              <Link
                to="/admin"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-poppins font-semibold bg-brand-red/10 text-brand-red border border-brand-red/20 hover:bg-brand-red/20 transition-all cursor-pointer animate-in fade-in slide-in-from-left-2 duration-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse"></span>
                Admin Panel
              </Link>
            )}

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-5 ml-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-[10px] font-bold uppercase tracking-widest text-brand-text-muted hover:text-brand-text transition-colors cursor-pointer outline-none"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-[10px] font-bold uppercase tracking-widest text-brand-text-muted hover:text-brand-text transition-colors cursor-pointer outline-none"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('featured')}
                className="text-[10px] font-bold uppercase tracking-widest text-brand-text-muted hover:text-brand-text transition-colors cursor-pointer outline-none"
              >
                Featured
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-[10px] font-bold uppercase tracking-widest text-brand-text-muted hover:text-brand-text transition-colors cursor-pointer outline-none"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-brand-card border border-brand-border/40 text-brand-text-muted hover:text-brand-text hover:border-brand-red/30 transition-all cursor-pointer flex items-center justify-center w-10 h-10"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </motion.button>

            {isAuthenticated ? (
              <div className="flex items-center gap-6">
                <Link
                  to="/profile"
                  className="hidden md:flex flex-col items-end text-right hover:opacity-80 transition-opacity cursor-pointer group"
                >
                  <span className="text-sm font-semibold text-brand-text group-hover:text-brand-red transition-colors">
                    {user?.name}
                  </span>
                  <span className="text-[10px] text-brand-red font-mono uppercase tracking-widest font-semibold">
                    {user?.role}
                  </span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="relative group overflow-hidden px-4 py-2 rounded-xl bg-brand-card border border-brand-border/40 hover:border-brand-red/50 text-brand-text-muted hover:text-brand-text transition-all duration-300 cursor-pointer"
                >
                  <span className="relative z-10 font-medium text-sm flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-brand-red group-hover:text-brand-text transition-colors"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                    Logout
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-medium text-brand-text-muted hover:text-brand-text transition-colors cursor-pointer"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-xl bg-brand-red hover:bg-red-600 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:shadow-brand-red/35 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
