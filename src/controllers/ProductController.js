// ═══════════════════════════════════════════════════════════════════════════
// CONTROLLER: useProductController
// Manages product filtering, sorting, and search state.
// All business logic delegated to ProductModel.
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useMemo } from 'react';
import { ProductModel }      from '../models/ProductModel.js';
import { SEED_PRODUCTS, CATEGORIES } from '../data/productData.js';

export function useProductController() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortKey, setSortKey]               = useState('newest');
  const [searchQuery, setSearchQuery]       = useState('');

  // ── Derived list (computed from model logic) ──────────────────────────────

  const filteredProducts = useMemo(() => {
    let result = SEED_PRODUCTS.filter(p => p.matchesCategory(activeCategory));

    if (searchQuery.trim()) {
      result = result.filter(p => p.matchesSearch(searchQuery));
    }

    return ProductModel.sortProducts(result, sortKey);
  }, [activeCategory, sortKey, searchQuery]);

  const newArrivals = useMemo(() => SEED_PRODUCTS.filter(p => p.isNew), []);
  const saleItems   = useMemo(() => SEED_PRODUCTS.filter(p => p.isSale), []);

  // ── Actions ───────────────────────────────────────────────────────────────

  const selectCategory = (cat)   => { setActiveCategory(cat); };
  const selectSort     = (key)   => { setSortKey(key); };
  const updateSearch   = (query) => { setSearchQuery(query); };
  const resetFilters   = ()      => { setActiveCategory('All'); setSortKey('newest'); setSearchQuery(''); };

  return {
    // State
    activeCategory,
    sortKey,
    searchQuery,
    categories: CATEGORIES,
    // Derived data
    filteredProducts,
    newArrivals,
    saleItems,
    totalCount: filteredProducts.length,
    allProducts: SEED_PRODUCTS,
    // Actions
    selectCategory,
    selectSort,
    updateSearch,
    resetFilters,
  };
}
