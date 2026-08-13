import React, { useState } from 'react';
import { ChevronDown, TrendingUp, Activity, BarChart2 } from 'lucide-react';
import { MARKET_OVERVIEW_STATS } from '../data/marketData';

interface HeroHeaderProps {
  onSelectCategory: (cat: string) => void;
  activeCategory: string;
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({ onSelectCategory, activeCategory }) => {
  const [statsExpanded, setStatsExpanded] = useState(false);

  return (
    <div className="w-full flex flex-col items-center justify-center mb-6 md:mb-8">
      {/* Big Hero Title with Arrow Icon */}
      <div 
        onClick={() => setStatsExpanded(!statsExpanded)}
        className="flex items-center justify-center cursor-pointer group select-none py-2"
        title="Click to toggle live market pulse statistics"
      >
        <h1 className="text-4xl sm:text-6xl md:text-display-xl font-bold text-on-surface text-center mr-2 md:mr-4 group-hover:text-primary transition-colors tracking-tight">
          Markets, everywhere
        </h1>
        <span 
          className={`material-symbols-outlined text-4xl sm:text-5xl md:text-display-xl text-on-surface group-hover:text-primary transition-transform duration-300 ${
            statsExpanded ? 'rotate-180 text-primary' : 'group-hover:translate-y-1'
          }`}
          style={{ fontVariationSettings: "'FILL' 0" }}
        >
          keyboard_arrow_down
        </span>
      </div>

      {/* Expandable Quick Market Pulse Bar */}
      {statsExpanded && (
        <div className="w-full max-w-3xl mt-4 p-4 bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between border-b border-outline-variant/40 pb-2 mb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-body-md font-bold text-on-surface">Global Market Breadth & Sentiment</span>
            </div>
            <span className="text-label-sm text-text-muted">Live Update</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-surface-gray p-2.5 rounded-xl">
              <div className="text-label-sm text-on-surface-variant">CBOE VIX Volatility</div>
              <div className="text-title-md font-bold text-on-surface mt-0.5">{MARKET_OVERVIEW_STATS.vix}</div>
              <div className="text-xs text-bull-green font-medium">-4.19% Today</div>
            </div>

            <div className="bg-surface-gray p-2.5 rounded-xl">
              <div className="text-label-sm text-on-surface-variant">Fear & Greed Index</div>
              <div className="text-title-md font-bold text-bull-green mt-0.5">{MARKET_OVERVIEW_STATS.fearGreedIndex} / 100</div>
              <div className="text-xs font-semibold text-bull-green">{MARKET_OVERVIEW_STATS.fearGreedLabel}</div>
            </div>

            <div className="bg-surface-gray p-2.5 rounded-xl">
              <div className="text-label-sm text-on-surface-variant">Advancing Stocks</div>
              <div className="text-title-md font-bold text-bull-green mt-0.5">{MARKET_OVERVIEW_STATS.advancing}</div>
              <div className="text-xs text-on-surface-variant">60.3% of NYSE/Nasdaq</div>
            </div>

            <div className="bg-surface-gray p-2.5 rounded-xl">
              <div className="text-label-sm text-on-surface-variant">Declining Stocks</div>
              <div className="text-title-md font-bold text-bear-red mt-0.5">{MARKET_OVERVIEW_STATS.declining}</div>
              <div className="text-xs text-on-surface-variant">39.7% of NYSE/Nasdaq</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
