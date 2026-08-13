import React from 'react';
import { NewsItem } from '../types';
import { Newspaper, Sparkles, ExternalLink, Clock } from 'lucide-react';

interface NewsSectionProps {
  newsItems: NewsItem[];
  onAskAiAboutNews: (news: NewsItem) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ newsItems, onAskAiAboutNews }) => {
  return (
    <div className="w-full my-10 pt-6 border-t border-outline-variant/60">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-on-surface flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-primary" />
          <span>Latest Market News & Intelligence</span>
        </h2>
        <span className="text-xs text-text-muted">Updated real-time</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {newsItems.map((news) => (
          <div
            key={news.id}
            className="p-4 bg-surface-container-lowest border border-outline-variant/60 rounded-xl hover:bg-surface-gray transition-all duration-200 flex flex-col justify-between group shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-on-surface-variant">{news.source}</span>
                  <span className="text-text-muted">•</span>
                  <span className="text-text-muted flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {news.time}
                  </span>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    news.sentiment === 'positive'
                      ? 'bg-bull-green/15 text-bull-green'
                      : news.sentiment === 'negative'
                      ? 'bg-bear-red/15 text-bear-red'
                      : 'bg-surface-gray text-on-surface-variant'
                  }`}
                >
                  {news.sentiment.toUpperCase()}
                </span>
              </div>

              <h3 className="text-body-lg font-bold text-on-surface group-hover:text-primary transition-colors mb-1.5 leading-snug">
                {news.title}
              </h3>

              <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                {news.snippet}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 mt-3 border-t border-outline-variant/30 text-xs">
              {news.relatedSymbol && (
                <span className="font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">
                  {news.relatedSymbol}
                </span>
              )}

              <button
                onClick={() => onAskAiAboutNews(news)}
                className="flex items-center gap-1 text-premium-purple font-medium hover:underline ml-auto"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Impact Analysis</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
