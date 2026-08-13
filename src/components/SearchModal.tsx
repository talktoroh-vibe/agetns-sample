import React, { useState, useEffect } from 'react';
import { Search, X, TrendingUp, Sparkles, Command } from 'lucide-react';
import { MarketAsset } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  allAssets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  allAssets,
  onSelectAsset,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // toggle modal
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredAssets = allAssets.filter(
    (a) =>
      a.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-on-surface/40 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="bg-surface-container-lowest w-full max-w-2xl rounded-2xl border border-outline-variant shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-outline-variant flex items-center gap-3 bg-surface-container-lowest">
          <Search className="w-5 h-5 text-primary shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search stocks, crypto, indices, forex (e.g. AAPL, BTC, S&P 500)..."
            className="w-full bg-transparent text-on-surface font-medium placeholder-on-surface-variant focus:outline-none text-body-lg"
            autoFocus
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="p-1 text-text-muted hover:text-on-surface">
              <X className="w-4 h-4" />
            </button>
          )}
          <button onClick={onClose} className="px-2 py-1 text-xs font-semibold bg-surface-gray rounded-md text-text-muted hover:text-on-surface">
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="p-2 max-h-[60vh] overflow-y-auto divide-y divide-outline-variant/30">
          {filteredAssets.length > 0 ? (
            filteredAssets.map((asset) => (
              <div
                key={asset.id}
                onClick={() => {
                  onSelectAsset(asset);
                  onClose();
                }}
                className="p-3 hover:bg-surface-gray rounded-xl cursor-pointer flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-surface-gray group-hover:bg-primary/10 group-hover:text-primary font-bold text-xs flex items-center justify-center text-on-surface transition-colors">
                    {asset.symbol.substring(0, 3)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-on-surface group-hover:text-primary transition-colors">
                        {asset.symbol}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface-gray text-text-muted">
                        {asset.category}
                      </span>
                    </div>
                    <div className="text-xs text-text-muted">{asset.name}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-on-surface text-sm">
                    {asset.currency === 'USD' ? '$' : asset.currency === 'EUR' ? '€' : ''}
                    {asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                  <div className={`text-xs font-semibold ${asset.changePercent < 0 ? 'text-bear-red' : 'text-bull-green'}`}>
                    {asset.changePercent < 0 ? '' : '+'}{asset.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-text-muted text-sm">
              No matching markets or tickers found for "{searchTerm}"
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-surface-gray/50 border-t border-outline-variant/40 text-xs text-text-muted flex justify-between items-center">
          <span>Search powered by Market Intelligence</span>
          <span className="flex items-center gap-1">
            <Command className="w-3 h-3" /> Select asset to view chart
          </span>
        </div>
      </div>
    </div>
  );
};
