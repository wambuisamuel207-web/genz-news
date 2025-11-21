
import React from 'react';
import type { NewsArticle } from '../types';

interface NewsCardProps {
  article: NewsArticle;
}

const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  return (
    <div className="bg-brand-secondary rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{article.title}</h3>
        <p className="text-brand-text-secondary text-base">{article.summary}</p>
        {article.url && (
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-accent hover:underline mt-4 inline-block"
          >
            Read more
          </a>
        )}
      </div>
    </div>
  );
};

export default NewsCard;
