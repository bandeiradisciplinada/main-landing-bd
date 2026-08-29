import React, { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

export interface FAQItemData {
  question: string;
  answer: string;
}

export const homeFAQs: FAQItemData[] = [
  {
    question: 'What is Bandeira Disciplinada?',
    answer:
      'Bandeira Disciplinada (BANDEIRA DISCIPLINADA, UNIPESSOAL LDA, NIF 517312646) is a Lisbon-based AI software studio founded in January 2023. We design and operate intelligent software platforms across career navigation, gamified education, video localization, and civic utilities.',
  },
  {
    question:
      'Is Bandeira Disciplinada an officially certified startup in Portugal?',
    answer:
      'Yes. Bandeira Disciplinada is officially certified as a Startup by Startup Portugal under Portuguese Law n.º 21/2023 (Process No. 3546911) in coordination with the IAPMEI and ANI innovation frameworks.',
  },
  {
    question: 'What software products are developed by Bandeira Disciplinada?',
    answer:
      'Our primary portfolio includes: JobJa (jobja.org) for AI-powered career and resume advancement; ZeroG (zerog.work) for gamified spaced repetition learning; DestinAI (destinai.org) for career path simulation; SubFlow (subflow.work) for 100% private in-browser subtitle generation; PlusTime (plustime.watch) for entertainment tracking; and Portugal Tools Hub / PTHub (pthub.me) for Portuguese salary and tax calculations.',
  },
  {
    question: 'How does Bandeira Disciplinada protect user privacy with AI?',
    answer:
      'We adopt a privacy-first engineering philosophy. For example, our subtitle studio SubFlow operates entirely client-side using WebAssembly and local models, meaning video data and personal information never leave the user’s local device.',
  },
  {
    question: 'Where is Bandeira Disciplinada headquartered?',
    answer:
      'Bandeira Disciplinada is proudly headquartered in Lisbon, Portugal, and serves global users and international tech talent across the European Union and worldwide.',
  },
];

export const FAQ: React.FC<{ items?: FAQItemData[] }> = ({
  items = homeFAQs,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-white/40 dark:bg-black/20 backdrop-blur-sm"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold tracking-wider text-primary uppercase">
            Knowledge &amp; AI Overview
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-2">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
            Authoritative answers about our company, AI products, and startup
            accreditation.
          </p>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="border border-gray-200 dark:border-gray-800 rounded-2xl bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md overflow-hidden transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-lg text-gray-900 dark:text-white pr-4">
                    {item.question}
                  </span>
                  <ChevronDownIcon
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'transform rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800/60">
                    <p>{item.answer}</p>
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

export default FAQ;
