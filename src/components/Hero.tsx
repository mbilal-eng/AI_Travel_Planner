import React from 'react';
import { IoSparkles, IoShieldCheckmark, IoFlash } from 'react-icons/io5';
import heroImg from '../assets/hero.png';


export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative py-12 md:py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-indigo-50/50 via-white to-transparent dark:from-slate-900/30 dark:via-slate-950 dark:to-transparent">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-200/40 dark:bg-indigo-900/20 rounded-full filter blur-3xl pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-sky-200/40 dark:bg-sky-900/10 rounded-full filter blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
            {/* Tagline */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 text-indigo-600 dark:text-indigo-305 text-xs font-semibold mb-6 animate-bounce">
              <IoSparkles className="w-4.5 h-4.5 text-indigo-500" />
              <span>Next-Gen Travel Planning AI Agent</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none mb-6">
              Plan Your Perfect Trip{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-sky-400 bg-clip-text text-transparent">
                With AI Instantly
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mb-8 leading-relaxed">
              Skip hours of research. TravelSense AI analyzes your departure city, destination, budget, companion details, and personal interests to design custom day-by-day itineraries, packing guides, local food spots, and realistic budget calculations in seconds.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
              <a
                href="#plan-form"
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-500 hover:to-sky-400 text-white font-bold rounded-2xl shadow-xl hover:shadow-indigo-505/30 hover:scale-103 active:scale-95 transition-all text-center"
              >
                Plan Your Trip
              </a>
              <a
                href="#how-it-works"
                className="px-8 py-4 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-205 font-bold rounded-2xl border border-slate-200 dark:border-slate-800 hover:scale-103 active:scale-95 transition-all text-center flex items-center justify-center gap-2"
              >
                See How It Works
              </a>
            </div>

            {/* Micro Stats */}
            <div className="grid grid-cols-3 gap-6 sm:gap-10 border-t border-slate-200 dark:border-slate-800 pt-8 w-full max-w-lg">
              <div>
                <dt className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">100%</dt>
                <dd className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Free to Use</dd>
              </div>
              <div>
                <dt className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Instant</dt>
                <dd className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">AI Output</dd>
              </div>
              <div>
                <dt className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">PKR</dt>
                <dd className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Smart Budgets</dd>
              </div>
            </div>
          </div>

          {/* Illustration Container */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Frame Background Glow */}
            <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-tr from-indigo-500/20 to-sky-400/20 blur-xl pointer-events-none -z-10" />
            
            <div className="relative border border-slate-205/60 dark:border-slate-800/80 p-4 bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden hover:scale-102 transition-transform duration-500">
              <img
                src={heroImg}
                alt="AI Travel Planner Dashboard Preview"
                className="rounded-[1.8rem] w-full max-w-md lg:max-w-none h-auto object-cover"
                loading="eager"
              />
              
              {/* Overlapping Floating Badges for a Premium UX */}
              <div className="absolute bottom-8 -left-2 bg-white/95 dark:bg-slate-900/95 p-3 rounded-2xl shadow-xl flex items-center gap-2 border border-slate-100 dark:border-slate-800 animate-pulse">
                <div className="bg-emerald-500 text-white p-1.5 rounded-lg">
                  <IoShieldCheckmark className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Safety Index</div>
                  <div className="text-xs font-bold text-slate-850 dark:text-slate-200">Verified Guidelines</div>
                </div>
              </div>

              <div className="absolute top-8 -right-2 bg-white/95 dark:bg-slate-905/95 p-3 rounded-2xl shadow-xl flex items-center gap-2 border border-slate-100 dark:border-slate-800">
                <div className="bg-amber-500 text-white p-1.5 rounded-lg">
                  <IoFlash className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Fast Response</div>
                  <div className="text-xs font-bold text-slate-855 dark:text-slate-200">Plan under 3s</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
