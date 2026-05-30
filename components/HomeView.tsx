"use client";

import React from 'react';
import {
  Search,
  MapPin,
  ArrowRight,
  GraduationCap,
  Stethoscope,
  Building,
  Code,
  Calculator,
  BookOpen,
  Award,
  Trophy,
  Shield,
  FileText,
  Layers,
  Scale,
  Percent,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  ChevronRight as ChevronRightIcon,
  ShoppingCart,
  Check,
  BadgeCheck
} from 'lucide-react';
import { Book, ViewState } from '@/types';
import { mockBooks, campusOptions } from '@/data';

interface HomeViewProps {
  onBookSelect: (book: Book) => void;
  onViewChange: (view: ViewState) => void;
  onSearchChange: (query: string) => void;
  onCategorySelect: (category: string) => void;
  onAddToCart: (book: Book) => void;
  cartItems: Book[];
  books?: Book[];
}

const categoryItems = [
  { label: 'JEE Main', category: 'Engineering', icon: GraduationCap, bgColor: 'bg-blue-50/70 hover:bg-blue-100/90', textColor: 'text-blue-700', labelColor: 'text-blue-950', borderColor: 'border-blue-100/40' },
  { label: 'NEET UG', category: 'Medical', icon: Stethoscope, bgColor: 'bg-emerald-50/70 hover:bg-emerald-100/90', textColor: 'text-emerald-700', labelColor: 'text-emerald-950', borderColor: 'border-emerald-100/40' },
  { label: 'UPSC Civil', category: 'UPSC', icon: Building, bgColor: 'bg-amber-50/70 hover:bg-amber-100/95', textColor: 'text-amber-700', labelColor: 'text-amber-950', borderColor: 'border-amber-100/40' },
  { label: 'CS & IT', category: 'Computer Science', icon: Code, bgColor: 'bg-indigo-50/70 hover:bg-indigo-100/90', textColor: 'text-indigo-700', labelColor: 'text-indigo-950', borderColor: 'border-indigo-100/40' },
  { label: 'Commerce', category: 'Commerce', icon: Calculator, bgColor: 'bg-teal-50/70 hover:bg-teal-100/90', textColor: 'text-teal-700', labelColor: 'text-teal-950', borderColor: 'border-teal-100/40' },
  { label: 'GATE', category: 'GATE', icon: Award, bgColor: 'bg-rose-50/70 hover:bg-rose-100/90', textColor: 'text-rose-700', labelColor: 'text-rose-950', borderColor: 'border-rose-100/40' },
  { label: 'CAT', category: 'CAT', icon: Trophy, bgColor: 'bg-purple-50/70 hover:bg-purple-100/90', textColor: 'text-purple-700', labelColor: 'text-purple-950', borderColor: 'border-purple-100/40' },
  { label: 'NDA', category: 'NDA', icon: Shield, bgColor: 'bg-orange-50/70 hover:bg-orange-100/90', textColor: 'text-orange-700', labelColor: 'text-orange-950', borderColor: 'border-orange-100/40' },
  { label: 'SSC CGL', category: 'SSC CGL', icon: FileText, bgColor: 'bg-sky-50/70 hover:bg-sky-100/90', textColor: 'text-sky-700', labelColor: 'text-sky-950', borderColor: 'border-sky-100/40' },
  { label: 'SSC CHSL', category: 'SSC CHSL', icon: Layers, bgColor: 'bg-pink-50/70 hover:bg-pink-100/90', textColor: 'text-pink-700', labelColor: 'text-pink-950', borderColor: 'border-pink-100/40' },
  { label: 'CLAT', category: 'CLAT', icon: Scale, bgColor: 'bg-red-50/70 hover:bg-red-100/90', textColor: 'text-red-700', labelColor: 'text-red-950', borderColor: 'border-red-100/40' },
  { label: 'CA', category: 'CA', icon: Percent, bgColor: 'bg-lime-50/70 hover:bg-lime-100/90', textColor: 'text-lime-700', labelColor: 'text-lime-950', borderColor: 'border-lime-100/40' },
  { label: 'UGC NET', category: 'UGC NET', icon: Lightbulb, bgColor: 'bg-fuchsia-50/70 hover:bg-fuchsia-100/90', textColor: 'text-fuchsia-700', labelColor: 'text-fuchsia-950', borderColor: 'border-fuchsia-100/40' },
  { label: 'Others', category: 'Others', icon: BookOpen, bgColor: 'bg-zinc-50/70 hover:bg-zinc-100/90', textColor: 'text-zinc-750', labelColor: 'text-zinc-950', borderColor: 'border-zinc-200' }
];

export const HomeView: React.FC<HomeViewProps> = ({
  onBookSelect,
  onViewChange,
  onSearchChange,
  onCategorySelect,
  onAddToCart,
  cartItems,
  books
}) => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCampus, setSelectedCampus] = React.useState('Stanford University');
  const [showCampusDropdown, setShowCampusDropdown] = React.useState(false);
  const [isCategoriesExpanded, setIsCategoriesExpanded] = React.useState(false);

  const sourceBooks = books || mockBooks;

  // Filter 4 books for trending
  const trendingBooks = sourceBooks.slice(3, 7);

  // Filter 4 books for nearby based on distance
  const nearbyBooks = sourceBooks.slice(0, 4);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(searchQuery);
    onViewChange('browse');
  };

  const handleCategoryClick = (cat: string) => {
    onCategorySelect(cat);
    onViewChange('browse');
  };

  return (
    <div className="pt-14 pb-20 select-none bg-gray-50/50 min-h-screen">
      {/* 1. Hero Showcase Section */}
      <section className="relative w-full h-[460px] overflow-hidden flex items-center justify-center px-4 sm:px-6">
        <div className="absolute inset-0 z-0 bg-blue-950">
          <img 
            alt="Library" 
            className="w-full h-full object-cover brightness-[0.3]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5ISv17X5pgIWxWzghosbl49joj7t65hssevtdlfm4E08pQrJBQNdQwVnuc4IrFRoeA9HG23hxnQq58ODiH-bzejQI0CaOZpE0lV2g3ixwFfo0V4dzLnmsaj2Tc3opeKStcQbq-_t0ados-p3ex0B9-upKZ0zqLVsnZivsAZK7LGf12W9NcvDOf-TPVWoRAyaqANLEJTUwSVwOPYhCBbxwAlNp1m09vLVfu_F-OU2h9_KJYS27Cblq9LZjB2bpJKosVbux5-8pIIE"
          />
        </div>

        <div className="relative z-10 w-full max-w-4xl text-center text-white px-2">
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold mb-4 leading-tight tracking-tight">
            Smart savings on student essentials
          </h2>
          <p className="text-sm sm:text-lg text-gray-200/95 mb-8 max-w-2xl mx-auto font-medium leading-relaxed">
            Join thousands of students across 500+ universities buying and selling textbooks directly to their peers.
          </p>

          <form onSubmit={handleSearchSubmit} className="bg-white p-2 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center gap-2 max-w-3xl mx-auto">
            <div className="flex-1 w-full flex items-center px-3 border-b sm:border-b-0 sm:border-r border-gray-100 py-2 sm:py-0">
              <Search className="text-gray-400 w-5 h-5 mr-3 shrink-0" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, author, or ISBN..."
                className="w-full border-none focus:ring-0 text-sm py-2 bg-transparent text-gray-800 focus:outline-none placeholder:text-gray-400"
              />
            </div>
            <button 
              type="submit"
              className="w-full sm:w-auto px-8 py-3 bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md active:scale-95"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* 2. Browse by Exam & Stream */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-blue-900 mb-6">
          Browse by Exam & Stream {isCategoriesExpanded && <span className="text-sm text-gray-400 font-normal ml-2">(Showing all categories)</span>}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categoryItems.slice(0, isCategoriesExpanded ? undefined : 5).map((item) => {
            const IconComponent = item.icon as any;
            return (
              <div 
                key={item.label}
                onClick={() =>
                  {
                    handleCategoryClick(item.category)
                    console.log("Button clicked");
                  }}
                className={`${item.bgColor} p-5 rounded-2xl flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer group shadow-sm border ${item.borderColor}`}
              >
                <div className="bg-white p-3 rounded-xl shadow-sm group-hover:scale-110 transition-all text-current">
                  <IconComponent className={`w-6 h-6 ${item.textColor}`} />
                </div>
                <span className={`font-semibold text-xs uppercase tracking-wider ${item.labelColor}`}>{item.label}</span>
              </div>
            );
          })}

          {!isCategoriesExpanded ? (
            <div 
              onClick={() => setIsCategoriesExpanded(true)}
              className="bg-gray-105 hover:bg-gray-200/80 p-5 rounded-2xl flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer group shadow-sm hover:shadow-md"
            >
              <div className="bg-white p-3 rounded-xl text-gray-600 shadow-sm group-hover:scale-110 transition-all">
                <ChevronDown className="w-6 h-6" />
              </div>
              <span className="font-semibold text-xs text-gray-800 uppercase tracking-wider">View All</span>
            </div>
          ) : (
            <div 
              onClick={() => setIsCategoriesExpanded(false)}
              className="bg-gray-105 hover:bg-gray-200/80 p-5 rounded-2xl flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer group shadow-sm hover:shadow-md"
            >
              <div className="bg-white p-3 rounded-xl text-gray-600 shadow-sm group-hover:scale-110 transition-all">
                <ChevronUp className="w-6 h-6" />
              </div>
              <span className="font-semibold text-xs text-gray-800 uppercase tracking-wider">Show Less</span>
            </div>
          )}
        </div>
      </section>

      {/* 3. Trending Books Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-blue-900">Trending Books</h3>
            <p className="text-xs text-gray-500 font-medium">Most searched textbooks this week</p>
          </div>
          <button 
            onClick={() => {
              onCategorySelect('');
              onViewChange('browse');
            }}
            className="text-blue-950 hover:text-blue-900 font-bold text-xs flex items-center gap-1 select-none pr-1"
          >
            View all trending <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trendingBooks.map((book: Book) => (
            <div 
              key={book.id}
              onClick={() => onBookSelect(book)}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="h-64 relative overflow-hidden bg-gray-50">
                <img 
                  alt={book.title} 
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" 
                  src={book.image}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm border border-gray-100">
                  <span className="font-heading text-xs font-black text-blue-950">{book.conditionRating}/10</span>
                </div>
              </div>
              <div className="p-4">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest mb-1 block">
                  {book.category}
                </span>
                <h4 className="font-heading text-sm font-bold text-gray-900 mb-1 truncate block group-hover:text-blue-900 transition-colors">
                  {book.title}
                </h4>
                <p className="text-xs text-gray-500 font-medium mb-3">
                  {book.author}
                </p>
                <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                  <span className="font-heading text-lg text-blue-900 font-extrabold">${book.price.toFixed(2)}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(book);
                    }}
                    className={`p-2 rounded-xl border active:scale-90 transition-all ${
                      cartItems.some(item => item.id === book.id)
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-600'
                        : 'border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white'
                    }`}
                    title={cartItems.some(item => item.id === book.id) ? "Added to Cart" : "Add to Cart"}
                  >
                    {cartItems.some(item => item.id === book.id) ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <ShoppingCart className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Student Bundles Section */}
      <section className="bg-blue-900 text-white py-12 mt-16 shadow-inner relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="font-heading text-2xl sm:text-3.5xl font-extrabold mb-4">
                Student Bundles
              </h3>
              <p className="text-gray-200 text-sm sm:text-base mb-6 leading-relaxed">
                Get the entire semester's curriculum in one click. Save up to 40% more compared to buying individual titles. Recommended syllabus match.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur border border-white/20 p-5 rounded-2xl hover:bg-white/15 cursor-pointer transition-all">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-emerald-400 text-blue-950 p-1.5 rounded-lg">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <h5 className="font-heading font-bold text-sm">1st Year Engineering</h5>
                  </div>
                  <p className="text-xs text-gray-200 mb-4 font-medium">5 Books (Physics, Calculus, Chemistry, Mechanics...)</p>
                  <div className="flex justify-between items-center border-t border-white/10 pt-3">
                    <span className="text-lg font-extrabold">$145.00</span>
                    <span className="text-[10px] bg-emerald-300 text-emerald-950 px-2 py-0.5 rounded font-black uppercase">
                      SAVE 25%
                    </span>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur border border-white/20 p-5 rounded-2xl hover:bg-white/15 cursor-pointer transition-all">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-emerald-400 text-blue-950 p-1.5 rounded-lg">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <h5 className="font-heading font-bold text-sm">Medical Prep Starter</h5>
                  </div>
                  <p className="text-xs text-gray-200 mb-4 font-medium">3 Books + Premium Practice Question Bank</p>
                  <div className="flex justify-between items-center border-t border-white/10 pt-3">
                    <span className="text-lg font-extrabold">$190.00</span>
                    <span className="text-[10px] bg-emerald-300 text-emerald-950 px-2 py-0.5 rounded font-black uppercase">
                      SAVE 30%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar bundle illustration */}
            <div className="w-full md:w-[320px] aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden relative shadow-lg">
              <img 
                alt="Bundled textbooks list preview" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkhs5vJbKvSdUz9WJ6B7ngtXKLiWlQO6SPoCHPQq9GSWtxEnLA2LenXU80scbnaVHZnh79_FDH2oG4SuFdU5gK2mITKVNrECcGB5MLu82Ut96mKMayJ5bFzQyMG6iWOPsiT2L-qDTVASu81VQFCaKdqulyTQoFYMH8ULeIUHaWKuSuv2vORsaqlYoTa9znfc8v8VoyDzVvlOmiAoEEuPZe1WhzX4KXPml7OXK9897H2zseeUpUQFoO2gLvwgA-Hgl4RFcauJrGei4"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent flex items-end p-5">
                <button 
                  onClick={() => {
                    onCategorySelect('Engineering');
                    onViewChange('browse');
                  }}
                  className="w-full py-3 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all active:scale-95"
                >
                  Explore All Bundles
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Near University Area (Location-focused slider) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-900">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="relative inline-block">
                <h3 
                  className="font-heading text-lg sm:text-xl font-bold text-blue-900 flex items-center gap-1 cursor-pointer select-none"
                  onClick={() => setShowCampusDropdown(!showCampusDropdown)}
                >
                  Near {selectedCampus}
                  <ChevronRightIcon className={`w-4 h-4 transform transition-all ${showCampusDropdown ? 'rotate-90' : ''}`} />
                </h3>
                {showCampusDropdown && (
                  <div className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-30 pb-1">
                    {campusOptions.map((c: string) => (
                      <button
                        key={c}
                        onClick={() => {
                          setSelectedCampus(c);
                          setShowCampusDropdown(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-50 text-xs font-semibold text-gray-700"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-500 font-medium">Available for instant peer pickup today</p>
            </div>
          </div>
          <button 
            onClick={() => setShowCampusDropdown(true)}
            className="px-4 py-1.5 border border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded-xl font-bold text-xs text-gray-600 transition-colors"
          >
            Change Campus
          </button>
        </div>

        {/* Horizontal Mini Cards Slider */}
        <div className="flex gap-4 overflow-x-auto pb-4 pt-2 -mx-2 px-2 snap-x scrollbar-none scroll-smooth">
          {nearbyBooks.map((book: Book) => (
            <div 
              key={book.id}
              onClick={() => onBookSelect(book)}
              className="min-w-[280px] w-[280px] bg-white rounded-2xl p-3 shadow-md hover:shadow-lg hover:bg-gray-50/50 transition-all group cursor-pointer snap-start"
            >
              <div className="flex gap-3">
                <div className="w-20 h-28 shrink-0 bg-gray-50 rounded-xl overflow-hidden relative border border-gray-100 shadow-sm">
                  <img 
                    alt={book.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" 
                    src={book.image}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h5 className="font-heading text-xs font-extrabold text-gray-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug">
                      {book.title}
                    </h5>
                    <span className="text-[10px] font-black text-blue-900 block mt-1">
                      {book.conditionRating}/10 Condition
                    </span>
                    <div className="flex items-center gap-1 mt-1">
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 fill-emerald-100" />
                      <span className="text-[9px] font-black text-gray-500 uppercase tracking-wide">Verified Seller</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-baseline mt-2">
                    <span className="text-sm text-blue-900 font-extrabold">${book.price}</span>
                    <span className="text-[9px] text-gray-400 font-bold">{book.distance}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
