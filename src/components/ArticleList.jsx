import React from 'react';
import ArticleItem from './ArticleItem';

const SkeletonCard = () => (
  <div className="bg-white rounded-lg shadow border border-gray-100 p-4 animate-pulse">
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
      {/* Skeleton Thumbnail */}
      <div className="shrink-0 bg-gray-200 rounded-md" style={{ width: '120px', height: '80px' }}></div>
      
      {/* Skeleton Content */}
      <div className="flex-grow min-w-0 space-y-3 w-full">
        <div className="h-5 bg-gray-200 rounded w-3/4"></div>
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 bg-gray-200 rounded-full shrink-0"></div>
          <div className="h-4 bg-gray-200 rounded w-12"></div>
          <div className="h-4 bg-gray-200 rounded w-16"></div>
          <div className="h-4 bg-gray-200 rounded w-20"></div>
        </div>
      </div>
      
      {/* Skeleton Button */}
      <div className="shrink-0 h-10 w-28 bg-gray-200 rounded"></div>
    </div>
  </div>
);

const ArticleList = ({ articles, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {Array.from({ length: 12 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {articles.map((article) => (
        <ArticleItem key={article.id} article={article} />
      ))}
      
      {articles.length === 0 && (
        <div className="col-span-full text-center py-12 text-gray-500">
          No articles found matching your filter.
        </div>
      )}
    </div>
  );
};

export default ArticleList;

