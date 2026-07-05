import React, { useState } from 'react';
import { 
  IoLocation, IoAirplane, IoCash, IoCalendar, IoSettingsOutline,
  IoCompass, IoFootsteps, IoRestaurant, IoCamera, IoCart, 
  IoEllipsisHorizontalCircle, IoCheckmarkCircle, IoPeople, IoChevronDown, IoChevronUp,
  IoSparkles
} from 'react-icons/io5';
import type { PlannerInputs } from '../services/ai';

interface TravelFormProps {
  onGenerate: (inputs: PlannerInputs) => void;
  isLoading: boolean;
}

export const TravelForm: React.FC<TravelFormProps> = ({ onGenerate, isLoading }) => {
  const [departureCity, setDepartureCity] = useState('');
  const [destination, setDestination] = useState('');
  const [budgetPKR, setBudgetPKR] = useState(150000);
  const [days, setDays] = useState(3);
  
  // Single selection options
  const [travelType, setTravelType] = useState('Adventure');
  const [companions, setCompanions] = useState('Solo');

  // Multi-selection interests
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Hiking', 'Photography', 'Food']);

  // API Config state
  const [showConfig, setShowConfig] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [apiProvider, setApiProvider] = useState<'groq' | 'openai'>('groq');

  // Validation state
  const [errors, setErrors] = useState<Record<string, string>>({});

  const interestOptions = [
    { name: 'Hiking', icon: IoFootsteps },
    { name: 'History', icon: IoCompass },
    { name: 'Food', icon: IoRestaurant },
    { name: 'Photography', icon: IoCamera },
    { name: 'Shopping', icon: IoCart },
    { name: 'Nature & Parks', icon: IoEllipsisHorizontalCircle }
  ];

  const travelTypes = [
    { name: 'Adventure', icon: '🏔️', description: 'Treks & outdoor actions' },
    { name: 'Leisure', icon: '🏖️', description: 'Relaxing, beaches & resorts' },
    { name: 'Cultural', icon: '🏛️', description: 'Museums, monuments & history' },
    { name: 'Business', icon: '💼', description: 'Work, network & quick stays' },
    { name: 'Honeymoon', icon: '💖', description: 'Romantic spots & dining' }
  ];

  const companionsOptions = [
    { name: 'Solo', icon: '🚶', description: 'Independent exploration' },
    { name: 'Couple', icon: '👫', description: 'Travel with your partner' },
    { name: 'Family', icon: '👨', description: 'Kid-friendly, safe actions' },
    { name: 'Friends', icon: '👥', description: 'Shared budget, group fun' }
  ];

  const toggleInterest = (interestName: string) => {
    if (selectedInterests.includes(interestName)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interestName));
    } else {
      setSelectedInterests([...selectedInterests, interestName]);
    }
  };

  const handleDayChange = (amount: number) => {
    setDays(prev => Math.min(14, Math.max(1, prev + amount)));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!departureCity.trim()) newErrors.departureCity = 'Departure city is required.';
    if (!destination.trim()) newErrors.destination = 'Destination is required.';
    if (budgetPKR <= 0) newErrors.budget = 'Please enter a valid budget.';
    if (selectedInterests.length === 0) newErrors.interests = 'Select at least one interest.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    onGenerate({
      departureCity,
      destination,
      budgetPKR,
      days,
      travelType,
      companions,
      interests: selectedInterests,
      apiKey: apiKey.trim() || undefined,
      apiProvider
    });
  };

  return (
    <section id="plan-form" className="py-12 bg-slate-50 dark:bg-slate-900/40 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-4xl mx-auto px-6 sm:px-10 shadow-xl transition-all duration-300">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-slate-905 dark:text-white mb-2">Configure Your Journey</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Fill in your specifications to generate a highly tailored itinerary in seconds.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Core Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Departure City */}
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
              <IoAirplane className="text-indigo-500" /> Departure City
            </label>
            <input
              type="text"
              placeholder="e.g. Karachi, Lahore, Islamabad"
              value={departureCity}
              onChange={(e) => setDepartureCity(e.target.value)}
              className={`w-full px-4 py-3.5 bg-white dark:bg-slate-950 border rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 dark:text-slate-100 transition-all ${
                errors.departureCity ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-550'
              }`}
            />
            {errors.departureCity && <p className="text-xs text-rose-500 mt-1">{errors.departureCity}</p>}
          </div>

          {/* Destination */}
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
              <IoLocation className="text-indigo-500" /> Target Destination
            </label>
            <input
              type="text"
              placeholder="e.g. Hunza Valley, Swat, Istanbul, Tokyo"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className={`w-full px-4 py-3.5 bg-white dark:bg-slate-950 border rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 dark:text-slate-100 transition-all ${
                errors.destination ? 'border-rose-550 focus:border-rose-500' : 'border-slate-205 dark:border-slate-800 focus:border-indigo-550'
              }`}
            />
            {errors.destination && <p className="text-xs text-rose-500 mt-1">{errors.destination}</p>}
          </div>
        </div>

        {/* Days and Target Budget */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
          {/* Days */}
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
              <IoCalendar className="text-indigo-500" /> Trim Duration (Days)
            </label>
            <div className="flex items-center justify-between border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-2.5 rounded-2xl shadow-sm">
              <button
                type="button"
                onClick={() => handleDayChange(-1)}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950 text-slate-600 dark:text-indigo-400 font-bold active:scale-90 transition-transform"
              >
                -
              </button>
              <span className="text-lg font-bold text-slate-800 dark:text-slate-100">{days} {days === 1 ? 'Day' : 'Days'}</span>
              <button
                type="button"
                onClick={() => handleDayChange(1)}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950 text-slate-600 dark:text-indigo-400 font-bold active:scale-90 transition-transform"
              >
                +
              </button>
            </div>
          </div>

          {/* Budget in PKR */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <IoCash className="text-indigo-500" /> Target Budget (PKR)
              </label>
              <span className="text-sm font-extrabold text-indigo-650 dark:text-amber-400 bg-indigo-50 dark:bg-indigo-950/50 px-2.5 py-1 rounded-lg">
                PKR {budgetPKR.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="30000"
              max="1500000"
              step="10000"
              value={budgetPKR}
              onChange={(e) => setBudgetPKR(Number(e.target.value))}
              className="w-full h-2 bg-slate-205 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            {/* Quick selectors for Budget */}
            <div className="flex gap-2 mt-2.5 overflow-x-auto pb-1">
              {[50000, 150000, 350000, 750000].map((quickVal) => (
                <button
                  key={quickVal}
                  type="button"
                  onClick={() => setBudgetPKR(quickVal)}
                  className={`text-[10px] px-2.5 py-1.5 rounded-lg border font-bold pointer whitespace-nowrap transition-all ${
                    budgetPKR === quickVal 
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' 
                      : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  PKR {(quickVal/1000)}k
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Travel Type Selection */}
        <div>
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2.5">
            Select Your Travel Vibe
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {travelTypes.map((type) => (
              <button
                key={type.name}
                type="button"
                onClick={() => setTravelType(type.name)}
                className={`flex flex-col items-center justify-between p-3.5 rounded-2xl border text-center transition-all ${
                  travelType === type.name
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-350 shadow-md ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-705 dark:text-slate-300'
                }`}
              >
                <span className="text-2xl mb-1.5">{type.icon}</span>
                <span className="text-xs font-bold block">{type.name}</span>
                <span className="text-[9px] text-slate-400 mt-1 hidden sm:block leading-tight">{type.description}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Companions Options */}
        <div>
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2.5 flex items-center gap-1.5">
            <IoPeople className="text-indigo-500" /> Travel Companions
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {companionsOptions.map((opt) => (
              <button
                key={opt.name}
                type="button"
                onClick={() => setCompanions(opt.name)}
                className={`flex flex-col items-center p-3 rounded-2xl border text-center transition-all ${
                  companions === opt.name
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-350 shadow-md ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="text-2xl mb-1.5">{opt.icon}</span>
                <span className="text-xs font-bold block">{opt.name}</span>
                <span className="text-[9px] text-slate-400 mt-0.5 leading-tight">{opt.description}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div>
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
            Interests & Highlights (Select multiple)
          </label>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((opt) => {
              const Icon = opt.icon;
              const isSelected = selectedInterests.includes(opt.name);
              return (
                <button
                  key={opt.name}
                  type="button"
                  onClick={() => toggleInterest(opt.name)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-600 text-white font-extrabold shadow-md'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-indigo-500'}`} />
                  <span>{opt.name}</span>
                </button>
              );
            })}
          </div>
          {errors.interests && <p className="text-xs text-rose-500 mt-1">{errors.interests}</p>}
        </div>

        {/* API key toggle accordion */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-950">
          <button
            type="button"
            onClick={() => setShowConfig(!showConfig)}
            className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-900/50 text-sm font-bold text-slate-700 dark:text-slate-350 hover:bg-slate-100 transition-colors"
          >
            <div className="flex items-center gap-2 text-xs">
              <IoSettingsOutline className={`w-4 h-4 text-indigo-500 ${showConfig ? 'rotate-45' : ''} transition-transform`} />
              <span>Configure Personal AI Engine (Optional)</span>
            </div>
            {showConfig ? <IoChevronUp className="w-4 h-4" /> : <IoChevronDown className="w-4 h-4" />}
          </button>
          
          {showConfig && (
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-4 animate-slideDown">
              <p className="text-xs text-slate-400 dark:text-slate-500">
                You can configure a live connection. By default in Demo status, our system operates completely offline with high-fidelity pre-set calculations. Specify a valid API key to hook up dynamic completions via Llama 3 or GPT.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div>
                  <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5">Model Engine Provider</label>
                  <select
                    value={apiProvider}
                    onChange={(e) => {
                      setApiKey('');
                      setApiProvider(e.target.value as any);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
                  >
                    <option value="groq">Groq (Llama-3-70b)</option>
                    <option value="openai">OpenAI (GPT-4o-mini)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-550 dark:text-slate-400 mb-1.5">
                    {apiProvider === 'groq' ? 'Groq Secret API Key (gsk_...)' : 'OpenAI API Key (sk_...)'}
                  </label>
                  <input
                    type="password"
                    placeholder={`Enter your ${apiProvider.toUpperCase()} key`}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Generate Button with Trust Indicators */}
        <div className="flex flex-col items-center gap-4 text-center mt-6">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full sm:w-80 py-4 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-505 hover:to-sky-400 text-white font-bold text-base rounded-2xl shadow-xl hover:shadow-indigo-500/20 active:scale-97 select-none transition-all flex items-center justify-center gap-2 ${
              isLoading ? 'opacity-80 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Assembling Travel Plan...</span>
              </>
            ) : (
              <>
                <IoSparkles className="w-5 h-5 text-amber-300" />
                <span>Generate AI Travel Plan</span>
              </>
            )}
          </button>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-1.5 text-xs text-slate-440 font-semibold">
              <IoCheckmarkCircle className="text-emerald-500 w-4 h-4" /> 100% Free Plan
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-440 font-semibold">
              <IoCheckmarkCircle className="text-emerald-505 w-4 h-4" /> No Credit Card Required
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-440 font-semibold">
              <IoCheckmarkCircle className="text-emerald-500 w-4 h-4" /> Customized Itinerary
            </span>
          </div>
        </div>
      </form>
    </section>
  );
};
