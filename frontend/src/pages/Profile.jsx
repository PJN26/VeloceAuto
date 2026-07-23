import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

function Profile() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-red"></div>
      </div>
    );
  }

  // Format joined date
  const joinedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Unknown';

  // Get initials for avatar
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-brand-red/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-brand-red/5 blur-3xl pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-brand-card/40 backdrop-blur-xl border border-brand-border/40 rounded-3xl overflow-hidden shadow-2xl z-10 relative"
      >
        {/* Banner with brand red gradient */}
        <div className="h-32 bg-gradient-to-r from-zinc-950 via-brand-border/20 to-brand-red/10 border-b border-brand-border/30 relative">
          <span className="absolute bottom-4 right-6 text-[10px] text-brand-text-muted font-mono tracking-widest uppercase">
            Account Profile
          </span>
        </div>

        {/* Profile Info Content */}
        <div className="px-8 pb-8 pt-0 relative">
          {/* Avatar floating above */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-12 mb-8 gap-4">
            <div className="flex items-end gap-5">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-brand-red to-red-500 flex items-center justify-center shadow-xl shadow-brand-red/20 border-4 border-brand-surface text-2xl font-black text-white uppercase tracking-tight">
                {getInitials(user.name)}
              </div>
              <div className="pb-1">
                <h1 className="text-2xl font-black text-brand-text uppercase tracking-tight">
                  {user.name}
                </h1>
                <span className="text-xs text-brand-red font-mono uppercase tracking-widest font-semibold bg-brand-red/10 border border-brand-red/20 px-2 py-0.5 rounded-md inline-block mt-1">
                  {user.role}
                </span>
              </div>
            </div>

            <Link
              to={user.role === 'admin' ? '/admin' : '/dashboard'}
              className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest text-white bg-brand-red hover:bg-red-600 transition-colors shadow-lg shadow-brand-red/15 hover:shadow-brand-red/35 active:scale-95 cursor-pointer self-start sm:self-end"
            >
              Showroom Catalog
            </Link>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-brand-border/30 pt-8">
            <div className="space-y-1 bg-brand-surface/40 border border-brand-border/30 p-5 rounded-2xl">
              <span className="text-[10px] text-brand-text-muted uppercase tracking-widest font-bold block mb-1">
                Full Name
              </span>
              <span className="text-base font-semibold text-brand-text">{user.name}</span>
            </div>

            <div className="space-y-1 bg-brand-surface/40 border border-brand-border/30 p-5 rounded-2xl">
              <span className="text-[10px] text-brand-text-muted uppercase tracking-widest font-bold block mb-1">
                Email Address
              </span>
              <span className="text-base font-semibold text-brand-text break-all">{user.email}</span>
            </div>

            <div className="space-y-1 bg-brand-surface/40 border border-brand-border/30 p-5 rounded-2xl">
              <span className="text-[10px] text-brand-text-muted uppercase tracking-widest font-bold block mb-1">
                System Role
              </span>
              <span className="text-base font-semibold text-brand-text capitalize">{user.role}</span>
            </div>

            <div className="space-y-1 bg-brand-surface/40 border border-brand-border/30 p-5 rounded-2xl">
              <span className="text-[10px] text-brand-text-muted uppercase tracking-widest font-bold block mb-1">
                Member Since
              </span>
              <span className="text-base font-semibold text-brand-text">{joinedDate}</span>
            </div>
          </div>

          {/* Security & Access Section */}
          <div className="mt-8 border-t border-brand-border/30 pt-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text mb-4">
              Permissions & Authorized Access
            </h3>
            <div className="text-xs text-brand-text-muted leading-relaxed space-y-2">
              <p>
                As a registered <strong className="text-brand-red capitalize">{user.role}</strong>,
                your account is authorized to:
              </p>
              <ul className="list-disc list-inside pl-2 space-y-1.5 font-medium text-brand-text/80">
                {user.role === 'admin' ? (
                  <>
                    <li>Add, modify, and manage showroom vehicle catalog profiles.</li>
                    <li>Update inventory stock and restock vehicle profiles.</li>
                    <li>Perform vehicle purchases and simulated sales.</li>
                  </>
                ) : user.role === 'manager' ? (
                  <>
                    <li>Add and modify showroom vehicle catalog profiles.</li>
                    <li>Perform vehicle purchases and simulated sales.</li>
                  </>
                ) : (
                  <>
                    <li>Browse and search the public and active vehicle showroom inventory catalog.</li>
                    <li>Execute instant vehicle purchase orders (showroom simulation).</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Profile;
