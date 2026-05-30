"use client";

import React from 'react';
import { Book } from '@/types';

import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag, Info, Check } from 'lucide-react';

interface CartViewProps {
  cartItems: Book[];
  onRemoveItem: (bookId: string) => void;
  onCheckout: () => void;
  onNavigateToBrowse: () => void;
  onBookSelect: (book: Book) => void;
}

export const CartView: React.FC<CartViewProps> = ({
  cartItems,
  onRemoveItem,
  onCheckout,
  onNavigateToBrowse,
  onBookSelect
}) => {
  const [promoCode, setPromoCode] = React.useState('');
  const [promoApplied, setPromoApplied] = React.useState(false);
  const [promoError, setPromoError] = React.useState('');

  const subtotal = cartItems.reduce((acc, curr) => acc + curr.price, 0);
  const schoolDiscount = promoApplied ? subtotal * 0.1 : 0; // 10% code
  const campusServiceFee = cartItems.length > 0 ? 2.5 : 0; // Small peer fee
  const total = subtotal - schoolDiscount + campusServiceFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'STANFORD10' || promoCode.trim().toUpperCase() === 'CAMPUS10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try "STANFORD10"');
    }
  };

  return (
    <div className="pt-14 pb-20 select-none bg-gray-50/50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-heading text-2.5xl font-black text-gray-900 tracking-tight">Your Campus Shopping Cart</h2>
            <p className="text-xs text-gray-400 font-bold mt-1">
              Verify your textbook conditions and peer delivery options
            </p>
          </div>
          <span className="text-xs bg-blue-900 text-white font-black px-3 py-1 rounded-full uppercase tracking-wider">
            {cartItems.length} Items
          </span>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center max-w-xl mx-auto space-y-4 shadow-md">
            <div className="h-16 w-16 rounded-full bg-blue-50 text-blue-900 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h4 className="font-heading text-xl font-black text-gray-950">Your cart is currently empty</h4>
            <p className="text-xs text-gray-500 font-semibold max-w-sm mx-auto leading-relaxed">
              Browse textbooks listed near Stanford University, negotiate pricing, or grab student exam syllabus bundles.
            </p>
            <button
              onClick={onNavigateToBrowse}
              className="px-6 py-2.5 bg-blue-950 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-blue-900 transition-colors cursor-pointer"
            >
              Start Browsing Textbooks
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left side: item lists */}
            <div className="lg:col-span-7 space-y-4">
              {cartItems.map((item: Book) => {
                const savings = item.originalPrice ? item.originalPrice - item.price : 0;
                return (
                  <div 
                    key={item.id}
                    className="bg-white rounded-2xl p-4 shadow-md flex gap-4 hover:shadow-lg transition-all group"
                  >
                    {/* Cover photo */}
                    <div 
                      onClick={() => onBookSelect(item)}
                      className="w-20 sm:w-24 h-28 sm:h-32 bg-gray-50 rounded-xl overflow-hidden shadow-inner border border-gray-100 shrink-0 cursor-pointer"
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Meta info */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 
                            onClick={() => onBookSelect(item)}
                            className="font-heading text-sm sm:text-base font-black text-gray-950 group-hover:text-blue-900 line-clamp-1 cursor-pointer truncate"
                          >
                            {item.title}
                          </h4>
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1 text-gray-300 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-gray-400 font-bold mt-0.5">By {item.author}</p>
                        
                        <div className="flex flex-wrap items-center gap-1.5 mt-2">
                          <span className="text-[9px] bg-blue-50 border border-blue-100 text-blue-900 px-2 py-0.5 rounded font-extrabold uppercase">
                            Cond: {item.conditionRating}/10
                          </span>
                          <span className="text-[9px] bg-emerald-50 border border-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-extrabold uppercase">
                            {item.category}
                          </span>
                        </div>
                      </div>

                      {/* Distance status & Price */}
                      <div className="flex items-end justify-between mt-3">
                        <span className="text-[10px] text-gray-400 font-bold">Seller: {item.seller?.name} • {item.distance}</span>
                        <div className="text-right">
                          <span className="font-heading text-base text-blue-900 font-black">${item.price.toFixed(2)}</span>
                          {item.originalPrice && (
                            <span className="text-[10px] text-gray-405 line-through block font-medium">
                              New: ${item.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Escrow guarantee notice card */}
              <div className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-4 flex gap-3 text-emerald-950">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-black">Secure Campus Peer Escrow Guarantee</p>
                  <p className="text-[11px] text-emerald-800 font-medium leading-relaxed mt-1">
                    Your payment remains fully safeguarded in peer escrow. Hand-delivery is completed on-campus, and the courier fund is released only upon your direct visual verification.
                  </p>
                </div>
              </div>
            </div>

            {/* Right side: summary widgets */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-6 shadow-md space-y-6">
                <h3 className="font-heading text-base font-black text-blue-950 border-b border-gray-100 pb-3">
                  Checkout Summary
                </h3>

                {/* Subtotals list */}
                <div className="space-y-3.5">
                  <div className="flex justify-between items-center text-xs text-gray-500 font-bold">
                    <span>Original Peer Subtotal</span>
                    <span className="text-gray-800 font-mono">${subtotal.toFixed(2)}</span>
                  </div>

                  {promoApplied && (
                    <div className="flex justify-between items-center text-xs text-emerald-600 font-bold">
                      <span>Promo Discount (10% Code)</span>
                      <span className="font-mono">-${schoolDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-xs text-gray-500 font-bold">
                    <span>Campus Courier Escrow Fee</span>
                    <span className="text-gray-800 font-mono">${campusServiceFee.toFixed(2)}</span>
                  </div>

                  <div className="border-t border-gray-100 pt-3.5 flex justify-between items-center">
                    <span className="text-sm font-black text-gray-900 font-heading">Total School Bill</span>
                    <span className="text-xl font-black text-blue-900 font-mono">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Promo Codes */}
                <form onSubmit={handleApplyPromo} className="space-y-2 pt-3 border-t border-gray-100">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Apply Campus Promo</label>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 flex items-center">
                      <Tag className="w-3.5 h-3.5 text-gray-400 mr-2" />
                      <input 
                        type="text" 
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="e.g. STANFORD10"
                        disabled={promoApplied}
                        className="bg-transparent border-none text-xs text-gray-800 w-full focus:outline-none uppercase placeholder:text-gray-300"
                      />
                    </div>
                    <button 
                      type="submit"
                      disabled={promoApplied}
                      className={`px-4 text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                        promoApplied 
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                          : 'bg-blue-950 text-white hover:bg-blue-900'
                      }`}
                    >
                      {promoApplied ? <Check className="w-3.5 h-3.5 mr-0.5" /> : 'Apply'}
                    </button>
                  </div>
                  {promoError && <p className="text-[10px] text-red-650 font-bold">{promoError}</p>}
                  {promoApplied && <p className="text-[10px] text-emerald-600 font-bold">Promo "STANFORD10" applied! 10% discount subtracted.</p>}
                  {!promoApplied && (
                    <span className="text-[9px] text-gray-400 hover:text-blue-900 cursor-pointer font-bold block" onClick={() => setPromoCode('STANFORD10')}>
                      💡 Use core coupon: <strong>STANFORD10</strong> for 10% off
                    </span>
                  )}
                </form>

                {/* Complete buy CTA */}
                <button
                  onClick={onCheckout}
                  className="w-full py-3.5 bg-blue-950 text-white hover:bg-blue-900 font-black text-xs uppercase tracking-widest rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  Confirm Escrow Order (${total.toFixed(2)})
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Delivery point explanation banner */}
              <div className="bg-white rounded-2xl p-4 shadow-md flex items-start gap-2 text-gray-500 text-xs">
                <Info className="w-4.5 h-4.5 text-blue-900 shrink-0 mt-0.5" />
                <p className="font-semibold leading-normal">
                  Our on-campus couriers coordinate coordinates using live telemetry or chat inside the Quad. Default delivery address resolves automatically to your major University library quad.
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default CartView;
