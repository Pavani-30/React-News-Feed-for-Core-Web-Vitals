import React, { useState, useEffect } from 'react';
import ArticleList from './components/ArticleList';
import _ from 'lodash';
import { mockArticles } from './mockArticles';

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

  // Anti-pattern 4: Long Synchronous Task on Mount (blocks rendering)
  useEffect(() => {
    console.log('Simulating heavy analytics initialization...');
    const start = performance.now();
    while (performance.now() - start < 600) {
      // This is a "spin lock" that freezes the UI
    }
    console.log('Analytics initialized.');
  }, []);

  // Anti-pattern 3: Late-injected ad banner causing layout shift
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
    // Anti-pattern 5: Importing the full lodash library for simple sorting
    displayedArticles = _.sortBy(displayedArticles, 'score').reverse();
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-orange-500">HackerNews Aggregator (Slow)</h1>
        </div>
      </header>

      {/* Anti-pattern 3: Late-loading ad banner injected with no reserved space */}
      {showBanner && <AdBanner />}

      {/* Anti-pattern 2: Unoptimized Hero Image (large, loading="lazy", no width/height) */}
      <div className="w-full">
        <img 
          src="/hero.png" 
          alt="Cyberpunk Hacker Hero" 
          loading="lazy" 
          className="w-full h-auto"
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
