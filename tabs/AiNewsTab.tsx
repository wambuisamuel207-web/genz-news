import React, { useState, useEffect, useCallback } from 'react';
import { generateNews } from '../services/geminiService';
import NewsCard from '../components/NewsCard';
import AdCard from '../components/AdCard';
import LoadingSpinner from '../components/LoadingSpinner';
import type { NewsArticle } from '../types';

interface AiNewsTabProps {
  topic: string;
  onWatchAd: () => void;
}

const AiNewsTab: React.FC<AiNewsTabProps> = ({ topic, onWatchAd }) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    setArticles([]);
    try {
      const response = await generateNews(topic);
      let jsonText = response.text.trim();
      
      // Fix for API returning markdown code block
      if (jsonText.startsWith('```json')) {
          jsonText = jsonText.substring(7, jsonText.length - 3).trim();
      } else if (jsonText.startsWith('```')) {
          jsonText = jsonText.substring(3, jsonText.length - 3).trim();
      }

      const data = JSON.parse(jsonText);
      setArticles(data.articles || []);
    } catch (e) {
      console.error("Failed to fetch or parse news:", e);
      setError(`Failed to load news for "${topic}". The AI might be unable to find recent articles on this topic. Please try another search or category.`);
    } finally {
      setLoading(false);
    }
  }, [topic]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-white border-b-2 border-brand-accent pb-2">
        {topic.charAt(0).toUpperCase() + topic.slice(1)} News
      </h2>
      {loading && <LoadingSpinner />}
      {error && <p className="text-red-400 bg-red-900/20 p-4 rounded-lg text-center">{error}</p>}
      {!loading && !error && articles.length === 0 && (
          <p className="text-brand-text-secondary text-center">No articles found for this topic.</p>
      )}
      {!loading && !error && articles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <React.Fragment key={index}>
              <NewsCard article={article} />
              {(index + 1) % 4 === 0 && <AdCard onWatchAd={onWatchAd} />}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};

export default AiNewsTab;