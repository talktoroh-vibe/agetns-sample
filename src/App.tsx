import React, { useState, useEffect } from 'react';
import { MarketCategory, MarketAsset, NewsItem } from './types';
import { INDICES_DATA, ASSETS_BY_CATEGORY, RECENT_NEWS } from './data/marketData';
import { TopNavBar } from './components/TopNavBar';
import { HeroHeader } from './components/HeroHeader';
import { FilterPills } from './components/FilterPills';
import { IndicesSection } from './components/IndicesSection';
import { MarketGrid } from './components/MarketGrid';
import { AssetDetailModal } from './components/AssetDetailModal';
import { SearchModal } from './components/SearchModal';
import { AiAnalysisDrawer } from './components/AiAnalysisDrawer';
import { WatchlistDrawer } from './components/WatchlistDrawer';
import { NewsSection } from './components/NewsSection';
import { Footer } from './components/Footer';

const CATEGORIES: MarketCategory[] = [
  'US stocks',
  'World stocks',
  'Crypto',
  'Futures',
  'Forex',
  'Government bonds',
  'Corporate bonds',
  'ETFs',
  'Economy',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MarketCategory>('US stocks');
  const [watchlist, setWatchlist] = useState<string[]>(['sp500', 'aapl', 'btc']);
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset | null>(null);
  
  // Modals and Drawers state
  const [searchOpen, setSearchOpen] = useState(false);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [watchlistOpen, setWatchlistOpen] = useState(false);
  const [aiQuery, setAiQuery] = useState<string | undefined>(undefined);

  // Live price tick simulation state
  const [indices, setIndices] = useState<MarketAsset[]>(INDICES_DATA);
  const [categoryAssets, setCategoryAssets] = useState<Record<string, MarketAsset[]>>(ASSETS_BY_CATEGORY);

  // Combine all assets for search & watchlist
  const allAssets = [
    ...indices,
    ...Object.values(categoryAssets).flat(),
  ];

  // Real-time market tick simulator
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random asset to tick slightly
      const allList = [...indices, ...Object.values(categoryAssets).flat()];
      if (allList.length === 0) return;
      const targetIndex = Math.floor(Math.random() * allList.length);
      const target = allList[targetIndex];

      const tickDelta = (Math.random() - 0.49) * (target.price * 0.0015);
      const newPrice = Number((target.price + tickDelta).toFixed(2));
      const newChange = Number((target.change + tickDelta).toFixed(2));
      const newChangePct = Number(((newChange / (newPrice - newChange)) * 100).toFixed(2));

      if (target.category === 'Indices') {
        setIndices((prev) =>
          prev.map((item) =>
            item.id === target.id
              ? { ...item, price: newPrice, change: newChange, changePercent: newChangePct }
              : item
          )
        );
      } else {
        setCategoryAssets((prev) => {
          const cat = target.category;
          const currentCatList = prev[cat] || [];
          return {
            ...prev,
            [cat]: currentCatList.map((item) =>
              item.id === target.id
                ? { ...item, price: newPrice, change: newChange, changePercent: newChangePct }
                : item
            ),
          };
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [indices, categoryAssets]);

  const handleToggleWatchlist = (assetId: string) => {
    setWatchlist((prev) =>
      prev.includes(assetId) ? prev.filter((id) => id !== assetId) : [...prev, assetId]
    );
  };

  const handleOpenAiForAsset = (asset: MarketAsset, customQuery?: string) => {
    setSelectedAsset(asset);
    setAiQuery(customQuery);
    setAiDrawerOpen(true);
  };

  const handleOpenAiForNews = (news: NewsItem) => {
    setAiQuery(`What is the market impact of this news headline: "${news.title}"?`);
    setAiDrawerOpen(true);
  };

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col font-sans">
      {/* Top Navbar */}
      <TopNavBar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAi={() => {
          setAiQuery(undefined);
          setAiDrawerOpen(true);
        }}
        onOpenWatchlist={() => setWatchlistOpen(true)}
        watchlistCount={watchlist.length}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat as MarketCategory)}
      />

      {/* Main Container */}
      <main className="flex-grow flex flex-col items-center w-full px-4 md:px-margin-x pt-6 md:pt-stack-lg max-w-container-max mx-auto">
        {/* Hero Header */}
        <HeroHeader
          onSelectCategory={(cat) => setActiveCategory(cat as MarketCategory)}
          activeCategory={activeCategory}
        />

        {/* Category Pills */}
        <FilterPills
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={(cat) => setActiveCategory(cat)}
        />

        {/* Indices Cards Row */}
        <IndicesSection
          indices={indices}
          onSelectAsset={(asset) => setSelectedAsset(asset)}
          onSeeAllIndices={() => {
            // Can show all indices in a view
            setSelectedAsset(indices[0]);
          }}
        />

        {/* Category Asset Grid */}
        <MarketGrid
          category={activeCategory}
          assets={categoryAssets[activeCategory] || []}
          onSelectAsset={(asset) => setSelectedAsset(asset)}
          watchlist={watchlist}
          onToggleWatchlist={handleToggleWatchlist}
          onOpenAiForAsset={handleOpenAiForAsset}
        />

        {/* News Section */}
        <NewsSection
          newsItems={RECENT_NEWS}
          onAskAiAboutNews={handleOpenAiForNews}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <AssetDetailModal
        asset={selectedAsset}
        onClose={() => setSelectedAsset(null)}
        isWatchlisted={selectedAsset ? watchlist.includes(selectedAsset.id) : false}
        onToggleWatchlist={handleToggleWatchlist}
        onAskAi={(asset, query) => handleOpenAiForAsset(asset, query)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        allAssets={allAssets}
        onSelectAsset={(asset) => setSelectedAsset(asset)}
      />

      <AiAnalysisDrawer
        isOpen={aiDrawerOpen}
        onClose={() => setAiDrawerOpen(false)}
        selectedAsset={selectedAsset}
        initialQuery={aiQuery}
      />

      <WatchlistDrawer
        isOpen={watchlistOpen}
        onClose={() => setWatchlistOpen(false)}
        watchlistIds={watchlist}
        allAssets={allAssets}
        onRemove={handleToggleWatchlist}
        onSelectAsset={(asset) => setSelectedAsset(asset)}
      />
    </div>
  );
}
