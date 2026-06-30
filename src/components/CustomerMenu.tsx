import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Star, Check, Plus, Minus, Info, 
  Sparkles, Flame, Apple, HeartHandshake, Eye,
  Clock, Heart, ShieldCheck, FlameKindling
} from 'lucide-react';
import { MenuItem } from '../types';

interface CustomerMenuProps {
  menuItems: MenuItem[];
  cart: Record<string, number>;
  onAddToCart: (itemId: string) => void;
  onRemoveFromCart: (itemId: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export default function CustomerMenu({
  menuItems,
  cart,
  onAddToCart,
  onRemoveFromCart,
  selectedCategory,
  setSelectedCategory
}: CustomerMenuProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDetailItem, setSelectedDetailItem] = useState<MenuItem | null>(null);
  const [wishlist, setWishlist] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('ros_customer_wishlist');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Save wishlist to localStorage
  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist(prev => {
      const updated = { ...prev, [id]: !prev[id] };
      localStorage.setItem('ros_customer_wishlist', JSON.stringify(updated));
      return updated;
    });
  };

  // 1. DYNAMIC CATEGORY SCHEMAS (Requirement 5)
  const categories = [
    { id: 'All', name: 'All Dishes', emoji: '🍽️' },
    { id: 'Pizza', name: 'Pizza', emoji: '🍕' },
    { id: 'Burger', name: 'Burger', emoji: '🍔' },
    { id: 'Pasta', name: 'Pasta', emoji: '🍝' },
    { id: 'Indian', name: 'Indian', emoji: '🍛' },
    { id: 'Chinese', name: 'Chinese', emoji: '🥟' },
    { id: 'Biryani', name: 'Biryani', emoji: '🍚' },
    { id: 'BBQ', name: 'BBQ', emoji: '🍖' },
    { id: 'Kebabs', name: 'Kebabs', emoji: '🍢' },
    { id: 'Seafood', name: 'Seafood', emoji: '🐟' },
    { id: 'Desserts', name: 'Desserts', emoji: '🍰' },
    { id: 'Beverages', name: 'Beverages', emoji: '🍹' },
    { id: 'Combos', name: 'Combos', emoji: '📦' }
  ];

  // 2. SMART SEARCH AUTOCOMPLETE (Requirement 6)
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    
    // Gather matching dish names and categories
    const results: string[] = [];
    
    // Check categories
    categories.forEach(cat => {
      if (cat.name.toLowerCase().startsWith(query) && cat.id !== 'All') {
        results.push(cat.name);
      }
    });

    // Check actual dishes
    menuItems.forEach(item => {
      if (item.name.toLowerCase().includes(query)) {
        results.push(item.name);
      }
    });

    setSuggestions(Array.from(new Set(results)).slice(0, 5));
  }, [searchQuery, menuItems]);

  // 3. AI RECOMMENDATION LOGIC (Requirement 7)
  const [recommendedItems, setRecommendedItems] = useState<MenuItem[]>([]);
  
  useEffect(() => {
    // Determine recommendations based on cart state or favorites
    const cartItemIds = Object.keys(cart).filter(id => cart[id] > 0);
    
    let recs: MenuItem[] = [];
    if (cartItemIds.length > 0) {
      // User has items in cart. Suggest something from "Beverages" or "Desserts" as a perfect pair!
      const cartCategories = menuItems
        .filter(item => cartItemIds.includes(item.id))
        .map(item => item.category);

      if (cartCategories.includes('Pizza') || cartCategories.includes('Burger') || cartCategories.includes('Pasta')) {
        // Recommend desserts & beverages to wash it down
        recs = menuItems.filter(item => item.category === 'Beverages' || item.category === 'Desserts');
      } else {
        // Recommend a major bestseller combo
        recs = menuItems.filter(item => item.isBestseller);
      }
    } else {
      // Empty cart, recommend Top Chef Picks & Bestsellers
      recs = menuItems.filter(item => item.isChefSpecial || item.isBestseller);
    }

    // Shuffle slightly and pick 3 unique items
    setRecommendedItems(recs.filter(item => item.available).slice(0, 3));
  }, [cart, menuItems]);

  // Main filtered listing
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && item.available;
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      
      {/* 1. STICKY SEARCH & CATEGORIES */}
      <div className="bg-[#0F1117]/95 backdrop-blur-md p-4 border-b border-slate-900 space-y-3 shrink-0 z-10">
        
        {/* Search Input with suggestions */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search gourmet pizza, wagyu, cocktails..."
            value={searchQuery}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 rounded-2xl pl-10 pr-12 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 transition-colors"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-white"
            >
              Clear
            </button>
          )}

          {/* SMART SEARCH AUTOCOMPLETE DROPDOWN (Requirement 6) */}
          <AnimatePresence>
            {showSuggestions && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute left-0 right-0 mt-1.5 bg-slate-950 border border-slate-850 rounded-2xl p-2.5 shadow-2xl z-30 space-y-1"
              >
                <div className="text-[8px] font-mono font-bold text-slate-500 uppercase tracking-widest pl-2 mb-1">
                  Instant Suggestions
                </div>
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onMouseDown={() => {
                      setSearchQuery(suggestion);
                      setShowSuggestions(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-[11px] text-slate-300 hover:bg-slate-900 hover:text-amber-400 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span>🔍</span>
                    <span>{suggestion}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Categories Horizontal scroller (Requirement 5) */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x">
          {categories.map((cat) => {
            const isSel = selectedCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.94 }}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border cursor-pointer transition-all ${
                  isSel 
                    ? 'bg-amber-500 border-amber-500 text-slate-950 font-black shadow-lg shadow-amber-500/15' 
                    : 'bg-slate-900/60 border-slate-850 text-slate-400 hover:text-white hover:border-slate-800'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.name}</span>
              </motion.button>
            );
          })}
        </div>

      </div>

      {/* 2. MAIN VIEWPORT */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-24 scrollbar-none">
        
        {/* AI RECOMMENDATION SECTION (Requirement 7) */}
        {recommendedItems.length > 0 && !searchQuery && (
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 pl-1">
              <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
              <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">
                Recommended For You
              </h3>
            </div>
            
            <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
              {recommendedItems.map(item => {
                const qty = cart[item.id] || 0;
                return (
                  <motion.div
                    key={`rec-${item.id}`}
                    whileHover={{ scale: 1.01 }}
                    className="w-56 shrink-0 bg-gradient-to-br from-[#12141D] to-slate-950 border border-amber-500/15 rounded-2xl p-3 flex flex-col justify-between space-y-2.5 relative shadow-md"
                  >
                    <div className="flex gap-2.5">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-12 h-12 rounded-xl object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <span className="text-[7px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.2 rounded-full font-mono">Pair Offer</span>
                        <h4 className="text-[10.5px] font-bold text-white truncate leading-snug mt-1">{item.name}</h4>
                        <span className="text-[10px] font-black text-amber-400">${item.price.toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => onAddToCart(item.id)}
                      className="w-full py-1.5 bg-slate-900 border border-slate-800 hover:bg-amber-500 hover:text-slate-950 hover:border-amber-500 rounded-xl text-[9px] font-extrabold text-white transition-all cursor-pointer flex items-center justify-center gap-1"
                    >
                      <Plus className="h-2.5 w-2.5" /> Quick Add Pair
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* REGULAR DISH LISTING */}
        <div className="space-y-3.5">
          <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase pl-1">
            {selectedCategory === 'All' ? 'Full Gourmet Card' : `${selectedCategory} Specialties`}
          </h3>

          {filteredItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Search className="h-8 w-8 text-slate-700 mx-auto" />
              <p className="text-xs font-bold text-slate-400">No matching dishes found</p>
              <p className="text-[10px] text-slate-600">Explore another high-end category or clear filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredItems.map((item) => {
                const qty = cart[item.id] || 0;
                const isFav = !!wishlist[item.id];
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-900/40 border border-slate-850 rounded-2xl overflow-hidden shadow-md flex gap-3.5 p-3.5 relative hover:border-slate-800 transition-all group"
                  >
                    
                    {/* Heart wishlist overlay */}
                    <button
                      onClick={(e) => toggleWishlist(item.id, e)}
                      className="absolute top-2.5 left-2.5 z-20 w-7 h-7 rounded-full bg-slate-950/80 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                    >
                      <Heart className={`h-3.5 w-3.5 ${isFav ? 'text-rose-500 fill-rose-500 scale-110' : 'text-slate-300'}`} />
                    </button>

                    {/* Dish image container */}
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 self-center">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <button
                        onClick={() => setSelectedDetailItem(item)}
                        className="absolute bottom-1 right-1 p-1 bg-slate-950/80 hover:bg-amber-500 hover:text-slate-950 text-white rounded-lg transition-all cursor-pointer"
                        title="Ingredients Details"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Dish content details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0 space-y-1.5">
                      <div className="space-y-1">
                        
                        {/* Rating row + Special tags */}
                        <div className="flex items-center justify-between gap-1">
                          <span className={`text-[7.5px] font-extrabold uppercase px-2 py-0.5 rounded border ${
                            item.vegType === 'Veg' 
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                              : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          }`}>
                            {item.vegType === 'Veg' ? '🟢 Veg' : '🔴 Non-Veg'}
                          </span>
                          
                          {item.isBestseller && (
                            <span className="text-[7.5px] bg-amber-500/10 text-amber-400 border border-amber-500/25 px-1.5 py-0.2 rounded font-mono font-bold uppercase animate-pulse">
                              ★ Bestseller
                            </span>
                          )}
                        </div>

                        <h3 className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors leading-snug truncate">
                          {item.name}
                        </h3>
                        
                        <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>

                        {/* Cooking info: calories, cookingTime, spiceLevel (Requirement 4) */}
                        <div className="flex items-center gap-2 pt-0.5 text-[8.5px] font-mono text-slate-500">
                          <span>⏱ {item.cookingTime || 12}m</span>
                          <span>•</span>
                          <span>🔥 {item.calories || 450} kcal</span>
                          {!!item.spiceLevel && item.spiceLevel > 0 && (
                            <>
                              <span>•</span>
                              <span className="text-rose-500 font-bold">
                                {'🌶️'.repeat(item.spiceLevel)}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Pricing + Cart trigger */}
                      <div className="flex justify-between items-center pt-1.5 border-t border-slate-850/40">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1">
                            <span className="text-xs font-black text-amber-400">
                              ${item.price.toFixed(2)}
                            </span>
                            <span className="text-[8px] text-slate-500 font-bold">({item.reviewsCount || 45} reviews)</span>
                          </div>
                        </div>

                        {/* Inline custom Quantity control */}
                        <div className="flex items-center">
                          <AnimatePresence mode="wait">
                            {qty > 0 ? (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-0.5"
                              >
                                <button
                                  onClick={() => onRemoveFromCart(item.id)}
                                  className="w-6 h-6 rounded-lg bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-slate-300 cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="text-[11px] font-bold text-white px-1 w-4 text-center">
                                  {qty}
                                </span>
                                <button
                                  onClick={() => onAddToCart(item.id)}
                                  className="w-6 h-6 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center text-slate-300 cursor-pointer transition-colors"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </motion.div>
                            ) : (
                              <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => onAddToCart(item.id)}
                                className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-[9.5px] font-extrabold rounded-xl flex items-center gap-1 cursor-pointer transition-colors"
                              >
                                <Plus className="h-3 w-3 stroke-[2.5]" /> Add
                              </motion.button>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 3. RECIPE INGREDIENT DETAIL MODAL */}
      <AnimatePresence>
        {selectedDetailItem && (
          <div className="absolute inset-0 bg-black/80 z-40 flex items-end">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 210 }}
              className="w-full bg-[#0F1117] border-t border-slate-800 rounded-t-[32px] p-6 space-y-5 shadow-2xl relative"
            >
              <div className="w-12 h-1 bg-slate-800 rounded-full mx-auto mb-1"></div>

              <button
                onClick={() => setSelectedDetailItem(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
              >
                ×
              </button>

              <div className="flex gap-4">
                <img 
                  src={selectedDetailItem.image} 
                  alt={selectedDetailItem.name} 
                  className="w-20 h-20 rounded-2xl object-cover border border-slate-800"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-1">
                  <span className="text-[8px] font-mono font-bold bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20">
                    {selectedDetailItem.category} Exclusive
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1">
                    {selectedDetailItem.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <span className="text-amber-400 font-extrabold">${selectedDetailItem.price.toFixed(2)}</span>
                    <span>•</span>
                    <span>⏱ {selectedDetailItem.cookingTime || 12} mins</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 bg-slate-950/50 border border-slate-850 p-3 rounded-xl text-[10px] text-slate-300 leading-relaxed">
                <p>{selectedDetailItem.description}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-extrabold tracking-wider text-slate-500 uppercase flex items-center gap-1">
                  <Apple className="h-3 w-3 text-emerald-400" /> Key Recipe Composition
                </h4>
                {selectedDetailItem.ingredients && selectedDetailItem.ingredients.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2">
                    {selectedDetailItem.ingredients.map((ing, idx) => (
                      <div key={idx} className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        <div>
                          <p className="text-[10px] text-white font-medium capitalize">
                            {ing.ingredientId.replace('ing_', '').replace(/_/g, ' ')}
                          </p>
                          <p className="text-[8px] font-mono text-slate-500">
                            Ratio: {ing.quantityNeeded} kg/dish
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-500 italic">This beverage/dessert is procedurally handcrafted with direct garden farm inputs.</p>
                )}
              </div>

              <div className="flex items-center gap-2.5 p-3.5 bg-blue-950/10 border border-blue-500/10 rounded-2xl text-[9px] text-slate-400 leading-normal">
                <ShieldCheck className="h-5 w-5 text-blue-400 shrink-0" />
                <p>Nutritional standard verified. Contains zero trans fat, zero artificial food coloring, and completely fresh organic raw ingredients.</p>
              </div>

              <button
                onClick={() => {
                  onAddToCart(selectedDetailItem.id);
                  setSelectedDetailItem(null);
                }}
                className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-2xl flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
              >
                <Plus className="h-4 w-4 stroke-[3]" /> Add to Order Meal
              </button>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
