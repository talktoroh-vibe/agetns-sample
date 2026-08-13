import React from 'react';
import { MarketAsset } from '../types';
import { TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';

interface IndicesSectionProps {
  indices: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
  onSeeAllIndices?: () => void;
}

export const IndicesSection: React.FC<IndicesSectionProps> = ({
  indices,
  onSelectAsset,
  onSeeAllIndices,
}) => {
  // Filter for S&P 500, Nasdaq 100, Dow 30 or take first 3
  const primaryIndices = indices.slice(0, 3);

  return (
    <div className="w-full mb-8 md:mb-stack-lg">
      {/* Section Title Header */}
      <div className="w-full mb-6 flex items-center justify-between border-b border-outline-variant pb-2">
        <h2 
          onClick={onSeeAllIndices}
          className="text-2xl md:text-headline-lg font-bold text-on-surface flex items-center cursor-pointer hover:text-primary transition-colors group"
        >
          Indices
          <span 
            className="material-symbols-outlined ml-2 transform group-hover:translate-x-1 transition-transform"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            navigate_next
          </span>
        </h2>

        <button 
          onClick={onSeeAllIndices}
          className="text-body-md text-primary font-medium hover:underline flex items-center gap-1"
        >
          <span>View all indices</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Indices Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter w-full">
        {primaryIndices.map((item) => {
          const isNegative = item.changePercent < 0;
          return (
            <div
              key={item.id}
              onClick={() => onSelectAsset(item)}
              className={`${
                item.badgeBg || 'bg-surface'
              } hover:bg-surface-variant border border-outline-variant/60 transition-all duration-200 rounded-xl p-4 flex items-center cursor-pointer group shadow-xs hover:shadow-md`}
            >
              {/* Badge Circle */}
              <div 
                className={`w-12 h-12 rounded-full ${
                  item.badgeColor || (isNegative ? 'bg-bear-red' : 'bg-bull-green')
                } ${
                  item.badgeText || 'text-white'
                } flex items-center justify-center font-bold text-lg mr-4 shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
              >
                {item.badgeNumber || item.symbol.substring(0, 3)}
              </div>

              {/* Title & Price info */}
              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="text-title-md font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                    {item.symbol}
                  </h3>
                  <span className="text-body-lg font-bold text-on-surface">
                    {item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>

                <div className="flex justify-between items-center text-body-md">
                  <span className="text-text-muted truncate text-xs">{item.name}</span>
                  <span 
                    className={`font-semibold text-xs flex items-center gap-0.5 ${
                      isNegative ? 'text-bear-red' : 'text-bull-green'
                    }`}
                  >
                    {isNegative ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                    {isNegative ? '' : '+'}{item.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
