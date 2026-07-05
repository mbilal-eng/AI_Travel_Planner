import React, { useState } from 'react';
import { IoChevronDown, IoChevronUp } from 'react-icons/io5';

interface FaqItem {
  q: string;
  a: string;
}

export const Faq: React.FC = () => {
  const [openIndexes, setOpenIndexes] = useState<Record<number, boolean>>({ 0: true });

  const faqs: FaqItem[] = [
    {
      q: 'How does TravelSense AI formulate travel plans?',
      a: 'The application evaluates your inputs: departure origin, destination, specified PKR budget, companion structures, and customized interests. In Demo Mode, it maps these against pre-calculated matrices. If configured with an API key, we format a comprehensive system prompt and compile structured JSON data directly via Groq or OpenAI completion modules.'
    },
    {
      q: 'Is it free to use and do I need an API key?',
      a: 'Yes, it is 100% free and no sign-up is required! By default, the application runs in Demo Mode, creating realistic travel plans instantly. There is no requirement for credential keys. If you want dynamic, custom plans for any obscure city in the world, you can connect your own Groq token or OpenAI token safely in the form settings.'
    },
    {
      q: 'How are estimated budgets calculated?',
      a: 'The application models estimated values in PKR based on standard travel distributions: 35% for hotels & guesthouses, 25% for transit modes, 20% for meals and local dining, 15% for activities, and 5% for miscellaneous expenses. This gives a realistic estimate to prevent travel overspending.'
    },
    {
      q: 'Can I export the itinerary or save it offline?',
      a: 'Absolutely! Our dashboard includes a "Save Itinerary" option which persists the trip inside your browser\'s local storage, allowing you to load it later from the navbar. The "Export PDF" button calls up a print-friendly CSS stylesheet so you can download the layout cleanly as a PDF.'
    },
    {
      q: 'Is my API key secure?',
      a: 'Your API key is processed entirely on the client side. We store it temporarily in the React program memory state and make direct calls to Groq/OpenAI endpoints. The key is never sent, logged, or saved to any external servers, ensuring 100% credential safety.'
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndexes(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Answers to typical inquiries regarding AI itineraries, budget divisions, and API security.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = !!openIndexes[idx];
            return (
              <div 
                key={idx}
                className="border border-slate-205 dark:border-slate-800 rounded-2xl bg-slate-50/40 dark:bg-slate-900/50 overflow-hidden transition-all duration-300"
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-850/50 transition-colors focus:outline-none"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <IoChevronUp className="w-5 h-5 text-indigo-500 flex-shrink-0 ml-4" />
                  ) : (
                    <IoChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0 ml-4" />
                  )}
                </button>

                {/* Accordion Content */}
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-200/55 dark:border-slate-800/50 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
