import React, { useState, useEffect } from 'react';
import { 
  IoWallet, IoRestaurant, IoWalk, IoMap, IoCloudy, IoShield, IoDownload, 
  IoBookmark, IoBookmarkOutline, IoCheckmarkCircle, IoCheckmarkCircleOutline, 
  IoBriefcase, IoInformationCircle
} from 'react-icons/io5';
import type { TravelPlan } from '../services/ai';


interface TravelDashboardProps {
  plan: TravelPlan;
  onSavePlan: (plan: TravelPlan) => void;
  isSaved: boolean;
}

export const TravelDashboard: React.FC<TravelDashboardProps> = ({ plan, onSavePlan, isSaved }) => {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'budget' | 'packing' | 'food' | 'tips'>('itinerary');
  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({ 1: true });
  const [packedItems, setPackedItems] = useState<Record<string, boolean>>({});

  // Reset packed items and expand first day when a new plan is loaded
  useEffect(() => {
    setExpandedDays({ 1: true });
    setPackedItems({});
  }, [plan]);

  const toggleDay = (dayNum: number) => {
    setExpandedDays(prev => ({
      ...prev,
      [dayNum]: !prev[dayNum]
    }));
  };

  const togglePackedItem = (item: string) => {
    setPackedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const tabs = [
    { id: 'itinerary', label: 'Itinerary Schedule', icon: IoMap },
    { id: 'budget', label: 'Budget Division', icon: IoWallet },
    { id: 'packing', label: 'Packing Checklist', icon: IoBriefcase },
    { id: 'food', label: 'Food & Dining', icon: IoRestaurant },
    { id: 'tips', label: 'Tips & Safety', icon: IoInformationCircle }
  ] as const;

  return (
    <section id="planner-results" className="py-12 scroll-mt-20 print:p-0 print:border-none">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative transition-all duration-300 print:shadow-none print:border-none">
        
        {/* Banner Section */}
        <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 p-6 sm:p-10 text-white relative overflow-hidden print:bg-none print:text-slate-905 print:p-0 print:border-b">
          {/* Overlay Grid lines for premium feel */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 print:block">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/25 border border-indigo-400/30 text-indigo-300 text-xs font-semibold print:hidden">
                ★ Generated Travel Plan
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{plan.title}</h2>
              <p className="text-slate-300 text-sm max-w-2xl leading-relaxed print:text-slate-600 print:text-xs">
                {plan.overview}
              </p>
            </div>

            {/* Quick action triggers */}
            <div className="flex items-center gap-3 flex-wrap print:hidden">
              <button 
                onClick={() => onSavePlan(plan)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold shadow-md active:scale-95 transition-all ${
                  isSaved 
                    ? 'bg-indigo-600 text-white border border-indigo-500' 
                    : 'bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 dark:bg-slate-805 dark:hover:bg-slate-700 dark:text-white dark:border-slate-700'
                }`}
              >
                {isSaved ? (
                  <>
                    <IoBookmark className="w-4 h-4 text-amber-300" />
                    <span>Saved to local</span>
                  </>
                ) : (
                  <>
                    <IoBookmarkOutline className="w-4 h-4" />
                    <span>Save Itinerary</span>
                  </>
                )}
              </button>
              
              <button 
                onClick={handlePrint}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-md active:scale-95 transition-all"
              >
                <IoDownload className="w-4 h-4" />
                <span>Export PDF</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/10 mt-8 pt-6 relative z-10 print:mt-4 print:pt-4 print:grid-cols-4 print:border-slate-200">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Duration</span>
              <span className="text-base sm:text-lg font-bold mt-0.5 block">{plan.duration} Days ({plan.departureCity} ➔ {plan.destination})</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Travel Mode</span>
              <span className="text-base sm:text-lg font-bold mt-0.5 block">{plan.travelType} • {plan.companions}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Weather Alert</span>
              <span className="text-base sm:text-lg font-bold mt-0.5 block truncate" title={plan.weatherForecast}>{plan.weatherForecast.split('.')[0]}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Budget (PKR)</span>
              <span className="text-base sm:text-lg font-extrabold text-amber-400 print:text-indigo-650 mt-0.5 block">PKR {plan.totalBudgetPKR.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* tabbed navigation (Hidden on Print - all content prints out) */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-905 overflow-x-auto print:hidden">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 font-bold text-xs sm:text-sm whitespace-nowrap focus:outline-none transition-all ${
                  isActive
                    ? 'border-indigo-600 text-indigo-600 bg-white dark:bg-slate-900'
                    : 'border-transparent text-slate-505 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab contents */}
        <div className="p-6 sm:p-10 select-text">
          
          {/* 1. ITINERARY SCHEDULE */}
          <div className={`${activeTab === 'itinerary' ? 'block' : 'hidden'} print:block space-y-6`}>
            <div className="hidden print:block border-b pb-3 mb-6">
              <h3 className="text-xl font-bold text-slate-850">Day-by-Day Travel Schedule</h3>
            </div>
            
            <div className="space-y-4">
              {plan.itinerary.map((day) => {
                const isExpanded = expandedDays[day.dayNumber] !== false;
                return (
                  <div 
                    key={day.dayNumber}
                    className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-sm print:shadow-none print:border-slate-100"
                  >
                    {/* Day Acc Header */}
                    <button
                      onClick={() => toggleDay(day.dayNumber)}
                      className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/60 transition-colors text-left focus:outline-none print:pointer-events-none"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-600 text-white font-extrabold text-xs">
                          {day.dayNumber}
                        </span>
                        <h4 className="font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-150">
                          {day.title}
                        </h4>
                      </div>
                      <span className="text-xs font-semibold text-indigo-500 whitespace-nowrap print:hidden">
                        {isExpanded ? 'Collapse' : 'Expand Details'}
                      </span>
                    </button>

                    {/* Day activities */}
                    {isExpanded && (
                      <div className="p-4 sm:p-6 border-t border-slate-105 dark:border-slate-805 space-y-4">
                        {day.activities.map((act, actIdx) => (
                          <div 
                            key={actIdx} 
                            className="flex gap-4 items-start relative before:absolute before:left-4 before:top-8 before:bottom-0 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800 last:before:hidden py-1"
                          >
                            {/* Time badge */}
                            <span 
                              className={`w-10 sm:w-20 px-2 py-1 text-[9px] sm:text-xs font-extrabold uppercase tracking-wider text-center rounded-lg flex-shrink-0 ${
                                act.time === 'Morning' 
                                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-390' 
                                  : act.time === 'Afternoon'
                                  ? 'bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-350'
                                  : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-350'
                              }`}
                            >
                              {act.time}
                            </span>

                            {/* Activity contents */}
                            <div className="flex-grow space-y-1.5 pt-0.5">
                              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                                <span className="font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                                  <IoWalk className="text-slate-400 w-4 h-4" /> {act.location}
                                </span>
                                <span className="text-[10px] sm:text-xs font-bold text-indigo-650 bg-indigo-50 dark:text-indigo-300 dark:bg-indigo-950 px-2 py-0.5 rounded-md">
                                  {act.costEstimate}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pr-2">
                                {act.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. BUDGET DIVISION */}
          <div className={`${activeTab === 'budget' ? 'block' : 'hidden'} print:block space-y-8`}>
            <div className="hidden print:block border-b pb-3 mb-6">
              <h3 className="text-xl font-bold text-slate-850">Estimated Budget Breakdown</h3>
              <p className="text-xs text-slate-500 mt-1">Estimations calculated dynamically based on total budget input of PKR {plan.totalBudgetPKR.toLocaleString()}.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Graphic Chart (Styled Progress Bars/Toggles) */}
              <div className="md:col-span-7 space-y-5">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-2">Category Wise Distribution</h4>
                
                {plan.budgetBreakdown.map((item) => (
                  <div key={item.category} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs sm:text-sm font-bold">
                      <span className="text-slate-700 dark:text-slate-350">{item.category} ({item.percentage}%)</span>
                      <span className="text-slate-900 dark:text-white">PKR {item.amount.toLocaleString()}</span>
                    </div>
                    
                    {/* Progress Bar Container */}
                    <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner flex">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${
                          item.category.includes('Accommodation') 
                            ? 'bg-indigo-600'
                            : item.category.includes('Transport') 
                            ? 'bg-sky-400'
                            : item.category.includes('Food') 
                            ? 'bg-amber-400'
                            : item.category.includes('Activities') 
                            ? 'bg-emerald-500'
                            : 'bg-rose-500'
                        }`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats highlights Card */}
              <div className="md:col-span-5 bg-slate-50 dark:bg-slate-850 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 print:border-slate-100 print:bg-none">
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">Budgeting Suggestions</h4>
                <ul className="space-y-3.5 text-xs text-slate-500 dark:text-slate-400">
                  <li className="flex gap-2">
                    <span className="text-indigo-500 font-extrabold">•</span>
                    <span>Allocate <strong>PKR {plan.budgetBreakdown.find(b => b.category.includes('Accommodation'))?.amount.toLocaleString()}</strong> towards comfortable, well-reviewed hotels/guesthouses for higher rest quality.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-550 font-extrabold">•</span>
                    <span>Book long distance transit tickets at least 2 weeks in advance to save on transport items.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-500 font-extrabold">•</span>
                    <span>Keep some emergency cash outside digital bank balance in case cell service is limited.</span>
                  </li>
                </ul>
                
                <div className="border-t border-slate-205 dark:border-slate-750 pt-4 mt-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">Projected Savings Buffer</span>
                  <span className="text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-950 px-2 py-1 rounded">~10% (PKR {(plan.totalBudgetPKR * 0.1).toLocaleString()})</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. PACKING CHECKLIST */}
          <div className={`${activeTab === 'packing' ? 'block' : 'hidden'} print:block space-y-6`}>
            <div className="hidden print:block border-b pb-3 mb-6">
              <h3 className="text-xl font-bold text-slate-850">Your Trip Packing Assistant</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {plan.packingChecklist.map((category, catIdx) => (
                <div 
                  key={catIdx}
                  className="p-5 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl print:border-slate-100 print:bg-none"
                >
                  <h4 className="text-xs font-black uppercase text-indigo-500 dark:text-amber-450 tracking-wider mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">
                    {category.categoryName}
                  </h4>
                  
                  <div className="space-y-2.5">
                    {category.items.map((item, itemIdx) => {
                      const isPacked = !!packedItems[item];
                      return (
                        <button
                          key={itemIdx}
                          type="button"
                          onClick={() => togglePackedItem(item)}
                          className="w-full flex items-center gap-3 text-left focus:outline-none group select-none py-1 print:pointer-events-none"
                        >
                          {isPacked ? (
                            <IoCheckmarkCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          ) : (
                            <IoCheckmarkCircleOutline className="w-5 h-5 text-slate-300 dark:text-slate-700 group-hover:text-emerald-500 flex-shrink-0" />
                          )}
                          <span className={`text-xs sm:text-sm font-semibold transition-all ${
                            isPacked ? 'line-through text-slate-400 dark:text-slate-600' : 'text-slate-700 dark:text-slate-300'
                          }`}>
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. FOOD & DINING */}
          <div className={`${activeTab === 'food' ? 'block' : 'hidden'} print:block space-y-8`}>
            <div className="hidden print:block border-b pb-3 mb-6">
              <h3 className="text-xl font-bold text-slate-850">Culinary & Dining Guide</h3>
            </div>

            <div className="space-y-6">
              {/* Local specialties */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Traditional Specialties to Sample</h4>
                <div className="flex flex-wrap gap-2.5">
                  {plan.foodRecommendations.dishes.map((dish, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white dark:bg-slate-900 dark:border-slate-800 text-xs font-bold text-slate-705 dark:text-slate-300 shadow-sm"
                    >
                      🍴 {dish}
                    </span>
                  ))}
                </div>
              </div>

              {/* Spots */}
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Recommended Food Spots</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {plan.foodRecommendations.spots.map((spot, i) => (
                    <div 
                      key={i}
                      className="p-5 border border-slate-200 dark:border-slate-805 bg-slate-50/50 dark:bg-slate-900/60 rounded-2xl space-y-2 print:border-slate-100 print:bg-none"
                    >
                      <div className="flex justify-between items-start">
                        <h5 className="font-extrabold text-sm sm:text-base text-slate-800 dark:text-slate-200">{spot.name}</h5>
                        <span className="text-[10px] font-bold text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/40 px-2 py-0.5 rounded">Top Food Spot</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {spot.description}
                      </p>
                      <div className="border-t border-slate-200/50 dark:border-slate-800/50 pt-2.5 mt-2.5 text-xs">
                        <span className="font-bold text-slate-450">Try: </span>
                        <span className="font-extrabold text-slate-700 dark:text-slate-305">{spot.dishSuggestion}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 5. TIPS & SAFETY */}
          <div className={`${activeTab === 'tips' ? 'block' : 'hidden'} print:block space-y-6`}>
            <div className="hidden print:block border-b pb-3 mb-6">
              <h3 className="text-xl font-bold text-slate-850">Advisor and Safety Guidelines</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              {/* Ratings */}
              <div className="sm:col-span-4 bg-slate-50 dark:bg-slate-850 p-5 rounded-2xl space-y-5 border border-slate-200 dark:border-slate-800 print:border-slate-100 print:bg-none">
                <div className="text-center space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Estimated Safety Index</span>
                  <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 flex items-center justify-center gap-1.5">
                    <IoShield className="w-5 h-5" />
                    <span>{plan.safetyRating}</span>
                  </div>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-750 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-slate-400">Weather Forecast</span>
                    <span className="text-indigo-500 flex items-center gap-1"><IoCloudy /> Active</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-405 italic leading-relaxed">
                    {plan.weatherForecast}
                  </p>
                </div>
              </div>

              {/* Guidelines / Tips lists */}
              <div className="sm:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Travel Tips */}
                <div>
                  <h4 className="text-xs font-black uppercase text-indigo-500 dark:text-amber-450 tracking-wider mb-3.5 border-b pb-1">Essential Travel Tips</h4>
                  <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
                    {plan.travelTips.map((tip, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-indigo-500 font-extrabold">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Safety rules */}
                <div>
                  <h4 className="text-xs font-black uppercase text-rose-500 tracking-wider mb-3.5 border-b pb-1">Safety Guidelines</h4>
                  <ul className="space-y-2.5 text-xs text-slate-550 dark:text-slate-400">
                    {plan.safetyGuidelines.map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-rose-500 font-extrabold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
        
      </div>
    </section>
  );
};
