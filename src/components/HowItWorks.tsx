import React from 'react';
import { IoCreate, IoSettings, IoDownload, IoCompass } from 'react-icons/io5';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Enter Trip Details',
      desc: 'Tell us your start point, destination, vacation budget, preferred companions, and select your personal highlights.',
      icon: IoCreate,
      color: 'from-blue-500 to-indigo-500'
    },
    {
      num: '02',
      title: 'AI Architecting',
      desc: 'Our AI model analyzes local spots, distance schedules, current weather, and budgets to curate your best journey.',
      icon: IoSettings,
      color: 'from-indigo-500 to-purple-500'
    },
    {
      num: '03',
      title: 'Get Your Dashboard',
      desc: 'Instantly view a day-wise itinerary, budget breakdowns in PKRs, checklist checkers, food advice, and safety scores.',
      icon: IoDownload,
      color: 'from-purple-500 to-pink-500'
    },
    {
      num: '04',
      title: 'Pack & Enjoy!',
      desc: 'Tick off baggage packing, review local tips, and set out on a perfectly organized, hassle-free trip experience.',
      icon: IoCompass,
      color: 'from-pink-500 to-rose-500'
    }
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Four simple steps to transform scatter-brained planning lists into a unified, stunning trip itinerary in seconds.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connector Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-[5.5rem] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-blue-300 via-purple-300 to-rose-300 -z-10 dark:opacity-20" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div 
                  key={idx} 
                  className="group flex flex-col items-center text-center p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 relative hover:-translate-y-2"
                >
                  {/* Floating Number Badge */}
                  <span className={`absolute -top-4 text-xs font-black text-white px-3.5 py-1 rounded-full bg-gradient-to-tr ${step.color} shadow-md`}>
                    {step.num}
                  </span>

                  {/* Icon Wrapper */}
                  <div className={`mt-2 mb-6 p-4 rounded-2xl bg-gradient-to-tr ${step.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Text */}
                  <h3 className="text-lg font-extrabold text-slate-850 dark:text-slate-100 mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-405 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
