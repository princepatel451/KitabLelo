"use client";

import React from 'react';
import { Book } from '@/types';
import { mockBooks } from '@/data';

import { Search, MapPin, SlidersHorizontal, MessageSquare, BadgeCheck, ArrowUpDown, ShoppingBag, Sparkles, Info, ShoppingCart, Check } from 'lucide-react';

interface BrowseViewProps {
  onBookSelect: (book: Book) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onNavigateToChat: (book: Book) => void;
  onAddToCart: (book: Book) => void;
  cartItems: Book[];
  books?: Book[];
}

export const BrowseView: React.FC<BrowseViewProps> = ({
  onBookSelect,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchQueryChange,
  onNavigateToChat,
  onAddToCart,
  cartItems,
  books
}) => {
  const [localSearch, setLocalSearch] = React.useState(searchQuery);
  const [selectedCondition, setSelectedCondition] = React.useState<'all' | 'new' | 'likenew' | 'good'>('all');
  const [selectedPrice, setSelectedPrice] = React.useState<'all' | 'under30' | 'between' | 'above50'>('all');
  const [sortBy, setSortBy] = React.useState<'relevance' | 'priceAsc' | 'priceDesc' | 'conditionDesc' | 'distanceAsc'>('relevance');

  React.useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchQueryChange(localSearch);
  };

  const sourceBooks = books || mockBooks;
  const filteredBooks = sourceBooks.filter((book) => {
    const q = (searchQuery || localSearch || '').toLowerCase();
    const matchesSearch = 
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      (book.category || '').toLowerCase().includes(q) ||
      (book.edition || '').toLowerCase().includes(q);

    const matchesCategory = selectedCategory === '' || (book.category || '').toLowerCase() === selectedCategory.toLowerCase();

    let matchesCondition = true;
    if (selectedCondition === 'new') {
      matchesCondition = (book.conditionRating || 0) >= 9.5;
    } else if (selectedCondition === 'likenew') {
      matchesCondition = (book.conditionRating || 0) >= 8.5;
    } else if (selectedCondition === 'good') {
      matchesCondition = (book.conditionRating || 0) >= 7.0;
    }

    let matchesPrice = true;
    if (selectedPrice === 'under30') {
      matchesPrice = book.price < 30.0;
    } else if (selectedPrice === 'between') {
      matchesPrice = book.price >= 30.0 && book.price <= 50.0;
    } else if (selectedPrice === 'above50') {
      matchesPrice = book.price > 50.0;
    }

    return matchesSearch && matchesCategory && matchesCondition && matchesPrice;
  });

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === 'priceAsc') return a.price - b.price;
    if (sortBy === 'priceDesc') return b.price - a.price;
    if (sortBy === 'conditionDesc') return (b.conditionRating || 0) - (a.conditionRating || 0);
    if (sortBy === 'distanceAsc') {
      const distA = parseFloat((a.distance || '').replace(/[^0-9.]/g, '')) || 99;
      const distB = parseFloat((b.distance || '').replace(/[^0-9.]/g, '')) || 99;
      return distA - distB;
    }
    return 0;
  });

  const categories = [
    { name: 'All Streams', value: '' },
    { name: 'JEE Main', value: 'Engineering' },
    { name: 'NEET UG', value: 'Medical' },
    { name: 'UPSC Civil', value: 'UPSC' },
    { name: 'CS & IT', value: 'Computer Science' },
    { name: 'Commerce', value: 'Commerce' },
    { name: 'GATE', value: 'GATE' },
    { name: 'CAT', value: 'CAT' },
    { name: 'NDA', value: 'NDA' },
    { name: 'SSC CGL', value: 'SSC CGL' },
    { name: 'SSC CHSL', value: 'SSC CHSL' },
    { name: 'CLAT', value: 'CLAT' },
    { name: 'CA', value: 'CA' },
    { name: 'UGC NET', value: 'UGC NET' },
    { name: 'Others', value: 'Others' }
  ];

  return (
    <div className="pt-14 pb-20 select-none bg-gray-50/50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        
        <div className="bg-white rounded-2xl p-6 shadow-md mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-blue-900">Find your course textbooks</h2>
              <p className="text-xs text-gray-500 font-medium mt-0.5">Showing {sortedBooks.length} books available for exchange right now</p>
            </div>

            <form onSubmit={handleSearchSubmit} className="flex gap-2 max-w-lg w-full md:w-auto">
              <div className="flex-1 min-w-[200px] flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-900 transition-all">
                <Search className="text-gray-400 w-4 h-4 mr-2" />
                <input
                  type="text"
                  placeholder="ISBN, author, or book title..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="bg-transparent border-none text-xs w-full focus:outline-none text-gray-800"
                />
              </div>
              <button 
                type="submit"
                className="px-6 py-2 bg-blue-950 text-white font-semibold text-xs uppercase tracking-wide rounded-xl hover:bg-blue-900 transition-all active:scale-[0.98]"
              >
                Apply
              </button>
            </form>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-6 scrollbar-none border-t border-gray-100 mt-6">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => onCategoryChange(cat.value)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold shrink-0 border transition-all ${
                  (selectedCategory === cat.value)
                    ? 'bg-blue-950 text-white border-blue-950 shadow-sm'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <aside className="w-full lg:w-64 bg-white p-6 rounded-2xl shadow-md space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-1.5 font-bold text-gray-900">
                <SlidersHorizontal className="w-4 h-4" />
                <span className="font-heading text-sm font-extrabold">Filter Standards</span>
              </div>
              <button 
                onClick={() => {
                  setSelectedCondition('all');
                  setSelectedPrice('all');
                  onCategoryChange('');
                  onSearchQueryChange('');
                }}
                className="text-[10px] font-bold text-blue-900 hover:underline hover:opacity-80"
              >
                Reset All
              </button>
            </div>

            <div className="space-y-2.5">
              <h5 className="text-xs font-black text-gray-500 uppercase tracking-widest">Book Condition</h5>
              <div className="flex flex-col gap-2">
                {[
                  { label: 'All Conditions', value: 'all' },
                  { label: 'Brand New (9.5+ rating)', value: 'new' },
                  { label: 'Like New (8.5+ rating)', value: 'likenew' },
                  { label: 'Good (7.0+ rating)', value: 'good' }
                ].map((cond) => (
                  <label key={cond.value} className="flex items-center gap-2 text-xs font-semibold text-gray-600 select-none cursor-pointer">
                    <input 
                      type="radio" 
                      name="condition"
                      checked={selectedCondition === cond.value}
                      onChange={() => setSelectedCondition(cond.value as any)}
                      className="text-blue-950 focus:ring-blue-950 h-3.5 w-3.5 border-gray-300"
                    />
                    {cond.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-gray-100">
              <h5 className="text-xs font-black text-gray-500 uppercase tracking-widest">Price Budget</h5>
              <div className="flex flex-col gap-2">
                {[
                  { label: 'All Prices', value: 'all' },
                  { label: 'Under $30.00', value: 'under30' },
                  { label: '$30.00 - $50.00', value: 'between' },
                  { label: 'Above $50.00', value: 'above50' }
                ].map((pr) => (
                  <label key={pr.value} className="flex items-center gap-2 text-xs font-semibold text-gray-600 select-none cursor-pointer">
                    <input 
                      type="radio" 
                      name="price"
                      checked={selectedPrice === pr.value}
                      onChange={() => setSelectedPrice(pr.value as any)}
                      className="text-blue-950 focus:ring-blue-950 h-3.5 w-3.5 border-gray-300"
                    />
                    {pr.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-gray-100">
              <h5 className="text-xs font-black text-gray-500 uppercase tracking-widest">Sort Bookings</h5>
              <div className="relative">
                <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 pl-9 outline-none text-xs font-semibold text-gray-700"
                >
                  <option value="relevance">Sort by Relevance</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                  <option value="conditionDesc">Condition Status: Best first</option>
                  <option value="distanceAsc">Distance: Nearest first</option>
                </select>
              </div>
            </div>
          </aside>

          <div className="flex-1 w-full">
            {sortedBooks.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center max-w-xl mx-auto space-y-4 shadow-md">
                <div className="h-12 w-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                  <Info className="w-6 h-6" />
                </div>
                <h4 className="font-heading text-lg font-bold text-gray-900">No textbooks matched your filters</h4>
                <p className="text-xs text-gray-500 max-w-md mx-auto">Try clearing some of your selection categories, price budgets, or book conditions to find active peer textbook trades.</p>
                <button
                  onClick={() => {
                    setSelectedCondition('all');
                    setSelectedPrice('all');
                    onCategoryChange('');
                    onSearchQueryChange('');
                  }}
                  className="px-6 py-2 bg-blue-950 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-blue-900 transition-colors"
                >
                  Clear Search Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {sortedBooks.map((book: Book) => (
                  <div 
                    key={book.id}
                    onClick={() => onBookSelect(book)}
                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-56 relative overflow-hidden bg-gray-50">
                        <img 
                          alt={book.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                          src={book.image}
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm border border-gray-100">
                          <span className="font-heading text-xs font-black text-blue-950">{book.conditionRating}/10</span>
                          <span className="text-[9px] font-extrabold text-gray-500 uppercase">({book.conditionText})</span>
                        </div>

                        <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur px-2.5 py-0.5 rounded-md">
                          <span className="text-[9px] font-black uppercase text-emerald-300 tracking-wider">{book.category}</span>
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center gap-1 mb-2">
                          <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 fill-emerald-100" />
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{book.seller?.name.slice(0,15)} • {book.distance}</span>
                        </div>

                        <h4 className="font-heading text-sm font-bold text-gray-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug">{book.title}</h4>
                        <p className="text-xs text-gray-500 font-medium mt-1 truncate">{book.author}</p>
                        {book.courseMatch && (
                          <div className="mt-3 bg-blue-50/50 rounded-xl p-2 border border-blue-100/30">
                            <p className="text-[10px] text-blue-950 leading-relaxed truncate font-medium">✨ {book.courseMatch}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-1">
                      <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                        <div>
                          <span className="font-heading text-base text-blue-900 font-extrabold">${book.price.toFixed(2)}</span>
                          {book.originalPrice && (
                            <span className="text-[10px] text-gray-400 line-through pl-1.5 font-bold">${book.originalPrice.toFixed(2)}</span>
                          )}
                        </div>

                        <div className="flex gap-1.5">
                          <button 
                            onClick={(e) => { e.stopPropagation(); onNavigateToChat(book); }}
                            className="p-2 border border-gray-200 rounded-xl text-gray-500 hover:text-blue-950 hover:border-blue-950 hover:bg-gray-50/55 active:scale-95 transition-all shadow-sm"
                            title="Chat with student seller"
                          >
                            <MessageSquare className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); onAddToCart(book); }}
                            className={`px-3 py-1.5 font-bold text-[10px] tracking-wider uppercase rounded-xl active:scale-95 transition-all shadow-sm flex items-center gap-1.5 ${
                              cartItems.some(item => item.id === book.id)
                                ? 'bg-emerald-50 border border-emerald-500 text-emerald-700 font-extrabold'
                                : 'bg-blue-950 hover:bg-blue-900 text-white'
                            }`}
                          >
                            {cartItems.some(item => item.id === book.id) ? (
                              <>
                                <Check className="w-3 h-3" /> Added
                              </>
                            ) : (
                              <>
                                <ShoppingCart className="w-3 h-3" /> + Cart
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default BrowseView;
