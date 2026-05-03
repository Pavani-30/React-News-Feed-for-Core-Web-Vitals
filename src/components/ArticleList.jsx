import React from 'react';
import ArticleItem from './ArticleItem';

const ArticleList = ({ articles }) => {
  return (
    <div className="w-full">
      {/* Intentional anti-pattern: Rendering the entire list of 500+ articles synchronously */}
      {articles.map((article) => (
        <ArticleItem key={article.id} article={article} />
      ))}
      
      {articles.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No articles found matching your filter.
        </div>
      )}
    </div>
  );
};

export default ArticleList;
