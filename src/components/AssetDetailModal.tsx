import React, { useState } from 'react';
import { MarketAsset } from '../types';
import { X, TrendingUp, TrendingDown, Star, Sparkles, Activity, DollarSign, BarChart3, Layers, Clock } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

interface AssetDetailModalProps {
  asset: MarketAsset | null;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: (assetId: string) => void;
  onAskAi: (asset: MarketAsset, customQuery?: string) => void;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({
  asset,
  onClose,
  isWatchlisted,
  onToggleWatchlist,
  onAskAi,
}) => {
  if (!asset) return null;

  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y' | 'ALL'>('1M');
  const isNegative = asset.changePercent < 0;

  // Filter history data based on timeframe
  const getChartData = () => {
    if (!asset.history || asset.history.length === 0) return [];
    if (timeframe === '1D') return asset.history.slice(-7);
    if (timeframe === '1W') return asset.history.slice(-14);
    if (timeframe === '1M') return asset.history;
    return asset.history;
  };

  const chartData = getChartData();
  const strokeColor = isNegative ? '#F05350' : '#089981';
  const fillColor = isNegative ? 'rgba(240, 83, 80, 0.12)' : 'rgba(8, 153, 129, 0.12)';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-surface-container-lowest w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-outline-variant shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between sticky top-0 bg-surface-container-lowest z-10">
          <div className="flex items-center gap-3">
            {asset.badgeNumber ? (
              <div className={`w-10 h-10 rounded-full ${asset.badgeColor || 'bg-primary'} text-white font-bold flex items-center justify-center`}>
                {asset.badgeNumber}
              </div>
            ) : (
              <div className="w-10 h-10 rounded-xl bg-surface-gray flex items-center justify-center font-bold text-primary">
                {asset.symbol.substring(0, 2)}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-on-surface">{asset.symbol}</h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-surface-gray text-on-surface-variant">
                  {asset.category}
                </span>
              </div>
              <p className="text-xs text-text-muted">{asset.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAskAi(asset)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-gray hover:bg-surface-variant text-premium-purple text-xs font-semibold border border-outline-variant/40 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask AI Analysis</span>
            </button>

            <button
              onClick={() => onToggleWatchlist(asset.id)}
              className="p-2 rounded-lg border border-outline-variant/50 hover:bg-surface-gray transition-colors"
              title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              <Star className={`w-4 h-4 ${isWatchlisted ? 'fill-amber-400 text-amber-400' : 'text-text-muted'}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-surface-gray text-on-surface-variant"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Price Header & Live Counter */}
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <div className="text-3xl font-extrabold text-on-surface">
                {asset.currency === 'USD' ? '$' : asset.currency === 'EUR' ? '€' : ''}
                {asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
              <div className={`flex items-center gap-1.5 text-sm font-bold mt-1 ${isNegative ? 'text-bear-red' : 'text-bull-green'}`}>
                {isNegative ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                <span>
                  {isNegative ? '' : '+'}{asset.change.toFixed(2)} ({isNegative ? '' : '+'}{asset.changePercent.toFixed(2)}%)
                </span>
                <span className="text-xs text-text-muted font-normal ml-2">Real-time quote</span>
              </div>
            </div>

            {/* Timeframe Selectors */}
            <div className="flex bg-surface-gray p-1 rounded-xl border border-outline-variant/50">
              {(['1D', '1W', '1M', '1Y', 'ALL'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    timeframe === tf
                      ? 'bg-surface-container-lowest text-primary shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Price Area Chart */}
          <div className="w-full h-64 bg-surface-gray/40 rounded-xl p-3 border border-outline-variant/40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={strokeColor} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#737687" fontSize={11} tickLine={false} />
                <YAxis domain={['auto', 'auto']} stroke="#737687" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#191b24',
                    color: '#fff',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: '12px'
                  }}
                  formatter={(value: any) => [`$${value}`, 'Price']}
                />
                <Area type="monotone" dataKey="price" stroke={strokeColor} strokeWidth={2.5} fillOpacity={1} fill="url(#colorPrice)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Key Financial Metrics Grid */}
          <div>
            <h3 className="text-sm font-bold text-on-surface mb-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span>Key Statistics & Metrics</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-surface-gray rounded-xl">
                <span className="text-text-muted">Day High / Low</span>
                <div className="font-bold text-on-surface mt-1">
                  ${asset.dayHigh || asset.price * 1.01} / ${asset.dayLow || asset.price * 0.99}
                </div>
              </div>
              <div className="p-3 bg-surface-gray rounded-xl">
                <span className="text-text-muted">52-Week Range</span>
                <div className="font-bold text-on-surface mt-1">
                  ${asset.low52w || 'N/A'} - ${asset.high52w || 'N/A'}
                </div>
              </div>
              <div className="p-3 bg-surface-gray rounded-xl">
                <span className="text-text-muted">Market Cap / Vol</span>
                <div className="font-bold text-on-surface mt-1">
                  {asset.marketCap || asset.volume || 'N/A'}
                </div>
              </div>
              <div className="p-3 bg-surface-gray rounded-xl">
                <span className="text-text-muted">Technical Signal (RSI)</span>
                <div className="font-bold text-bull-green mt-1 flex items-center gap-1">
                  <span>{asset.technicalSentiment || 'Buy'}</span>
                  {asset.rsi && <span className="text-text-muted font-normal">({asset.rsi})</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Asset Description */}
          {asset.description && (
            <div className="p-4 bg-surface-gray/60 rounded-xl border border-outline-variant/30">
              <h4 className="text-xs font-bold text-on-surface mb-1">About {asset.name}</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">{asset.description}</p>
            </div>
          )}

          {/* AI Quick Prompts */}
          <div className="p-4 bg-gradient-to-r from-surface-gray to-surface-container-low rounded-xl border border-outline-variant/40">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-premium-purple" />
              <span className="text-xs font-bold text-on-surface">Ask AI Financial Intelligence about {asset.symbol}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                `Key drivers for ${asset.symbol}`,
                `Technical price targets for ${asset.symbol}`,
                `Bull case vs Bear case`,
                `Risk factors & Earnings preview`
              ].map((query) => (
                <button
                  key={query}
                  onClick={() => onAskAi(asset, query)}
                  className="px-3 py-1.5 rounded-lg bg-surface-container-lowest hover:bg-surface-variant text-primary text-xs font-medium border border-outline-variant/50 transition-colors"
                >
                  {query}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
