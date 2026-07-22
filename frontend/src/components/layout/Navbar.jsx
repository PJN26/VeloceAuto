import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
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

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-brand-bg/90 backdrop-blur-md border-b border-brand-border shadow-2xl py-3' 
        : 'bg-transparent border-b border-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-red to-red-500 flex items-center justify-center shadow-lg shadow-brand-red/30 group-hover:scale-105 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-poppins font-black uppercase tracking-wider text-white">
                Veloce<span className="text-brand-red">Auto</span>
              </span>
            </Link>
 
            {isAuthenticated && user?.role === 'admin' && (
              <Link
                to="/admin"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-poppins font-semibold bg-brand-red/10 text-brand-red border border-brand-red/20 hover:bg-brand-red/20 transition-all cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse"></span>
                Admin Panel
              </Link>
            )}
          </div>
 
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-6">
                <div className="hidden md:flex flex-col items-end text-right">
                  <span className="text-sm font-semibold text-slate-100">{user?.name}</span>
                  <span className="text-xs text-brand-red font-mono capitalize tracking-widest font-semibold">{user?.role}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="relative group overflow-hidden px-4 py-2 rounded-xl bg-brand-surface border border-brand-border hover:border-brand-red/50 text-slate-300 hover:text-white transition-all duration-300 cursor-pointer"
                >
                  <span className="relative z-10 font-medium text-sm flex items-center gap-2">
                    <svg className="w-4 h-4 text-brand-red group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-medium text-brand-muted hover:text-white transition-colors cursor-pointer"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-xl bg-brand-red hover:bg-red-500 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:shadow-brand-red/30 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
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
