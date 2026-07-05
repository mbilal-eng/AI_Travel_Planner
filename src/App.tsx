import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TravelForm } from './components/TravelForm';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { TravelDashboard } from './components/TravelDashboard';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { Notification } from './components/Notification';
import type { ToastMessage } from './components/Notification';
import { generateTravelPlan } from './services/ai';
import type { TravelPlan, PlannerInputs } from './services/ai';
import { IoSparkles } from 'react-icons/io5';

function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true; // default dark mode looks stunning
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultPlan, setResultPlan] = useState<TravelPlan | null>(null);
  const [savedPlans, setSavedPlans] = useState<TravelPlan[]>([]);
  const [loadingPhraseIndex, setLoadingPhraseIndex] = useState(0);

  const loadingPhrases = [
    'Analyzing travel companions & vibe...',
    'Assessing target weather forecasts...',
    'Pinpointing regional coordinates & routes...',
    'Validating PKR expense budget distributions...',
    'Refining traditional food spots & cuisines...',
    'Polishing safety guidelines & packing lists...',
    'Assembling final travel dashboard...'
  ];

  // Apply or remove dark class on theme change
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Load saved plans from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('saved_trips');
    if (saved) {
      try {
        setSavedPlans(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse saved plans', err);
      }
    }
  }, []);

  // Cycle loading phrases while generating
  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      setLoadingPhraseIndex(0);
      interval = setInterval(() => {
        setLoadingPhraseIndex((prev) => (prev + 1) % loadingPhrases.length);
      }, 700);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isGenerating]);

  // Actions
  const addToast = (type: 'success' | 'error' | 'info', text: string) => {
    const newToast: ToastMessage = {
      id: crypto.randomUUID(),
      type,
      text
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleGenerate = async (inputs: PlannerInputs) => {
    setIsGenerating(true);
    setResultPlan(null);
    
    // Add toast to inform starting
    if (!inputs.apiKey) {
      addToast('info', 'Running in Demo Mode: Generating tailored preset plan...');
    } else {
      addToast('info', `Connecting to ${inputs.apiProvider?.toUpperCase()} live completion model...`);
    }

    try {
      const plan = await generateTravelPlan(inputs);
      setResultPlan(plan);
      addToast('success', `✨ AI Travel Plan for ${plan.destination} created successfully!`);
      
      // Scroll to result zone
      setTimeout(() => {
        const resultsSection = document.getElementById('planner-results');
        if (resultsSection) {
          resultsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } catch (err: any) {
      addToast('error', err.message || 'Generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSavePlan = (plan: TravelPlan) => {
    const isAlreadySaved = savedPlans.some(
      (p) => p.title === plan.title && p.destination === plan.destination
    );

    let updatedPlans: TravelPlan[] = [];
    if (isAlreadySaved) {
      // Remove it
      updatedPlans = savedPlans.filter(
        (p) => !(p.title === plan.title && p.destination === plan.destination)
      );
      addToast('info', `Itinerary removed from saved list.`);
    } else {
      // Add it
      updatedPlans = [plan, ...savedPlans];
      addToast('success', `✔ Itinerary saved to local storage dashboard.`);
    }

    setSavedPlans(updatedPlans);
    localStorage.setItem('saved_trips', JSON.stringify(updatedPlans));
  };

  const handleClearSavedPlans = () => {
    setSavedPlans([]);
    localStorage.removeItem('saved_trips');
    addToast('success', 'Cleared all saved itineraries.');
  };

  const handleSubscribe = (email: string) => {
    addToast('success', `Subscribed! Check check confirmation sent to: ${email}`);
  };

  const isSaved = (plan: TravelPlan) => {
    return savedPlans.some((p) => p.title === plan.title && p.destination === plan.destination);
  };

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
      darkMode ? 'dark bg-slate-950 text-slate-105' : 'bg-white text-slate-900'
    }`}>
      {/* Global CSS for Print Layouts - ensuring all sections look perfect on export */}
      <style>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
          }
          nav, footer, #home, #plan-form, #how-it-works, #features, #faq, .toast-container, button, .print\\:hidden {
            display: none !important;
          }
          #planner-results {
            display: block !important;
            border-top: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .print\\:block {
            display: block !important;
          }
        }
      `}</style>

      {/* Navigation */}
      <Navbar 
        darkMode={darkMode} 
        toggleDarkMode={() => setDarkMode(!darkMode)}
        savedPlans={savedPlans}
        onSelectSavedPlan={setResultPlan}
        onClearSavedPlans={handleClearSavedPlans}
      />

      {/* Main Containers */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 md:space-y-24">
        {/* Hero Area */}
        <Hero />

        {/* Travel Parameters Form */}
        <div className="relative">
          <TravelForm onGenerate={handleGenerate} isLoading={isGenerating} />

          {/* Loader Overlay relative to Form submit */}
          {isGenerating && (
            <div className="absolute inset-0 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md rounded-3xl flex flex-col justify-center items-center z-25 min-h-[30rem] border border-indigo-200/50 dark:border-indigo-905/30 transition-all duration-300">
              <div className="flex flex-col items-center gap-6 max-w-sm text-center px-6">
                
                {/* Advanced Pulsing Compass loader */}
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20 animate-ping" />
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-650 animate-spin border-t-transparent flex items-center justify-center">
                    <IoSparkles className="w-8 h-8 text-amber-400 rotate-12" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-slate-850 dark:text-white">AI Orchestrating Trip</h3>
                  <div className="h-6 overflow-hidden">
                    <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 animate-slideUp">
                      {loadingPhrases[loadingPhraseIndex]}
                    </p>
                  </div>
                </div>
                
                <p className="text-[11px] text-slate-400">
                  Generating custom itinerary activities, PKR budgeting allocations, packing logs, safety checklists and dining reviews. Please wait...
                </p>
              </div>
            </div>
          )}
        </div>

        {/* How it Works segment */}
        <HowItWorks />

        {/* Feature grid */}
        <Features />

        {/* Generated travel planner outputs */}
        {resultPlan && (
          <TravelDashboard 
            plan={resultPlan} 
            onSavePlan={handleSavePlan} 
            isSaved={isSaved(resultPlan)} 
          />
        )}

        {/* FAQs */}
        <Faq />
      </main>

      {/* Footer */}
      <Footer onSubscribe={handleSubscribe} />

      {/* Toast Notification Container */}
      <Notification toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

export default App;
