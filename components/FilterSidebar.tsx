"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { formatPrice } from "../lib/utils";

interface FilterSidebarProps {
  categories: string[];
  selectedCategories: string[];
  priceRange: [number, number];
  maxPrice: number;
  onCategoryChange: (cat: string) => void;
  onPriceChange: (range: [number, number]) => void;
  onReset: () => void;
}

export default function FilterSidebar({
  categories, selectedCategories, priceRange, maxPrice,
  onCategoryChange, onPriceChange, onReset,
}: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const FilterContent = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-widest muted">Filters</p>
        <button onClick={onReset} className="text-xs muted hover:gold-text transition-colors">
          Reset
        </button>
      </div>

      <div>
        <p className="font-serif text-lg mb-4">Category</p>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => onCategoryChange(cat)}
                style={{ accentColor: "var(--color-gold)" }}
              />
              <span className="text-sm muted group-hover:gold-text transition-colors">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="font-serif text-lg mb-1">Price Range</p>
        <p className="text-xs muted mb-4">
          {formatPrice(priceRange[0])} — {formatPrice(priceRange[1])}
        </p>
        <input
          type="range"
          min={0}
          max={maxPrice}
          value={priceRange[1]}
          onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
          className="w-full"
          style={{ accentColor: "var(--color-gold)" }}
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:block w-56 shrink-0">
        <FilterContent />
      </aside>

      {/* Mobile filter toggle */}
      <div className="md:hidden mb-6">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex items-center gap-2 text-sm border px-4 py-2 hover:border-gold transition-colors"
          style={{ borderColor: "var(--color-border)" }}
        >
          <SlidersHorizontal size={16} />
          Filters
        </button>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween" }}
              className="fixed inset-0 z-50 flex"
            >
              <div
                className="w-72 h-full p-6 overflow-y-auto"
                style={{ backgroundColor: "var(--color-surface)" }}
              >
                <div className="flex justify-between items-center mb-8">
                  <span className="font-serif text-xl">Filters</span>
                  <button onClick={() => setMobileOpen(false)}><X size={20} /></button>
                </div>
                <FilterContent />
              </div>
              <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}