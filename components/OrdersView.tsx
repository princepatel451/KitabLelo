import React from 'react';
import { Package, MapPin, Calendar, CheckCircle2, ChevronRight, Navigation, ArrowRight, ShieldCheck } from 'lucide-react';
import { Book, OrderItem } from '../types';

interface OrdersViewProps {
  activeOrders: OrderItem[];
  pastOrders: {
    id: string;
    book: Book;
    orderNumber: string;
    completedDate: string;
    pricePaid: number;
  }[];
  onTrackOrder: (order: OrderItem) => void;
  onNavigateToBrowse: () => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  activeOrders,
  pastOrders,
  onTrackOrder,
  onNavigateToBrowse
}) => {
  return (
    <div className="pt-14 pb-20 select-none bg-gray-50/50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        
        <div className="flex items-center justify-between mb-8 border-b border-gray-150 pb-4">
          <div>
            <h2 className="font-heading text-2.5xl font-black text-gray-900 tracking-tight">Your Orders Dashboard</h2>
            <p className="text-xs text-gray-400 font-bold mt-1">
              Check live escrow statuses and review your past curriculum purchases
            </p>
          </div>
          <div className="flex gap-2">
            <span className="text-xs bg-emerald-100 text-emerald-800 border border-emerald-200 font-black px-2.5 py-1 rounded-lg uppercase">
              {activeOrders.length} Active Run
            </span>
          </div>
        </div>

        {/* SECTION 1: Active current orders mapping list */}
        <section className="space-y-6">
          <h3 className="font-heading text-base font-black text-blue-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-900 animate-ping"></span>
            Current Campus Courier Runs
          </h3>

          {activeOrders.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 shadow-md text-center max-w-lg mx-auto space-y-4">
              <div className="h-12 w-12 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center mx-auto">
                <Package className="w-6 h-6" />
              </div>
              <p className="text-sm font-black text-gray-950">No active student courier runs on campus</p>
              <p className="text-xs text-gray-400 font-bold max-w-sm mx-auto">
                No active textbook in transit right now. Head over to browsing to place a new escrow peer delivery order.
              </p>
              <button
                onClick={onNavigateToBrowse}
                className="px-5 py-2 bg-blue-950 text-white text-[11px] font-black uppercase tracking-wider rounded-xl hover:bg-blue-900 cursor-pointer transition-colors"
              >
                Go to Browse listings
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeOrders.map((order) => {
                const statusLabels: Record<string, string> = {
                  confirmed: 'Escrow Confirmed',
                  picked_up: 'Picked up by courier',
                  in_transit: 'In Transit across campus',
                  delivered: 'Arrived! Released Escrow pending'
                };
                
                return (
                  <div 
                    key={order.id}
                    className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Top status bar */}
                      <div className="flex justify-between items-center pb-3 border-b border-gray-100 mb-4">
                        <span className="text-[10px] uppercase font-black tracking-wider text-blue-900 bg-blue-50 px-2 py-0.5 rounded">
                          {statusLabels[order.status] || 'Active Escrow Order'}
                        </span>
                        <span className="text-[10px] font-bold text-gray-400">Ref ID: {order.orderNumber}</span>
                      </div>

                      {/* Info split */}
                      <div className="flex gap-4 items-start">
                        <img 
                          src={order.book.image} 
                          alt={order.book.title} 
                          className="w-14 h-20 object-cover rounded-lg border border-gray-100 shadow-inner shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <h4 className="font-heading text-sm font-extrabold text-gray-950 line-clamp-1 truncate">{order.book.title}</h4>
                          <p className="text-[11px] text-gray-400 font-bold mt-0.5">Seller: {order.book.seller?.name}</p>
                          <p className="text-xs text-blue-900 font-extrabold mt-1.5">${order.book.price}</p>
                        </div>
                      </div>

                      {/* Courier metadata info box */}
                      <div className="mt-4 bg-gray-50 rounded-xl p-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img 
                            src={order.courierAvatar} 
                            alt={order.courierName} 
                            className="w-8 h-8 rounded-full border" 
                          />
                          <div>
                            <p className="text-[10px] font-black text-gray-900">{order.courierName}</p>
                            <p className="text-[9px] text-gray-400 font-bold">Your campus courier</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] font-black text-blue-900 uppercase tracking-widest block">Remaining</span>
                          <span className="text-xs font-heading font-black">{order.status === 'delivered' ? 'Arrived' : `~ ${order.minutesRemaining} mins`}</span>
                        </div>
                      </div>
                    </div>

                    {/* Go to tracker launcher button */}
                    <button 
                      onClick={() => onTrackOrder(order)}
                      className="w-full mt-4 py-2 bg-blue-950 hover:bg-blue-900 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer select-none"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Track Courier location (Map)
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* SECTION 2: Past Orders History */}
        <section className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="font-heading text-base font-black text-gray-400 uppercase tracking-wider mb-6 flex items-center gap-2">
            <Package className="w-4 h-4 text-gray-400" />
            Completed Past Purchases
          </h3>

          {pastOrders.length === 0 ? (
            <div className="text-center py-8 text-gray-400 border border-dashed border-gray-200 rounded-2xl">
              <p className="text-xs font-bold">No historical completed transactions found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pastOrders.map((past) => (
                <div 
                  key={past.id}
                  className="bg-white rounded-2xl p-4 sm:p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex gap-4 items-center">
                    {/* Tiny thumbnail */}
                    <img 
                      src={past.book.image} 
                      alt={past.book.title} 
                      className="w-12 h-16 object-cover rounded border shrink-0 bg-gray-50"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[9px] bg-emerald-50 text-emerald-800 font-extrabold px-2 py-0.5 rounded border border-emerald-100">
                          Escrow Cleared
                        </span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">Order ID: {past.orderNumber}</span>
                      </div>
                      <h4 className="font-heading text-sm font-extrabold text-gray-905 mt-1 leading-tight">{past.book.title}</h4>
                      <p className="text-[11px] text-gray-400 font-bold mt-0.5">Author: {past.book.author} • Course Stream: {past.book.category}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-start gap-4 border-t sm:border-t-0 border-gray-50 pt-2 sm:pt-0 shrink-0">
                    <div className="sm:text-right">
                      <div className="flex items-center gap-1 sm:justify-end text-[10px] text-gray-450 font-bold">
                        <Calendar className="w-3 h-3" />
                        <span>Completed {past.completedDate}</span>
                      </div>
                      <p className="text-xs text-gray-650 font-bold mt-1">Paid: <strong className="text-blue-900">${past.pricePaid.toFixed(2)}</strong></p>
                    </div>
                    
                    <button 
                      onClick={() => alert(`Review Invoice details for order ${past.orderNumber}:\n\nReference: ${past.orderNumber}\nTextbook: ${past.book.title}\nSyllabus Match Checked: ${past.book.category}\nEscrow release authorized\nStatus: Complete`)}
                      className="px-3.5 py-1.5 hover:bg-gray-100 border border-gray-250 text-gray-700 text-[10px] font-black rounded-lg uppercase tracking-wider cursor-pointer"
                    >
                      Invoice
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Peer Escrow safeguards block */}
        <section className="bg-sky-50/50 border border-sky-100 rounded-2xl p-5 mt-12 flex gap-4 text-sky-950 items-start">
          <ShieldCheck className="w-6 h-6 text-sky-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h5 className="text-xs font-black uppercase text-sky-950 tracking-wider">Buyer Escrow Safeguard Mechanism</h5>
            <p className="text-[11px] text-sky-800 font-semibold leading-relaxed">
              CampusBooks operates as a decentralized escrow system inside Stanford University campus bounds. When you verify textbook condition physically, courier run is completed and payment gets cleared. In case of syllabus mismatches or poor bindings, notify the student courier or trigger local refund mediation instantly.
            </p>
          </div>
        </section>
        
      </div>
    </div>
  );
};

export default OrdersView;
