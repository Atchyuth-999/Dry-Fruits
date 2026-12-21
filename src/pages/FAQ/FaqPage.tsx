import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQS, FAQ_TOPICS, FaqItem } from '../../data/faqs';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const FaqPage: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<'All' | FaqItem['topic']>('All');
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const visibleFaqs =
    activeTopic === 'All' ? FAQS : FAQS.filter((f) => f.topic === activeTopic);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions | Golden Orchard"
        description="Answers on freshness storage, India-wide shipping, returns, payments, corporate bulk orders, and monthly nut subscriptions."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'FAQ', url: '/faq' },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-1">
            Customer Knowledge Base
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brown mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-sm text-brown/75">
            Everything you need to know about our orchard sourcing, packaging, delivery, and
            subscriptions.
          </p>
        </div>

        {/* Topic Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveTopic('All')}
            className={`px-3.5 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
              activeTopic === 'All'
                ? 'bg-olive text-white border-olive'
                : 'bg-white text-brown border-sage/50'
            }`}
          >
            All Topics
          </button>
          {FAQ_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setActiveTopic(topic)}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                activeTopic === topic
                  ? 'bg-olive text-white border-olive'
                  : 'bg-white text-brown border-sage/50'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {visibleFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white border border-sage/40 rounded-md overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-cream/40 transition-colors"
                >
                  <div>
                    <span className="block text-[11px] font-semibold text-olive mb-0.5">
                      {item.topic}
                    </span>
                    <span className="font-serif text-lg font-bold text-brown">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-olive shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-brown/80 leading-relaxed border-t border-sage/25">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-white border border-sage/40 rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-brown">Still have a question?</h2>
            <p className="text-sm text-brown/75">
              Our orchard support desk is happy to help with custom orders or storage advice.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover shrink-0"
          >
            <span>Contact Support</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
};
