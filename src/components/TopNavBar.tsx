import React, { useState } from 'react';
import { Search, Globe, User, Sparkles, Bookmark, Menu, X, Check } from 'lucide-react';

interface TopNavBarProps {
  onOpenSearch: () => void;
  onOpenAi: () => void;
  onOpenWatchlist: () => void;
  watchlistCount: number;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  onOpenSearch,
  onOpenAi,
  onOpenWatchlist,
  watchlistCount,
  activeCategory,
  onSelectCategory
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');

  const navLinks = [
    { name: 'Products', id: 'products' },
    { name: 'Community', id: 'community' },
    { name: 'Markets', id: 'markets', active: true },
    { name: 'Brokers', id: 'brokers' },
    { name: 'More', id: 'more' },
  ];

  const languages = ['EN', 'ES', 'DE', 'FR', 'JP', 'ZH'];

  return (
    <nav className="bg-surface w-full px-4 md:px-margin-x py-3 md:py-4 max-w-container-max mx-auto border-b border-outline-variant flex justify-between items-center z-40 sticky top-0 backdrop-blur-md bg-opacity-95">
      {/* Left: Brand Logo & Search Bar */}
      <div className="flex items-center gap-4 md:gap-gutter w-full md:w-auto justify-between md:justify-start">
        {/* Brand Logo */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); onSelectCategory('US stocks'); }}
          className="text-title-md font-bold text-on-surface flex items-center shrink-0 group"
          title="Market Intelligence / TradingView"
        >
          <svg className="mr-2 text-on-surface group-hover:text-primary transition-colors" fill="none" height="24" viewBox="0 0 32 24" width="32" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0H8V24H0V0Z" fill="currentColor"></path>
            <path d="M12 0H32V8H12V0Z" fill="currentColor"></path>
            <path d="M12 16H24V24H12V16Z" fill="currentColor"></path>
          </svg>
        </a>

        {/* Search Bar Desktop */}
        <button
          onClick={onOpenSearch}
          className="hidden md:flex items-center bg-surface-gray hover:bg-surface-variant transition-colors rounded-full px-4 py-2 w-64 text-left group"
        >
          <span className="material-symbols-outlined text-on-surface-variant mr-2 text-xl group-hover:text-primary transition-colors">
            search
          </span>
          <span className="text-body-md text-on-surface-variant group-hover:text-on-surface flex-grow transition-colors">
            Search (Ctrl+K)
          </span>
          <kbd className="hidden lg:inline-block px-2 py-0.5 text-[10px] font-semibold text-on-surface-variant bg-surface rounded border border-outline-variant">
            ⌘K
          </kbd>
        </button>

        {/* Mobile Search & Menu Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-full hover:bg-surface-gray text-on-surface-variant"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={onOpenWatchlist}
            className="p-2 rounded-full hover:bg-surface-gray text-on-surface-variant relative"
            aria-label="Watchlist"
          >
            <Bookmark className="w-5 h-5" />
            {watchlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {watchlistCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-on-surface-variant rounded-lg hover:bg-surface-gray"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => {
          const isActive = link.id === 'markets';
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                if (link.id === 'markets') onSelectCategory('US stocks');
              }}
              className={`text-body-md transition-colors px-2 py-1 rounded ${
                isActive
                  ? 'text-primary font-bold border-b-2 border-primary pb-1'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-gray'
              }`}
            >
              {link.name}
            </a>
          );
        })}
      </div>

      {/* Trailing Actions */}
      <div className="hidden md:flex items-center gap-3 shrink-0">
        {/* AI Market Analyst Trigger */}
        <button
          onClick={onOpenAi}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-gray hover:bg-surface-variant text-primary font-medium text-body-md transition-all border border-outline-variant/50"
          title="Ask Gemini AI Financial Intelligence"
        >
          <Sparkles className="w-4 h-4 text-premium-purple animate-pulse-subtle" />
          <span>Ask AI</span>
        </button>

        {/* Watchlist Trigger */}
        <button
          onClick={onOpenWatchlist}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-surface-gray text-on-surface-variant text-body-md transition-colors relative"
          title="Open Watchlist"
        >
          <Bookmark className="w-4 h-4" />
          <span>Watchlist</span>
          {watchlistCount > 0 && (
            <span className="bg-primary text-white text-xs font-bold px-1.5 py-0.5 rounded-full ml-0.5">
              {watchlistCount}
            </span>
          )}
        </button>

        {/* Language Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setLangDropdownOpen(!langDropdownOpen)}
            className="flex items-center gap-1 cursor-pointer hover:text-primary transition-colors px-2 py-1 rounded hover:bg-surface-gray"
          >
            <Globe className="w-4 h-4 text-on-surface-variant" />
            <span className="text-body-md text-on-surface-variant font-medium">{selectedLang}</span>
          </button>
          {langDropdownOpen && (
            <div className="absolute right-0 mt-2 w-28 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-lg py-1 z-50">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setSelectedLang(lang);
                    setLangDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-body-md hover:bg-surface-gray text-on-surface flex justify-between items-center"
                >
                  <span>{lang}</span>
                  {selectedLang === lang && <Check className="w-3.5 h-3.5 text-primary" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Profile */}
        <button 
          className="p-2 rounded-full hover:bg-surface-gray transition-colors text-on-surface-variant"
          title="User Profile"
        >
          <User className="w-5 h-5" />
        </button>

        {/* Get Started Button */}
        <button
          onClick={onOpenAi}
          className="bg-gradient-to-r from-primary to-premium-purple text-on-primary text-body-md font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity shadow-sm"
        >
          Get started
        </button>
      </div>

      {/* Mobile Collapsible Navigation Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-surface-container-lowest border-b border-outline-variant shadow-xl p-4 flex flex-col gap-3 md:hidden z-50">
          <button
            onClick={() => { onOpenSearch(); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 bg-surface-gray px-4 py-2.5 rounded-xl text-on-surface text-body-md font-medium"
          >
            <Search className="w-5 h-5 text-primary" />
            <span>Search Markets, Stocks & Crypto</span>
          </button>

          <div className="flex flex-col gap-1 border-y border-outline-variant/40 py-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => {
                  if (link.id === 'markets') onSelectCategory('US stocks');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-lg text-body-lg font-medium ${
                  link.id === 'markets' ? 'bg-surface-variant text-primary font-bold' : 'text-on-surface hover:bg-surface-gray'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex justify-between items-center pt-1">
            <button
              onClick={() => { onOpenAi(); setMobileMenuOpen(false); }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-gray text-primary font-semibold text-body-md"
            >
              <Sparkles className="w-4 h-4 text-premium-purple" />
              <span>Ask Gemini AI</span>
            </button>
            <button
              onClick={() => { onOpenAi(); setMobileMenuOpen(false); }}
              className="bg-gradient-to-r from-primary to-premium-purple text-white px-4 py-2 rounded-lg text-body-md font-medium"
            >
              Get started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
