import React from 'react';

// Intentional anti-pattern: No React.memo. This component will re-render unnecessarily 
// every time the parent component's state changes (like typing in the filter box).

const ArticleItem = ({ article }) => {
  return (
    <div className="bg-white rounded-lg shadow mb-4 transition-all hover:shadow-md border border-gray-100">
      <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        <div className="flex-grow">
          <a 
            href={article.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xl font-semibold text-gray-800 hover:text-orange-500 transition-colors"
          >
            {article.title}
          </a>
          
          <div className="mt-2 text-sm text-gray-500 flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="font-medium text-orange-600">{article.score}</span> points
            </span>
            <span>
              by <span className="font-medium text-gray-700">{article.by}</span>
            </span>
            <span>
              {new Date(article.time * 1000).toLocaleString()}
            </span>
          </div>
        </div>

        {article.url && (
          <a 
            href={article.url}
            target="_blank" 
            rel="noopener noreferrer"
            className="whitespace-nowrap px-4 py-2 text-sm font-medium text-orange-600 bg-orange-50 rounded hover:bg-orange-100 transition-colors"
          >
            Read Article
          </a>
        )}
      </div>
    </div>
  );
};

export default ArticleItem;
