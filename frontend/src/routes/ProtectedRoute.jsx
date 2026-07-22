import React from 'react';
import { Navigate, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-brand-red/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-brand-red rounded-full animate-spin"></div>
        </div>
        <p className="mt-4 text-brand-text-muted font-medium tracking-wide animate-pulse">
          Initializing session...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check if role authorization restrictions apply
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return (
      <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col transition-colors duration-300">
        <Navbar />
        <main className="flex-grow flex items-center justify-center px-4 relative overflow-hidden">
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-brand-red/5 blur-3xl pointer-events-none"></div>
          <div className="bg-brand-card/40 backdrop-blur-xl border border-brand-border/40 max-w-md w-full rounded-3xl p-8 text-center shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-black text-brand-text tracking-tight uppercase mb-2">
              Access Denied
            </h1>
            <p className="text-brand-text-muted text-sm mb-8 leading-relaxed">
              {
                'You do not have the required administrative permissions to access the Admin Panel dashboard.'
              }
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest text-white bg-brand-red hover:bg-red-600 transition-all shadow-lg shadow-brand-red/15 hover:shadow-brand-red/35 active:scale-95 cursor-pointer"
            >
              Back to Dashboard
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col transition-colors duration-300">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default ProtectedRoute;
