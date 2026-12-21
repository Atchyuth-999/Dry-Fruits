import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Page Not Found | Golden Orchard"
        description="The requested orchard page could not be found. Return to the Golden Orchard storefront."
      />
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        {/* Minimal botanical illustration */}
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          fill="none"
          aria-hidden="true"
          className="mx-auto mb-6"
        >
          <circle cx="48" cy="48" r="44" stroke="#A9B49A" strokeWidth="1.5" strokeDasharray="4 4" />
          <path
            d="M48 22C36 33 30 45 30 56C30 67 38 74 48 74C58 74 66 67 66 56C66 45 60 33 48 22Z"
            fill="#F5F1E6"
            stroke="#68784B"
            strokeWidth="2"
          />
          <path
            d="M48 32C44 40 42 49 42 58"
            stroke="#D6B98C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M48 22C54 15 62 15 66 19C61 24 54 25 48 22Z"
            fill="#A9B49A"
            stroke="#68784B"
            strokeWidth="1.5"
          />
        </svg>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-2">Error 404</p>
        <h1 className="font-serif text-4xl font-bold text-brown mb-3">
          This Orchard Path Led Off-Trail
        </h1>
        <p className="text-sm sm:text-base text-brown/75 mb-8">
          The page you are looking for may have moved or been harvested for the season. Let&apos;s
          guide you back to our fresh collection.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors"
          >
            <span>Back to Shop</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/"
            className="px-6 py-3 rounded border border-sage text-brown text-sm font-semibold hover:border-olive transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </>
  );
};
