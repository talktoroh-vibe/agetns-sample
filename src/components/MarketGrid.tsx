import React, { useState } from 'react';
import { MarketAsset, MarketCategory } from '../types';
import { TrendingUp, TrendingDown, Star, LayoutGrid, ListFilter, ArrowUpDown, Sparkles } from 'lucide-react';

interface MarketGridProps {
  category: MarketCategory;
  assets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
  watchlist: string[];
  onToggleWatchlist: (assetId: string) => void;
  onOpenAiForAsset: (asset: MarketAsset) => void;
}

export const MarketGrid: React.FC<MarketGridProps> = ({
  category,
  assets,
  onSelectAsset,
  watchlist,
  onToggleWatchlist,
  onOpenAiForAsset,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [sortBy, setSortBy] = useState<'default' | 'gainers' | 'losers' | 'name'>('default');

  const sortedAssets = [...assets].sort((a, b) => {
    if (sortBy === 'gainers') return b.changePercent - a.changePercent;
    if (sortBy === 'losers') return a.changePercent - b.changePercent;
    if (sortBy === 'name') return a.symbol.localeCompare(b.symbol);
    return 0;
  });

  return (
    <div className="w-full mb-12">
      {/* Category Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 border-b border-outline-variant/60 pb-3">
        <div>
          <h2 className="text-2xl font-bold text-on-surface flex items-center gap-2">
            <span>{category}</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-surface-gray text-on-surface-variant">
              {assets.length} assets
            </span>
          </h2>
          <p className="text-body-md text-text-muted mt-0.5">
            Real-time market quotes, technical indicators, and performance trends
          </p>
        </div>

        {/* Sorting & Layout Toggles */}
        <div className="flex items-center gap-2">
          {/* Sort selector */}
          <div className="flex items-center gap-1 bg-surface-gray rounded-lg p-1 border border-outline-variant/40 text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-on-surface-variant ml-1" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-on-surface font-medium focus:outline-none cursor-pointer py-1 pr-1 text-xs"
            >
              <option value="default">Default</option>
              <option value="gainers">Top Gainers</option>
              <option value="losers">Top Losers</option>
              <option value="name">Ticker Symbol</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex bg-surface-gray p-1 rounded-lg border border-outline-variant/40">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'grid' ? 'bg-surface-container-lowest shadow-xs text-primary' : 'text-on-surface-variant hover:text-on-surface'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'table' ? 'bg-surface-container-lowest shadow-xs text-primary' : 'text-on-surface-variant hover:text-on-surface'
              }`}
              title="Table View"
            >
              <ListFilter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedAssets.map((asset) => {
            const isNegative = asset.changePercent < 0;
            const isWatchlisted = watchlist.includes(asset.id);

            return (
              <div
                key={asset.id}
                className="bg-surface-container-lowest hover:bg-surface-gray border border-outline-variant/60 transition-all duration-200 rounded-xl p-4 flex flex-col justify-between cursor-pointer group shadow-xs hover:shadow-md relative"
                onClick={() => onSelectAsset(asset)}
              >
                {/* Top Row: Symbol & Actions */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-title-md font-bold text-on-surface group-hover:text-primary transition-colors">
                        {asset.symbol}
                      </span>
                      {asset.technicalSentiment && (
                        <span 
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm ${
                            asset.technicalSentiment.includes('Buy')
                              ? 'bg-bull-green/15 text-bull-green'
                              : asset.technicalSentiment.includes('Sell')
                              ? 'bg-bear-red/15 text-bear-red'
                              : 'bg-surface-gray text-on-surface-variant'
                          }`}
                        >
                          {asset.technicalSentiment}
                        </span>
                      )}
                    </div>
                    <div className="text-body-md text-text-muted truncate max-w-[200px]" title={asset.name}>
                      {asset.name}
                    </div>
                  </div>

                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onOpenAiForAsset(asset)}
                      className="p-1.5 rounded-full hover:bg-surface-variant text-text-muted hover:text-premium-purple transition-colors"
                      title="Analyze with AI"
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onToggleWatchlist(asset.id)}
                      className="p-1.5 rounded-full hover:bg-surface-variant transition-colors"
                      title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          isWatchlisted
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-text-muted hover:text-amber-400'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Middle Row: Price & % Change */}
                <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-outline-variant/30">
                  <div className="text-2xl font-bold text-on-surface">
                    {asset.currency === 'USD' ? '$' : asset.currency === 'EUR' ? '€' : ''}
                    {asset.price.toLocaleString('en-US', {
                      minimumFractionDigits: asset.price < 10 ? 3 : 2,
                      maximumFractionDigits: asset.price < 10 ? 4 : 2,
                    })}
                  </div>

                  <div
                    className={`flex items-center gap-1 font-semibold text-body-md px-2 py-0.5 rounded-md ${
                      isNegative ? 'bg-bear-red/10 text-bear-red' : 'bg-bull-green/10 text-bull-green'
                    }`}
                  >
                    {isNegative ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                    <span>{isNegative ? '' : '+'}{asset.changePercent.toFixed(2)}%</span>
                  </div>
                </div>

                {/* Bottom Row: Additional Data Badges */}
                <div className="flex items-center justify-between text-label-sm text-text-muted mt-3 pt-2 border-t border-outline-variant/20">
                  {asset.marketCap && <span>Cap: {asset.marketCap}</span>}
                  {asset.yield && <span>Yield: {asset.yield}</span>}
                  {asset.rsi && <span>RSI: {asset.rsi}</span>}
                  {asset.volume && <span>Vol: {asset.volume}</span>}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="w-full overflow-x-auto bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-gray text-label-sm text-on-surface-variant">
                <th className="p-3 pl-4">Asset</th>
                <th className="p-3 text-right">Price</th>
                <th className="p-3 text-right">Change</th>
                <th className="p-3 text-right hidden sm:table-cell">% Change</th>
                <th className="p-3 text-right hidden md:table-cell">Market Cap / Yield</th>
                <th className="p-3 text-center hidden lg:table-cell">Signal</th>
                <th className="p-3 pr-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedAssets.map((asset) => {
                const isNegative = asset.changePercent < 0;
                const isWatchlisted = watchlist.includes(asset.id);

                return (
                  <tr
                    key={asset.id}
                    onClick={() => onSelectAsset(asset)}
                    className="border-b border-outline-variant/40 hover:bg-surface-gray transition-colors cursor-pointer text-body-md"
                  >
                    <td className="p-3 pl-4">
                      <div className="font-bold text-on-surface hover:text-primary">{asset.symbol}</div>
                      <div className="text-xs text-text-muted truncate max-w-[180px]">{asset.name}</div>
                    </td>
                    <td className="p-3 text-right font-bold text-on-surface">
                      {asset.currency === 'USD' ? '$' : asset.currency === 'EUR' ? '€' : ''}
                      {asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className={`p-3 text-right font-semibold ${isNegative ? 'text-bear-red' : 'text-bull-green'}`}>
                      {isNegative ? '' : '+'}{asset.change.toFixed(2)}
                    </td>
                    <td className={`p-3 text-right font-semibold hidden sm:table-cell ${isNegative ? 'text-bear-red' : 'text-bull-green'}`}>
                      {isNegative ? '' : '+'}{asset.changePercent.toFixed(2)}%
                    </td>
                    <td className="p-3 text-right text-on-surface-variant hidden md:table-cell">
                      {asset.marketCap || asset.yield || '-'}
                    </td>
                    <td className="p-3 text-center hidden lg:table-cell">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-surface-gray text-on-surface">
                        {asset.technicalSentiment || 'Neutral'}
                      </span>
                    </td>
                    <td className="p-3 pr-4 text-center" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onOpenAiForAsset(asset)}
                          className="p-1 rounded hover:bg-surface-variant text-premium-purple"
                          title="Ask AI"
                        >
                          <Sparkles className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onToggleWatchlist(asset.id)}
                          className="p-1 rounded hover:bg-surface-variant"
                        >
                          <Star className={`w-4 h-4 ${isWatchlisted ? 'fill-amber-400 text-amber-400' : 'text-text-muted'}`} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
