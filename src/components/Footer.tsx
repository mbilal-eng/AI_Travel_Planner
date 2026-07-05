import React, { useState } from 'react';
import { IoCompass, IoLogoTwitter, IoLogoGithub, IoMail } from 'react-icons/io5';

interface FooterProps {
  onSubscribe: (email: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSubscribe }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please specify a valid email address.');
      return;
    }

    onSubscribe(email);
    setEmail('');
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-16 transition-colors duration-300 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-slate-800">
          
          {/* Logo & Description (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-tr from-indigo-500 to-sky-400 p-2 rounded-xl text-white shadow-md">
                <IoCompass className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-transparent tracking-tight">
                TravelSense<span className="text-indigo-500 font-extrabold">.AI</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
              Your intelligent travel planner agent. Skip spreadsheet calculations and scattered forum reviews. Let AI orchestrate unified itineraries and budgets in seconds.
            </p>
            <div className="flex gap-4.5 pt-2">
              <a href="#" className="hover:text-white transition-colors" aria-label="Twitter"><IoLogoTwitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors" aria-label="GitHub"><IoLogoGithub className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links cluster (3 cols) */}
          <div className="md:col-span-3 space-y-3 sm:space-y-4">
            <h4 className="text-white text-xs font-black uppercase tracking-wider">Quick Navigation</h4>
            <ul className="grid grid-cols-1 gap-2.5 text-xs sm:text-sm font-semibold">
              <li><a href="#home" className="hover:text-indigo-400 transition-colors">Hero Explorer</a></li>
              <li><a href="#plan-form" className="hover:text-indigo-400 transition-colors">Itinerary Form</a></li>
              <li><a href="#how-it-works" className="hover:text-indigo-400 transition-colors">How It Works</a></li>
              <li><a href="#features" className="hover:text-indigo-400 transition-colors">Core Features</a></li>
              <li><a href="#faq" className="hover:text-indigo-400 transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Destinations (2 cols) */}
          <div className="md:col-span-2 space-y-3 sm:space-y-4">
            <h4 className="text-white text-xs font-black uppercase tracking-wider">Famous Valleys</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold">
              <li><span className="text-slate-500 hover:text-indigo-400 transition-colors">Hunza Valley</span></li>
              <li><span className="text-slate-500 hover:text-indigo-400 transition-colors">Swat Valley</span></li>
              <li><span className="text-slate-500 hover:text-indigo-400 transition-colors">Skardu Valley</span></li>
              <li><span className="text-slate-500 hover:text-indigo-400 transition-colors">Istanbul Tour</span></li>
            </ul>
          </div>

          {/* Newsletter (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-black uppercase tracking-wider">Newsletter Hub</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Subscribe to receive weekly curated flight deals, travel safety updates, and regional packing summaries.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="flex rounded-xl overflow-hidden border border-slate-700 bg-slate-950 p-1">
                <input
                  type="text"
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-transparent text-xs text-slate-205 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 flex-shrink-0"
                >
                  <IoMail className="w-3.5 h-3.5" />
                  <span>Join</span>
                </button>
              </div>
              {error && <p className="text-[10px] text-rose-500">{error}</p>}
            </form>
          </div>

        </div>

        {/* Lower row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 text-xs text-slate-500 font-semibold">
          <span>&copy; {new Date().getFullYear()} TravelSense AI. All rights reserved. Designed for intelligent navigation.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
