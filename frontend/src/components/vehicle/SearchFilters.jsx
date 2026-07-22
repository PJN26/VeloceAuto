import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function SearchFilters({ onFilterChange }) {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [priceError, setPriceError] = useState('');

  // Validate price range and notify parent of changes
  useEffect(() => {
    const minVal = parseFloat(minPrice);
    const maxVal = parseFloat(maxPrice);

    if (!isNaN(minVal) && minVal < 0) {
      setPriceError('Min price cannot be negative');
      return;
    }
    if (!isNaN(maxVal) && maxVal < 0) {
      setPriceError('Max price cannot be negative');
      return;
    }
    if (!isNaN(minVal) && !isNaN(maxVal) && maxVal < minVal) {
      setPriceError('Max price must be >= min price');
      return;
    }

    setPriceError('');

    // Trigger filter update on parent
    onFilterChange({
      make: make.trim(),
      model: model.trim(),
      category: category.trim(),
      minPrice: minPrice ? minVal : undefined,
      maxPrice: maxPrice ? maxVal : undefined,
      isValid: true,
    });
  }, [make, model, category, minPrice, maxPrice]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-brand-surface/40 backdrop-blur-xl border border-brand-border/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-20 -mt-16 mb-12"
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-8 h-8 rounded-lg bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red">
          <svg
            className="w-4.5 h-4.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
            />
          </svg>
        </div>
        <h2 className="text-xs font-bold text-brand-text uppercase tracking-widest font-poppins">
          Filter Showroom
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {/* Make Input */}
        <div>
          <label
            htmlFor="make-filter"
            className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2"
          >
            Make
          </label>
          <input
            id="make-filter"
            type="text"
            value={make}
            onChange={(e) => setMake(e.target.value)}
            className="w-full bg-brand-bg/50 border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/15 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
            placeholder="e.g. Aston Martin"
          />
        </div>

        {/* Model Input */}
        <div>
          <label
            htmlFor="model-filter"
            className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2"
          >
            Model
          </label>
          <input
            id="model-filter"
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full bg-brand-bg/50 border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/15 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
            placeholder="e.g. Vantage"
          />
        </div>

        {/* Category Input */}
        <div>
          <label
            htmlFor="category-filter"
            className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2"
          >
            Category
          </label>
          <input
            id="category-filter"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-brand-bg/50 border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/15 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
            placeholder="e.g. Coupe"
          />
        </div>

        {/* Min Price Input */}
        <div>
          <label
            htmlFor="minprice-filter"
            className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2"
          >
            Min Price ($)
          </label>
          <input
            id="minprice-filter"
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full bg-brand-bg/50 border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/15 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
            placeholder="Min Price"
            min="0"
          />
        </div>

        {/* Max Price Input */}
        <div>
          <label
            htmlFor="maxprice-filter"
            className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2"
          >
            Max Price ($)
          </label>
          <input
            id="maxprice-filter"
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full bg-brand-bg/50 border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/15 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
            placeholder="Max Price"
            min="0"
          />
        </div>
      </div>

      {priceError && (
        <div className="mt-3.5 flex items-center gap-1.5 text-xs text-red-500 font-medium">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {priceError}
        </div>
      )}
    </motion.div>
  );
}

export default SearchFilters;
