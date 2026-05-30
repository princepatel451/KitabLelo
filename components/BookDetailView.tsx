"use client";

import React from 'react';
import {
  ArrowLeft,
  MapPin,
  BadgeCheck,
  ShieldCheck,
  Star,
  ChevronRight,
  ChevronLeft,
  MessageSquare,
  CreditCard,
  Bookmark,
  ChevronDown,
  ShoppingCart,
  Check,
  X,
  ZoomIn
} from 'lucide-react';
import { Book } from '@/types';
import { mockBooks } from '@/data';

interface BookDetailViewProps {
  book: Book;
  onBack: () => void;
  onNavigateToChat: (book: Book) => void;
  onBuyBook: (book: Book) => void;
  onBookSelect: (book: Book) => void;
  onAddToCart: (book: Book) => void;
  isAddedToCart: boolean;
}

export const BookDetailView: React.FC<BookDetailViewProps> = ({
  book,
  onBack,
  onNavigateToChat,
  onBuyBook,
  onBookSelect,
  onAddToCart,
  isAddedToCart
}) => {
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = React.useState(false);
  const [lightboxImageIndex, setLightboxImageIndex] = React.useState(0);

  const images = [
    book.image,
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=500',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=500',
    book.image
  ];

  const handlePrevImage = () => setLightboxImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const handleNextImage = () => setLightboxImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  React.useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrevImage();
      else if (e.key === 'ArrowRight') handleNextImage();
      else if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const recommendations = mockBooks.filter((b) => b.id !== book.id).slice(0, 2);
  const savings = book.originalPrice ? book.originalPrice - book.price : 0;
  const savingsPercent = book.originalPrice ? Math.round((savings / book.originalPrice) * 100) : 0;

  return (
    <div className="pt-14 pb-20 select-none bg-gray-50/50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 font-sans">
        <button onClick={onBack} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-900 font-bold mb-6 select-none cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Back to Browse
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-4">
            <div onClick={() => { setLightboxImageIndex(activeImageIndex); setIsLightboxOpen(true); }} className="bg-white rounded-3xl p-4 shadow-md relative aspect-[4/5] sm:aspect-square flex items-center justify-center overflow-hidden cursor-pointer group hover:shadow-lg transition-all duration-300">
              <img alt={book.title} className="max-h-full max-w-full object-contain rounded-2xl group-hover:scale-[1.01] transition-transform duration-300" src={images[activeImageIndex]} referrerPolicy="no-referrer" />
              {savingsPercent > 0 && (<div className="absolute top-4 left-4 bg-emerald-600 text-white font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-md">Save {savingsPercent}%</div>)}
              <div className="absolute bottom-4 right-4 bg-black/65 backdrop-blur-sm text-white px-2.5 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 text-[10px] font-bold"><ZoomIn className="w-3.5 h-3.5" /> Click to Zoom</div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {images.map((imgUrl, idx) => (
                <button key={idx} onClick={() => setActiveImageIndex(idx)} className={`bg-white rounded-xl p-1.5 shadow-sm border transition-all overflow-hidden aspect-square flex items-center justify-center relative select-none ${activeImageIndex === idx ? 'border-blue-950 bg-blue-50/20 shadow scale-[0.98]' : 'border-transparent hover:border-gray-200'}`}>
                  <img src={imgUrl} alt={`Thumbnail view ${idx + 1}`} className="max-h-full max-w-full object-contain rounded-lg" referrerPolicy="no-referrer" />
                  {idx === images.length - 1 && (<div className="absolute inset-0 bg-black/40 text-white flex items-center justify-center font-bold text-[10px] uppercase tracking-wider backdrop-blur-[1px]">+2 more</div>)}
                </button>
              ))}
            </div>

            <div className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-4 flex gap-3 text-emerald-955 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold">Secure Peer Safeguard Escrow</p>
                <p className="text-[11px] text-emerald-800 font-medium leading-relaxed mt-0.5">Payments are held securely in escrow. Your peer courier delivers the item directly. The funds are disbursed only once you inspect the textbook condition.</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-6 shadow-md space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[9px] bg-blue-50 text-blue-900 border border-blue-200 px-2.5 py-1 rounded-full font-black tracking-wider uppercase inline-block">{book.category} Textbook</span>
                <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full shadow-sm text-[10px] font-extrabold uppercase tracking-wide"><span>{book.conditionRating}/10</span><span className="opacity-60">•</span><span>{book.conditionText}</span></div>
              </div>

              <div className="space-y-1">
                <h1 className="font-heading text-lg sm:text-2xl font-bold text-blue-950 leading-snug tracking-tight">{book.title}</h1>
                <p className="text-xs text-gray-400 font-bold">By {book.author} • {book.edition} ({book.publishYear || 'Recent Edition'})</p>
              </div>

              <div className="p-3 bg-gray-50/50 rounded-2xl border border-gray-100/50 space-y-1.5">
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed font-semibold">{book.description}</p>
                {book.courseMatch && (<div className="text-[10px] text-blue-900 font-black tracking-wide uppercase">Course Match: <span className="bg-blue-105 text-blue-950 px-1.5 py-0.5 rounded font-bold">{book.courseMatch}</span></div>)}
              </div>

              <div className="flex items-center justify-between gap-4 py-3.5 border-t border-b border-gray-100 mb-2">
                <div>
                  <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block mb-0.5">Peer Price</span>
                  <div className="flex items-baseline gap-1.5"><span className="font-heading text-2.5xl text-blue-950 font-black">${book.price.toFixed(2)}</span>{book.originalPrice && (<span className="text-[10px] text-gray-400 line-through font-medium">${book.originalPrice.toFixed(2)} New</span>)}</div>
                </div>

                <button onClick={() => onAddToCart(book)} className={`px-4 py-2.5 font-bold text-xs uppercase tracking-widest rounded-xl shadow-sm cursor-pointer select-none active:scale-[0.98] transition-all flex items-center gap-1.5 ${isAddedToCart ? 'bg-emerald-50 border border-emerald-500 text-emerald-700' : 'bg-white border border-blue-950 text-blue-950 hover:bg-gray-50'}`}>{isAddedToCart ? (<><Check className="w-4 h-4 text-emerald-600" />Added</>) : (<><ShoppingCart className="w-4 h-4" />Add to Cart</>)}</button>
              </div>

              <div className="bg-gray-50/45 border border-gray-100/60 rounded-2xl p-4 flex items-center justify-between shadow-[inset_0_1px_3px_rgba(0,0,0,0.01)]">
                <div className="flex items-center gap-3 min-w-0">
                  <img alt={book.seller?.name} className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm shrink-0" src={book.seller?.avatar} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <h4 className="font-heading text-xs sm:text-sm font-bold text-gray-900 truncate">{book.seller?.name}</h4>
                      {book.seller?.isVerified && (<BadgeCheck className="w-4 h-4 text-blue-600 fill-blue-50 shrink-0" />)}
                    </div>
                    <p className="text-[10px] text-gray-500 font-semibold truncate">student • {book.seller?.school}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="flex items-center gap-0.5 justify-end text-amber-500 font-black text-xs"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />{book.seller?.rating}</div>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">{book.seller?.salesCount} sales</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={() => onBuyBook(book)} className="flex-1 py-3 bg-blue-950 hover:bg-blue-900 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-md cursor-pointer select-none active:scale-[0.98] transition-all flex items-center justify-center gap-2"><CreditCard className="w-4 h-4" />Buy Now</button>
                <button onClick={() => onNavigateToChat(book)} className="p-3 bg-white border border-gray-250 text-gray-700 hover:bg-gray-50 hover:text-blue-950 rounded-xl shadow-md active:scale-[0.98] transition-all flex items-center justify-center cursor-pointer shrink-0" title="Chat with Seller"><MessageSquare className="w-4.5 h-4.5" /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
          <h3 className="font-heading text-lg sm:text-xl font-black text-blue-950 mb-6">Recommended related textbook listings</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {recommendations.map((rec) => (
              <div key={rec.id} onClick={() => { onBack(); setTimeout(() => onBookSelect(rec), 100); }} className="bg-white rounded-2xl p-4 shadow-md flex gap-4 hover:shadow-lg transition-all cursor-pointer group">
                <div className="w-20 h-28 bg-gray-50 rounded-xl overflow-hidden shadow-inner border border-gray-100 shrink-0"><img alt={rec.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" src={rec.image} referrerPolicy="no-referrer" /></div>
                <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                  <div>
                    <h4 className="font-heading text-sm font-bold text-gray-950 group-hover:text-blue-900 line-clamp-1 truncate">{rec.title}</h4>
                    <p className="text-xs text-gray-400 font-semibold truncate">{rec.author}</p>
                    <span className="text-[10px] bg-indigo-50 border border-indigo-100/50 text-indigo-700 px-2 py-0.5 rounded font-black block w-fit mt-2">Condition {rec.conditionRating}/10</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2"><span className="font-heading font-extrabold text-blue-950 text-sm">${rec.price}</span><span className="text-[10.5px] text-gray-400 font-bold uppercase tracking-wide">{rec.distance}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {isLightboxOpen && (
        <div onClick={() => setIsLightboxOpen(false)} className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-fade-in">
          <button onClick={() => setIsLightboxOpen(false)} className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all cursor-pointer shadow-md z-55" aria-label="Close zoomed view"><X className="w-6 h-6" /></button>

          <button onClick={(e) => { e.stopPropagation(); handlePrevImage(); }} className="absolute left-4 sm:left-8 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 sm:p-4 rounded-full transition-all cursor-pointer z-55 border border-white/5 active:scale-95 flex items-center justify-center" aria-label="Previous physical preview"><ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" /></button>

          <div className="max-w-4xl max-h-[82vh] flex flex-col items-center justify-center relative select-none">
            <img alt={`${book.title} - Zoomed preview`} className="max-h-[75vh] max-w-full object-contain rounded-xl shadow-2xl border border-white/10 p-2 bg-white/5" src={images[lightboxImageIndex]} referrerPolicy="no-referrer" onClick={(e) => { e.stopPropagation(); handleNextImage(); }} />
            <div className="mt-4 bg-white/10 text-white/80 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-widest leading-none">Snapshot {lightboxImageIndex + 1} of {images.length}</div>
          </div>

          <button onClick={(e) => { e.stopPropagation(); handleNextImage(); }} className="absolute right-4 sm:right-8 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 sm:p-4 rounded-full transition-all cursor-pointer z-55 border border-white/5 active:scale-95 flex items-center justify-center" aria-label="Next physical preview"><ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" /></button>
          <p className="absolute bottom-6 text-white/30 text-[10px] font-black tracking-widest uppercase select-none pointer-events-none text-center">Tip: Press LEFT / RIGHT arrow keys or tap the image to cycle • ESC to exit</p>
        </div>
      )}
    </div>
  );
};

export default BookDetailView;
