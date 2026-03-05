"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import ProductCard from "../../components/ProductCard";
import FilterSidebar from "../../components/FilterSidebar";
import productsData from "../../data/products.json";
import type { Product } from "../../types";

const allProducts = productsData as Product[];
const allCategories = [...new Set(allProducts.map((p) => p.category))];
const maxPrice = Math.max(...allProducts.map((p) => p.price));

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const reset = () => {
    setSearch("");
    setSelectedCategories([]);
    setPriceRange([0, maxPrice]);
  };

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      const matchCat =
        selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchSearch && matchCat && matchPrice;
    });
  }, [search, selectedCategories, priceRange]);

  return (
    <div style={{ paddingTop: "var(--nav-height)" }} className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12 text-center">
        <p className="text-xs tracking-[0.4em] uppercase gold-text mb-3">Our Collection</p>
        <h1 className="font-serif text-5xl font-light">Shop All</h1>
      </div>

      <div className="relative mb-10 max-w-md mx-auto">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 muted" />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 text-sm border bg-transparent outline-none focus:border-gold transition-colors font-sans"
          style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
        />
      </div>

      <div className="flex gap-12">
        <FilterSidebar
          categories={allCategories}
          selectedCategories={selectedCategories}
          priceRange={priceRange}
          maxPrice={maxPrice}
          onCategoryChange={toggleCategory}
          onPriceChange={setPriceRange}
          onReset={reset}
        />

        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-serif text-2xl muted">No products found</p>
              <button onClick={reset} className="mt-4 text-sm gold-text underline">
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <p className="text-xs muted mb-6 tracking-wider">
                {filtered.length} product{filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}