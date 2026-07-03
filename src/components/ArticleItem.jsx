import React from 'react';

// Intentional anti-pattern: No React.memo. This component will re-render unnecessarily 
// every time the parent component's state changes (like typing in the filter box).

const ArticleItem = ({ article }) => {
  // Mock image resources for thumbnail and avatar to simulate real-world layout
  const thumbnailSrc = `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=300&fm=webp&auto=format&fit=crop`;
  const avatarSrc = `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=80&auto=format&fit=crop`;

  return (
    <div className="bg-white rounded-lg shadow mb-4 transition-all hover:shadow-md border border-gray-100 p-4">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        
        {/* Anti-pattern 3: Thumbnail image lacks width and height attributes */}
        <div className="shrink-0">
          <img 
            src={thumbnailSrc} 
            alt="Article Thumbnail" 
            className="rounded-md object-cover" 
            style={{ width: '120px', height: '80px' }} // CSS style is not a substitute for width/height attributes
          />
        </div>

        <div className="flex-grow min-w-0">
          <a 
            href={article.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-lg font-bold text-gray-800 hover:text-orange-500 transition-colors block truncate"
          >
            {article.title}
          </a>
          
          <div className="mt-2 text-sm text-gray-500 flex flex-wrap items-center gap-3">
            {/* Anti-pattern 3: Avatar image lacks width and height attributes */}
            <img 
              src={avatarSrc} 
              alt="Author Avatar" 
              className="rounded-full object-cover"
              style={{ width: '24px', height: '24px' }} // CSS style is not a substitute for width/height attributes
            />
            <span className="flex items-center gap-1">
              <span className="font-semibold text-orange-600">{article.score}</span> points
            </span>
            <span>
              by <span className="font-semibold text-gray-700">{article.by}</span>
            </span>
            <span>
              {new Date(article.time * 1000).toLocaleDateString()}
            </span>
          </div>
        </div>

        {article.url && (
          <a 
            href={article.url}
            target="_blank" 
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap px-4 py-2 text-sm font-semibold text-orange-600 bg-orange-50 rounded hover:bg-orange-100 transition-colors"
          >
            Read Article
          </a>
        )}
      </div>
    </div>
  );
};

export default ArticleItem;
