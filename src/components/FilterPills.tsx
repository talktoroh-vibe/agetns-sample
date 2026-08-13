import React, { useRef } from 'react';
import { MarketCategory } from '../types';

interface FilterPillsProps {
  categories: MarketCategory[];
  activeCategory: MarketCategory;
  onSelectCategory: (category: MarketCategory) => void;
}

export const FilterPills: React.FC<FilterPillsProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full flex justify-center mb-8 md:mb-stack-lg overflow-x-auto pb-2 hide-scrollbar">
      <div className="flex gap-2 px-2" ref={scrollRef}>
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2 rounded-full text-body-md font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-surface-variant text-on-surface shadow-xs scale-[1.02]'
                  : 'bg-surface text-on-surface-variant hover:bg-surface-gray hover:text-on-surface'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
};
