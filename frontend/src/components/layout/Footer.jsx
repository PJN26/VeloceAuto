import React from 'react';

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:flex md:justify-between md:items-center">
        <p className="text-sm text-slate-500">
          &copy; {new Date().getFullYear()} VeloceAuto Corp. All rights reserved.
        </p>
        <div className="mt-4 md:mt-0 flex justify-center space-x-6 text-sm text-slate-400">
          <a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">Contact Support</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
