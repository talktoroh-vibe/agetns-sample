import React from 'react';
import { Bookmark, X, Trash2, TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';
import { MarketAsset } from '../types';

interface WatchlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  watchlistIds: string[];
  allAssets: MarketAsset[];
  onRemove: (assetId: string) => void;
  onSelectAsset: (asset: MarketAsset) => void;
}

export const WatchlistDrawer: React.FC<WatchlistDrawerProps> = ({
  isOpen,
  onClose,
  watchlistIds,
  allAssets,
  onRemove,
  onSelectAsset,
}) => {
  if (!isOpen) return null;

  const watchlistedAssets = allAssets.filter((a) => watchlistIds.includes(a.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-on-surface/30 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-surface-container-lowest w-full max-w-sm h-full border-l border-outline-variant shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-gray">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-on-surface text-sm">My Watchlist ({watchlistedAssets.length})</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-surface-variant text-text-muted">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Watchlist Items */}
        <div className="flex-grow p-4 overflow-y-auto space-y-2">
          {watchlistedAssets.length > 0 ? (
            watchlistedAssets.map((asset) => {
              const isNegative = asset.changePercent < 0;
              return (
                <div
                  key={asset.id}
                  onClick={() => {
                    onSelectAsset(asset);
                    onClose();
                  }}
                  className="p-3 bg-surface hover:bg-surface-gray border border-outline-variant/50 rounded-xl cursor-pointer flex items-center justify-between transition-colors group"
                >
                  <div>
                    <div className="font-bold text-on-surface group-hover:text-primary transition-colors text-sm">
                      {asset.symbol}
                    </div>
                    <div className="text-xs text-text-muted truncate max-w-[120px]">{asset.name}</div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="font-bold text-on-surface text-xs sm:text-sm">
                        ${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </div>
                      <div className={`text-[11px] font-semibold flex items-center justify-end gap-0.5 ${isNegative ? 'text-bear-red' : 'text-bull-green'}`}>
                        {isNegative ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                        <span>{isNegative ? '' : '+'}{asset.changePercent.toFixed(2)}%</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove(asset.id);
                      }}
                      className="p-1.5 text-text-muted hover:text-bear-red transition-colors"
                      title="Remove from Watchlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-text-muted text-xs leading-relaxed">
              <Bookmark className="w-8 h-8 text-outline-variant mx-auto mb-2 opacity-50" />
              Your watchlist is currently empty. Star assets from the market list to keep track of prices in real-time!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
