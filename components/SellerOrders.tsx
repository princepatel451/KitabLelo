import React from 'react';
import { 
  Package, 
  Clock, 
  MapPin, 
  CheckCircle, 
  Truck, 
  User as UserIcon, 
  AlertCircle, 
  TrendingUp,
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  Check,
  ClipboardList
} from 'lucide-react';
import { Book, User } from '../types';

export interface SellerOrder {
  id: string;
  book: Book;
  buyerName: string;
  buyerAvatar: string;
  buyerSchool: string;
  price: number;
  orderNumber: string;
  date: string;
  status: 'pending_pickup' | 'in_transit' | 'completed' | 'canceled';
  courierName?: string;
  deliveryLocation: string;
}

interface SellerOrdersProps {
  orders: SellerOrder[];
  onUpdateOrderStatus: (orderId: string, status: 'pending_pickup' | 'in_transit' | 'completed') => void;
  onBookSelect: (book: Book) => void;
}

export const SellerOrders: React.FC<SellerOrdersProps> = ({
  orders,
  onUpdateOrderStatus,
  onBookSelect
}) => {
  const [activeTab, setActiveTab] = React.useState<'active' | 'completed'>('active');

  const activeOrders = orders.filter(o => o.status === 'pending_pickup' || o.status === 'in_transit');
  const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'canceled');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending_pickup':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] bg-amber-50 text-amber-800 border border-amber-100 px-2.5 py-0.5 rounded font-black tracking-wider uppercase">
            <Clock className="w-3 h-3" />
            Pending Pickup
          </span>
        );
      case 'in_transit':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] bg-blue-50 text-blue-800 border border-blue-100 px-2.5 py-0.5 rounded font-black tracking-wider uppercase">
            <Truck className="w-3 h-3" />
            In Transit
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-2.5 py-0.5 rounded font-black tracking-wider uppercase">
            <CheckCircle className="w-3 h-3" />
            Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] bg-gray-50 text-gray-800 border border-gray-100 px-2.5 py-0.5 rounded font-black tracking-wider uppercase">
            Canceled
          </span>
        );
    }
  };

  const renderOrderCard = (order: SellerOrder) => {
    return (
      <div 
        key={order.id}
        className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all"
      >
        {/* Header Ribbon of Card */}
        <div className="bg-gray-50/50 px-5 py-3 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-black text-gray-550">Order {order.orderNumber}</span>
            <span className="text-xs text-gray-400 font-bold">•</span>
            <span className="text-xs text-gray-400 font-bold">{order.date}</span>
          </div>
          <div>
            {getStatusBadge(order.status)}
          </div>
        </div>

        {/* Content area */}
        <div className="p-5 flex flex-col md:flex-row gap-5">
          {/* Textbook column */}
          <div 
            onClick={() => onBookSelect(order.book)}
            className="flex gap-3.5 flex-1 min-w-0 cursor-pointer group"
          >
            <div className="w-16 h-22 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 shrink-0 shadow-inner">
              <img src={order.book.image} alt={order.book.title} className="w-full h-full object-cover group-hover:scale-105 transition-all" />
            </div>
            <div className="min-w-0 py-0.5">
              <span className="text-[9px] bg-blue-105 text-blue-950 font-black px-2 py-0.5 rounded uppercase block w-fit mb-1">{order.book.category}</span>
              <h4 className="font-heading text-sm font-black text-gray-900 group-hover:text-blue-900 line-clamp-1 truncate">{order.book.title}</h4>
              <p className="text-xs text-gray-400 font-bold mt-0.5">By {order.book.author}</p>
              <div className="text-xs font-extrabold text-blue-900 mt-2">
                Sale: <span className="font-black">${order.price.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Delivery location / Courier details Column */}
          <div className="md:w-60 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-5 space-y-2.5">
            <div>
              <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest block mb-1">Campus Handover Spot</span>
              <div className="flex items-start gap-1.5 text-xs text-gray-600 font-semibold leading-relaxed">
                <MapPin className="w-3.5 h-3.5 text-blue-900 shrink-0 mt-0.5" />
                <span>{order.deliveryLocation}</span>
              </div>
            </div>
            {order.courierName && (
              <div>
                <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest block mb-1">Peer Courier Assigned</span>
                <p className="text-xs text-gray-700 font-bold">{order.courierName}</p>
              </div>
            )}
          </div>

          {/* Buyer details Column */}
          <div className="md:w-56 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-5 space-y-2">
            <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest block">Student Buyer Info</span>
            <div className="flex items-center gap-2.5">
              <img src={order.buyerAvatar} alt={order.buyerName} className="w-8 h-8 rounded-full border border-gray-200 object-cover" />
              <div className="min-w-0">
                <h5 className="text-xs font-black text-gray-900 truncate">{order.buyerName}</h5>
                <p className="text-[10px] text-gray-400 font-bold truncate">{order.buyerSchool}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls for Jordan’s testing of statuses */}
        {order.status !== 'completed' && order.status !== 'canceled' && (
          <div className="bg-blue-50/20 px-5 py-3 border-t border-gray-100 flex items-center justify-between gap-4 flex-col sm:flex-row">
            <div className="flex items-start gap-1.5 text-[10px] text-blue-950 font-bold">
              <AlertCircle className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
              <span>
                Funds are held in CampusEscrow. Funds are released instantly to your balance after status is marked Completed.
              </span>
            </div>

            <div className="flex gap-2 self-stretch sm:self-center shrink-0">
              {order.status === 'pending_pickup' && (
                <button
                  onClick={() => onUpdateOrderStatus(order.id, 'in_transit')}
                  className="flex-1 sm:flex-none py-2 px-4 bg-blue-950 hover:bg-blue-900 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-lg active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Truck className="w-3.5 h-3.5" />
                  Mark as Dispatched (With Courier)
                </button>
              )}
              {order.status === 'in_transit' && (
                <button
                  onClick={() => onUpdateOrderStatus(order.id, 'completed')}
                  className="flex-1 sm:flex-none py-2 px-4 bg-emerald-600 hover:bg-emerald-550 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-lg active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 shadow-sm shadow-emerald-50"
                >
                  <Check className="w-3.5 h-3.5" />
                  Confirm Peer Handover (Complete)
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="pt-14 pb-24 bg-gray-50/50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 font-sans">
        
          {/* Title row */}
          <div className="mb-8">
            <h2 className="font-heading text-xl sm:text-2xl font-black text-blue-950">Student Textbook Orders</h2>
            <p className="text-xs text-gray-500 font-bold mt-1">Track payments held in safe campus escrow and handovers</p>
          </div>

          {/* Tab switchers */}
          <div className="flex border-b border-gray-200 mb-6 bg-white rounded-xl p-1 shadow-sm w-fit border">
            <button
              onClick={() => setActiveTab('active')}
              className={`py-2 px-4 rounded-lg text-xs font-black transition-all ${
                activeTab === 'active'
                  ? 'bg-blue-950 text-white shadow-sm'
                  : 'text-gray-500 hover:text-blue-900'
              }`}
            >
              Active Orders ({activeOrders.length})
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`py-2 px-4 rounded-lg text-xs font-black transition-all ${
                activeTab === 'completed'
                  ? 'bg-blue-950 text-white shadow-sm'
                  : 'text-gray-500 hover:text-blue-900'
              }`}
            >
              Past Handovers ({completedOrders.length})
            </button>
          </div>

          {/* Main layout lists */}
          {activeTab === 'active' ? (
            <div className="space-y-6">
              {activeOrders.length === 0 ? (
                <div className="bg-white rounded-3xl p-10 text-center shadow-md max-w-lg mx-auto space-y-4">
                  <div className="bg-gray-50 text-gray-400 p-4 rounded-full w-fit mx-auto">
                    <ClipboardList className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-black text-gray-900">No active incoming orders</h4>
                    <p className="text-xs text-gray-400 font-bold mt-1">
                      When students buy your textbooks or match peer couriers, they will show up listed here. You can advance progress directly.
                    </p>
                  </div>
                </div>
              ) : (
                activeOrders.map(renderOrderCard)
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {completedOrders.length === 0 ? (
                <div className="bg-white rounded-3xl p-10 text-center shadow-md max-w-lg mx-auto space-y-4">
                  <div className="bg-gray-50 text-gray-400 p-4 rounded-full w-fit mx-auto">
                    <ClipboardList className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-black text-gray-900">No past completed orders</h4>
                    <p className="text-xs text-gray-400 font-bold mt-1">
                      Handovers completed successfully will be logged here with complete transaction timestamps.
                    </p>
                  </div>
                </div>
              ) : (
                completedOrders.map(renderOrderCard)
              )}
            </div>
          )}

      </div>
    </div>
  );
};

export default SellerOrders;
