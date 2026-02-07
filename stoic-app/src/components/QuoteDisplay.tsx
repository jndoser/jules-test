'use client';

import { useState, useEffect } from 'react';

interface QuoteData {
  author: string;
  quote: string;
}

export default function QuoteDisplay() {
  const [quote, setQuote] = useState<QuoteData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      // Fetch from our local API route which proxies the request
      const res = await fetch('/api/quote');
      if (!res.ok) throw new Error('Failed to fetch quote');
      const json = await res.json();
      if (json.data) {
        setQuote(json.data);
      } else {
        setQuote({ quote: 'Failed to load quote.', author: 'System' });
      }
    } catch (error) {
      console.error('Error fetching quote:', error);
      setQuote({ quote: 'Could not fetch quote. Please try again.', author: 'Error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-lg w-full text-center space-y-6 transition-all duration-300 hover:shadow-2xl">
      {loading ? (
        <div className="animate-pulse space-y-4 w-full">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mx-auto"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mx-auto"></div>
        </div>
      ) : (
        <>
          <blockquote className="text-xl md:text-2xl font-serif text-gray-800 dark:text-gray-100 italic leading-relaxed">
            "{quote?.quote}"
          </blockquote>
          <cite className="text-md md:text-lg text-gray-600 dark:text-gray-400 font-medium not-italic">
            — {quote?.author}
          </cite>
        </>
      )}
      <button
        onClick={fetchQuote}
        className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black dark:focus:ring-white"
        disabled={loading}
      >
        {loading ? 'Thinking...' : 'New Quote'}
      </button>
    </div>
  );
}
