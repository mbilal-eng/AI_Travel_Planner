import React from 'react';
import { IoCalendar, IoStatsChart, IoBriefcase, IoRestaurant } from 'react-icons/io5';

export const Features: React.FC = () => {
  const list = [
    {
      title: 'Structured Day Itinerary',
      desc: 'Our planner segments each day into Morning, Afternoon, and Evening activities, estimating local travel rates and landmark coordinates so you stay on schedule.',
      icon: IoCalendar,
      iconColor: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40',
      badge: 'Interactive'
    },
    {
      title: 'Smart Budget Analytics',
      desc: 'No more guessing conversion rates. We project expense estimations in PKR across categories like transport, hotel bookings, local dinners, and shopping.',
      icon: IoStatsChart,
      iconColor: 'text-sky-505 bg-sky-50 dark:bg-sky-955/40',
      badge: 'Accurate'
    },
    {
      title: 'Targeted Packing Assistant',
      desc: 'Get custom packing suggestions based on your travel type (e.g. trekking gear for Adventure vs swimwear for Leisure) and destination climate.',
      icon: IoBriefcase,
      iconColor: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40',
      badge: 'Dynamic'
    },
    {
      title: 'Culinary & Culture Guides',
      desc: 'Discover must-try traditional dishes and top local food spots. Receive essential safety rules, weather summaries, and cultural etiquettes.',
      icon: IoRestaurant,
      iconColor: 'text-amber-500 bg-amber-50 dark:bg-amber-955/40',
      badge: 'Curated'
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900/20 border-y border-slate-200/50 dark:border-slate-800/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Highlights & Core Features
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Powered by advanced natural language inference models that organize trip logistics in complete, digestible segments.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {list.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="group flex flex-col sm:flex-row items-start gap-4 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm hover:shadow-md transition-all duration-200"
              >
                {/* Icon wrapper */}
                <div className={`p-4 rounded-2xl flex-shrink-0 ${item.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Text Content */}
                <div className="space-y-2 flex-grow">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                      {item.title}
                    </h3>
                    <span className="text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
