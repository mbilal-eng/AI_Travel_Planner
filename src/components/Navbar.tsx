import React, { useState } from 'react';
import { IoCompass, IoMoon, IoSunny, IoMenu, IoClose, IoBookmark } from 'react-icons/io5';
import type { TravelPlan } from '../services/ai';


interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  savedPlans: TravelPlan[];
  onSelectSavedPlan: (plan: TravelPlan) => void;
  onClearSavedPlans: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  toggleDarkMode,
  savedPlans,
  onSelectSavedPlan,
  onClearSavedPlans
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedDropdownOpen, setSavedDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Plan Trip', href: '#plan-form' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Features', href: '#features' },
    { name: 'FAQ', href: '#faq' }
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-tr from-indigo-500 to-sky-400 p-2 rounded-xl text-white shadow-md group-hover:rotate-12 transition-transform duration-300">
                <IoCompass className="w-6 h-6" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-slate-900 to-indigo-700 dark:from-white dark:to-indigo-300 bg-clip-text text-transparent tracking-tight">
                TravelSense<span className="text-indigo-500 font-extrabold">.AI</span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-indigo-500 dark:text-slate-300 dark:hover:text-amber-400 hover:scale-105 transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Actions (Buttons, Theme, Saved Trips) */}
          <div className="hidden md:flex items-center gap-4">
            {/* Saved Trips Dropdown */}
            <div className="relative">
              <button
                onClick={() => setSavedDropdownOpen(!savedDropdownOpen)}
                className="relative flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-500 dark:text-slate-200 dark:hover:text-indigo-300 bg-slate-100 hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-slate-700/60 rounded-xl transition-all"
              >
                <IoBookmark className="w-4 h-4 text-indigo-500" />
                <span>Saved Trips</span>
                {savedPlans.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white shadow-md animate-pulse">
                    {savedPlans.length}
                  </span>
                )}
              </button>

              {savedDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 origin-top-right rounded-2xl bg-white dark:bg-slate-800 p-2 shadow-2xl ring-1 ring-black/5 dark:ring-white/10 focus:outline-none divide-y divide-slate-100 dark:divide-slate-750">
                  <div className="px-3 py-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Itineraries</span>
                    {savedPlans.length > 0 && (
                      <button 
                        onClick={() => {
                          onClearSavedPlans();
                          setSavedDropdownOpen(false);
                        }}
                        className="text-[10px] text-rose-500 hover:underline font-semibold"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="py-1 max-h-60 overflow-y-auto">
                    {savedPlans.length === 0 ? (
                      <div className="px-3 py-6 text-center text-sm text-slate-400 dark:text-slate-500">
                        No saved travel plans yet.
                      </div>
                    ) : (
                      savedPlans.map((plan, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            onSelectSavedPlan(plan);
                            setSavedDropdownOpen(false);
                            // Scroll to result zone
                            const resultEl = document.getElementById('planner-results');
                            if (resultEl) resultEl.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-705 flex flex-col gap-1 transition-all"
                        >
                          <span className="text-xs font-semibold text-indigo-500 dark:text-amber-400 uppercase tracking-widest">{plan.destination}</span>
                          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{plan.title}</span>
                          <span className="text-[10px] text-slate-400">{plan.duration} Days • {plan.travelType}</span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-amber-400 hover:rotate-12 transition-all duration-300"
              aria-label="Toggle Theme"
            >
              {darkMode ? <IoSunny className="w-5 h-5" /> : <IoMoon className="w-5 h-5" />}
            </button>

            {/* Global CTA */}
            <a
              href="#plan-form"
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-500 hover:to-sky-400 text-white text-sm font-semibold rounded-xl shadow-lg hover:shadow-indigo-500/20 active:scale-95 transition-all text-center"
            >
              Plan a Trip
            </a>
          </div>

          {/* Mobile Right Icons (Theme, Menu) */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-amber-450"
            >
              {darkMode ? <IoSunny className="w-5 h-5" /> : <IoMoon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-150 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
            >
              {mobileMenuOpen ? <IoClose className="w-6 h-6" /> : <IoMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-6 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-amber-400"
            >
              {link.name}
            </a>
          ))}
          
          <div className="border-t border-slate-200 dark:border-slate-850 my-2 pt-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <IoBookmark className="text-indigo-500" /> Saved Trips ({savedPlans.length})
              </span>
              {savedPlans.length > 0 && (
                <button
                  onClick={() => {
                    onClearSavedPlans();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs text-rose-500 hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>
            
            <div className="flex flex-col gap-2 max-h-40 overflow-y-auto">
              {savedPlans.length === 0 ? (
                <div className="text-xs text-slate-400 py-2">No saved itineraries.</div>
              ) : (
                savedPlans.map((plan, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectSavedPlan(plan);
                      setMobileMenuOpen(false);
                      const resultEl = document.getElementById('planner-results');
                      if (resultEl) resultEl.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full text-left px-3 py-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg flex justify-between items-center"
                  >
                    <div>
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">{plan.title}</div>
                      <div className="text-[10px] text-slate-400">{plan.destination} • {plan.duration} Days</div>
                    </div>
                    <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">View</span>
                  </button>
                ))
              )}
            </div>
          </div>

          <a
            href="#plan-form"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3 bg-indigo-650 hover:bg-indigo-600 text-white text-center font-semibold rounded-xl shadow-md text-sm"
          >
            Create Travel Plan
          </a>
        </div>
      )}
    </nav>
  );
};
