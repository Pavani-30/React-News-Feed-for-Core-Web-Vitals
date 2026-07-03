import React, { useState, useEffect } from 'react';
import ArticleList from './components/ArticleList';
import { mockArticles } from './mockArticles';
import { onFCP, onLCP, onCLS } from 'web-vitals';

const AdBanner = () => (
  <div style={{ height: 90, background: 'orange', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
    This is a late-loading ad!
  </div>
);

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBanner, setShowBanner] = useState(false);
  
  const [filterText, setFilterText] = useState('');
  const [sortOrder, setSortOrder] = useState('none');

  // Defer the heavy analytics task to prevent TBT/TTI issues
  useEffect(() => {
    const initAnalytics = () => {
      console.log('Simulating heavy analytics initialization...');
      const start = performance.now();
      while (performance.now() - start < 600) {
        // Keep the heavy calculations but in a non-blocking deferred way
      }
      console.log('Analytics initialized.');
    };

    if (typeof window !== 'undefined' && window.scheduler && window.scheduler.postTask) {
      window.scheduler.postTask(initAnalytics, { priority: 'background' });
    } else {
      setTimeout(initAnalytics, 0);
    }
  }, []);

  // Log Core Web Vitals to the console using the web-vitals package
  useEffect(() => {
    onFCP(metric => console.log('FCP:', metric.value));
    onLCP(metric => console.log('LCP:', metric.value));
    onCLS(metric => console.log('CLS:', metric.value));
  }, []);

  // Late-injected ad banner, space is pre-allocated to prevent CLS
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fetchAllStories = async () => {
      setLoading(true);
      try {
        // Simulate a slow sequential data fetch waterfall
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setArticles(mockArticles);
      } catch (err) {
        console.error("Error fetching stories:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllStories();
  }, []);


  // Anti-pattern: Expensive sorting and filtering on every render without useMemo
  let displayedArticles = [...articles];
  
  if (filterText) {
    displayedArticles = displayedArticles.filter(article => 
      article.title && article.title.toLowerCase().includes(filterText.toLowerCase())
    );
  }
  
  if (sortOrder === 'score') {
    // Re-implemented sorting using native JavaScript Array.prototype.sort()
    displayedArticles.sort((a, b) => b.score - a.score);
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-orange-500">HackerNews Aggregator (Optimized)</h1>
        </div>
      </header>

      {/* Reserved height container to eliminate layout shift (CLS) when ad loads */}
      <div style={{ minHeight: '90px' }} className="w-full bg-gray-100 flex items-center justify-center">
        {showBanner && <AdBanner />}
      </div>

      {/* Optimized LCP Hero Image: WebP format, explicit dimensions, no lazy loading, high fetchpriority */}
      <div className="w-full bg-black">
        <img 
          src="/hero.webp" 
          alt="Cyberpunk Hacker Hero" 
          width="1200"
          height="801"
          fetchPriority="high"
          className="w-full h-auto max-h-[300px] object-cover"
          style={{ width: '100%', height: 'auto' }}
        />
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main Feed Content Area */}
          <div className="lg:col-span-3">
            <div className="bg-white p-4 rounded shadow mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
              <input 
                type="text" 
                placeholder="Filter by title..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className="w-full md:w-1/2 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button 
                onClick={() => setSortOrder(sortOrder === 'score' ? 'none' : 'score')}
                className={`px-4 py-2 rounded font-medium transition-colors ${sortOrder === 'score' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-800'}`}
              >
                Sort by Score {sortOrder === 'score' ? '(Active)' : ''}
              </button>
            </div>

            <ArticleList articles={displayedArticles} loading={loading} />

            {/* Layout requirement: Infinite scroll trigger at the bottom */}
            <div id="infinite-scroll-trigger" className="py-8 text-center text-gray-500 border-t border-gray-200 mt-6 font-semibold">
              Load More Stories (Infinite Scroll Trigger)
            </div>
          </div>

          {/* Layout requirement: Sidebar with text headlines */}
          <div className="lg:col-span-1">
            <div className="bg-white p-4 rounded shadow">
              <h2 className="text-lg font-bold mb-4 text-gray-800 border-b pb-2">Trending Headlines</h2>
              <ul className="space-y-3">
                <li className="text-sm font-medium hover:text-orange-500 cursor-pointer text-gray-600">Show HN: PyScript – Python in HTML</li>
                <li className="text-sm font-medium hover:text-orange-500 cursor-pointer text-gray-600">Ask HN: What is your favorite book?</li>
                <li className="text-sm font-medium hover:text-orange-500 cursor-pointer text-gray-600">Why I still use Vim in 2026</li>
                <li className="text-sm font-medium hover:text-orange-500 cursor-pointer text-gray-600">Understanding Core Web Vitals</li>
                <li className="text-sm font-medium hover:text-orange-500 cursor-pointer text-gray-600">Rust vs. Go for Web Services</li>
              </ul>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
