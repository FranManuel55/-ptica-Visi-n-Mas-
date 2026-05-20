import { useState } from 'react';

interface FAQ {
  question: string;
  answer?: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="group">
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-start justify-between gap-6 py-6 lg:py-7 text-left transition-colors"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
            >
              <div className="flex items-start gap-5 flex-1 min-w-0">
                <span className="font-display text-sm text-neutral-400 mt-1 hidden sm:block">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={`font-display text-lg lg:text-xl leading-snug pr-4 transition-colors ${
                    isOpen ? 'text-secondary' : 'text-neutral-700 group-hover:text-secondary'
                  }`}
                >
                  {faq.question}
                </span>
              </div>
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 ${
                  isOpen ? 'bg-secondary border-secondary rotate-45' : 'border-neutral-300 group-hover:border-secondary'
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={isOpen ? 'text-white' : 'text-secondary'}
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </div>
            </button>

            <div
              id={`faq-answer-${index}`}
              role="region"
              className={`grid transition-all duration-500 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-7 sm:pl-12 pr-4">
                  <p className="text-neutral-600 text-[15px] leading-relaxed">
                    {faq.answer || 'Información no disponible.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
