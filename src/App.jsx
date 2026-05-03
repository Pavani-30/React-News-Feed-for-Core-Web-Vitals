import React, { useState, useEffect } from 'react';
import ArticleList from './components/ArticleList';
import _ from 'lodash';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  
  // States for intentional slow re-renders
  const [filterText, setFilterText] = useState('');
  const [sortOrder, setSortOrder] = useState('none');

  useEffect(() => {
    const fetchAllStories = async () => {
      setLoading(true);
      try {
        // Fetch top 500 IDs
        const response = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
        const storyIds = await response.json();
        const stories = [];
        
        // Anti-pattern: sequential fetching in a loop
        for (const id of storyIds.slice(0, 500)) {
          const storyResp = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
          const storyData = await storyResp.json();
          // Filter out nulls or deleted items
          if (storyData && !storyData.deleted && !storyData.dead) {
            stories.push(storyData);
          }
          // Update progress so we can see how agonizingly slow this is
          setLoadingProgress(stories.length);
        }
        setArticles(stories);
      } catch (err) {
        console.error("Error fetching stories:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllStories();
  }, []);

  // Intentional anti-pattern: Expensive sorting and filtering on every render without useMemo
  let displayedArticles = [...articles];
  
  if (filterText) {
    displayedArticles = displayedArticles.filter(article => 
      article.title && article.title.toLowerCase().includes(filterText.toLowerCase())
    );
  }
  
  if (sortOrder === 'score') {
    // Intentional anti-pattern: Bloated dependency usage
    displayedArticles = _.sortBy(displayedArticles, 'score').reverse();
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-orange-500">HackerNews Aggregator (Slow)</h1>
        </div>
      </header>

      {/* Anti-pattern: Massive, unoptimized hero image delaying LCP */}
      <div className="w-full">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=100&w=3000&auto=format&fit=crop" 
          alt="Cyberpunk Hacker" 
          // No explicit dimensions or loading="lazy" causing CLS and poor LCP
          className="w-full h-auto"
        />
      </div>

      <main className="max-w-4xl mx-auto px-4 py-8">
        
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

        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 gap-4">
            <div className="text-xl text-gray-500 animate-pulse">
              Loading news... (N+1 Waterfall in progress)
            </div>
            <div className="w-full max-w-md bg-gray-300 rounded-full h-4">
              <div 
                className="bg-orange-500 h-4 rounded-full transition-all duration-300" 
                style={{ width: `${(loadingProgress / 500) * 100}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-400">Fetched {loadingProgress} of 500</p>
          </div>
        ) : (
          <ArticleList articles={displayedArticles} />
        )}
      </main>
    </div>
  );
}

export default App;
