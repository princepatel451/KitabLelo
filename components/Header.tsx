import React from 'react';
import { BookOpen, Search, SlidersHorizontal, MessageSquare, LogIn, ArrowLeftRight, Bell, HelpCircle } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  onSearch: (query: string) => void;
  userEmail?: string;
  isLoggedIn: boolean;
  onLogout: () => void;
  isSellerMode: boolean;
  onToggleSellerMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  onSearch,
  userEmail,
  isLoggedIn,
  onLogout,
  isSellerMode,
  onToggleSellerMode
}) => {
  const [query, setQuery] = React.useState('');
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
    onViewChange('browse');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm h-14 flex items-center justify-between px-4 sm:px-6 select-none">
      {/* Brand logo */}
      <div 
        className="flex items-center gap-2 cursor-pointer select-none" 
        onClick={() => onViewChange(isLoggedIn ? (isSellerMode ? 'seller_dashboard' : 'home') : 'login')}
        id="brand-logo"
      >
        <div className="bg-blue-900 text-white p-1 rounded-lg">
          <BookOpen className="w-5 h-5" />
        </div>
        <h1 className="text-xl font-normal font-heading text-blue-900 tracking-tight">CampusBooks</h1>
      </div>

      {/* Navigation - desktop */}
      {isLoggedIn && (
        <nav className="hidden md:flex items-center gap-1">
          {isSellerMode ? (
            <>
              <button
                onClick={() => onViewChange('seller_dashboard')}
                className={`px-4 py-1.5 rounded-lg text-sm font-normal transition-all duration-200 ${
                  currentView === 'seller_dashboard'
                    ? 'text-blue-900 bg-blue-50 font-normal'
                    : 'text-gray-500 hover:text-blue-950 hover:bg-gray-50 font-normal'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => onViewChange('seller_listings')}
                className={`px-4 py-1.5 rounded-lg text-sm font-normal transition-all duration-200 ${
                  currentView === 'seller_listings'
                    ? 'text-blue-900 bg-blue-50 font-normal'
                    : 'text-gray-500 hover:text-blue-950 hover:bg-gray-50 font-normal'
                }`}
              >
                Listings
              </button>
              <button
                onClick={() => onViewChange('seller_orders')}
                className={`px-4 py-1.5 rounded-lg text-sm font-normal transition-all duration-200 ${
                  currentView === 'seller_orders'
                    ? 'text-blue-900 bg-blue-50 font-normal'
                    : 'text-gray-500 hover:text-blue-950 hover:bg-gray-50 font-normal'
                }`}
              >
                Orders
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onViewChange('home')}
                className={`px-4 py-1.5 rounded-lg text-sm font-normal transition-all duration-200 ${
                  currentView === 'home'
                    ? 'text-blue-900 bg-blue-50 font-normal'
                    : 'text-gray-500 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => onViewChange('browse')}
                className={`px-4 py-1.5 rounded-lg text-sm font-normal transition-all duration-200 ${
                  currentView === 'browse'
                    ? 'text-blue-900 bg-blue-50 font-normal'
                    : 'text-gray-500 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Browse
              </button>
              <button
                onClick={() => onViewChange('cart')}
                className={`px-4 py-1.5 rounded-lg text-sm font-normal transition-all duration-200 ${
                  currentView === 'cart'
                    ? 'text-blue-900 bg-blue-50 font-normal'
                    : 'text-gray-500 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Cart
              </button>
              <button
                onClick={() => onViewChange('orders')}
                className={`px-4 py-1.5 rounded-lg text-sm font-normal transition-all duration-205 ${
                  currentView === 'orders'
                    ? 'text-blue-900 bg-blue-50 font-normal'
                    : 'text-gray-500 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                Orders
              </button>
            </>
          )}
        </nav>
      )}

      {/* Right widgets */}
      <div className="flex items-center gap-3">
        {isLoggedIn ? (
          <>
            {/* Desktop search bar */}
            <form onSubmit={handleSubmit} className="hidden lg:flex items-center bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200/80 w-64 focus-within:ring-2 focus-within:ring-blue-950 transition-all">
              <Search className="text-gray-400 w-4 h-4 mr-2 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isSellerMode ? "Search orders, listings, or messages..." : "Search by title, author, or ISBN..."}
                className="bg-transparent border-none text-xs w-full focus:outline-none placeholder:text-gray-400 text-gray-800 font-normal outline-none"
              />
            </form>

            <button 
              onClick={onToggleSellerMode}
              className={`hidden md:flex px-3 py-1.5 border font-normal text-xs uppercase tracking-wider rounded-xl cursor-pointer select-none active:scale-[0.98] transition-all items-center justify-center gap-1 shrink-0 ${
                isSellerMode 
                  ? 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100/50' 
                  : 'bg-blue-950 border-transparent text-white hover:bg-blue-900'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>{isSellerMode ? "Switch to Buyer" : "Switch to Seller"}</span>
            </button>

            {/* Profile badge with popup list support */}
            <div className="relative flex items-center gap-2 pl-1 border-l border-gray-200">
              <div 
                className="h-8 w-8 rounded-full bg-blue-900 text-white flex items-center justify-center font-normal text-xs shadow-inner cursor-pointer hover:opacity-90 select-none transition-all"
                title={userEmail || "Student"}
                onClick={() => setShowProfileMenu(prev => !prev)}
              >
                {userEmail ? userEmail.slice(0, 2).toUpperCase() : 'AL'}
              </div>

              {showProfileMenu && (
                <>
                  {/* Absolute overlay backdrop to handle outside clicks securely */}
                  <div 
                    className="fixed inset-0 z-40 bg-transparent" 
                    onClick={() => setShowProfileMenu(false)} 
                  />
                  
                  {/* Elegant absolute popover card */}
                  <div className="absolute right-0 top-9 w-52 bg-white border border-gray-150 rounded-xl shadow-lg py-2.5 z-50 text-left font-sans">
                    <div className="px-4 py-1.5 border-b border-gray-100 mb-2">
                      <p className="text-[9px] text-gray-400 uppercase tracking-wider font-normal">Account</p>
                      <p className="text-xs font-normal text-gray-800 truncate mt-0.5" title={userEmail || 'Alex'}>
                        {userEmail || 'Alex'}
                      </p>
                    </div>

                    {/* Mobile View Toggle Seller/Buyer inside pop-up */}
                    <div className="block md:hidden px-2 pb-2 border-b border-gray-100 mb-1.5">
                      <button
                        onClick={() => {
                          onToggleSellerMode();
                          setShowProfileMenu(false);
                        }}
                        className={`w-full py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-normal text-[11px] uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] ${
                          isSellerMode 
                            ? 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100/50' 
                            : 'bg-blue-950 text-white border-transparent hover:bg-blue-900'
                        }`}
                      >
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                        <span>{isSellerMode ? "Switch to Buyer" : "Switch to Seller"}</span>
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        onLogout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors font-normal"
                    >
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </>
        ) : (
          <button 
            onClick={() => onViewChange('login')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-950 text-white font-normal text-xs uppercase tracking-wide rounded-lg hover:bg-blue-900 active:scale-95 transition-all"
          >
            <LogIn className="w-4 h-4" />
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
