import React from 'react';
import { 
  ArrowLeft,
  MapPin, 
  Phone, 
  MessageSquare, 
  Star, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  Sparkles,
  HelpCircle,
  Shield,
  ShieldCheck,
  ShoppingCart,
  Package,
  Truck,
  Check,
  Navigation
} from 'lucide-react';
import { Book, OrderItem } from '../types';
import { mockOrder } from '../data';

interface OrderTrackingViewProps {
  currentBook?: Book | null;
  onBack?: () => void;
}

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({ currentBook, onBack }) => {
  const [order, setOrder] = React.useState<OrderItem>(() => {
    if (currentBook) {
      return {
        ...mockOrder,
        id: `order_${currentBook.id}`,
        book: currentBook,
        orderNumber: `CB-${Math.floor(10000 + Math.random() * 90000)}`
      };
    }
    return mockOrder;
  });

  const [courierPositionIndex, setCourierPositionIndex] = React.useState(() => {
    if (order.status === 'confirmed') return 0;
    if (order.status === 'picked_up') return 1;
    if (order.status === 'in_transit') return 2;
    return 3;
  });
  const [minutesRemaining, setMinutesRemaining] = React.useState(order.minutesRemaining);
  const [status, setStatus] = React.useState<OrderItem['status']>(order.status);
  const [logsList, setLogsList] = React.useState(order.logs);

  const mapPathPoints = [
    { x: 50, y: 310, name: 'Student Union South (Pickup Point)' },
    { x: 140, y: 220, name: 'Meyer Library Quad' },
    { x: 250, y: 190, name: 'CoHo Coffee House Crossing' },
    { x: 350, y: 100, name: 'Main Library Level 2 Cubicles (Your Location)' }
  ];

  const accelerateCourier = () => {
    if (courierPositionIndex < mapPathPoints.length - 1) {
      const nextIndex = courierPositionIndex + 1;
      setCourierPositionIndex(nextIndex);
      
      const newMins = Math.max(0, minutesRemaining - 4);
      setMinutesRemaining(newMins);
      
      let nextStatus: OrderItem['status'] = 'in_transit';
      if (nextIndex === 1) nextStatus = 'picked_up';
      if (nextIndex === 3) nextStatus = 'delivered';
      setStatus(nextStatus);

      const newEvent = {
        time: `${new Date().getHours() % 12 || 12}:${new Date().getMinutes() < 10 ? '0' + new Date().getMinutes() : new Date().getMinutes()} PM`,
        text: nextIndex === 3
          ? `Alex delivered textbook inside "${mapPathPoints[nextIndex].name}"! Please verify condition to release payment.` 
          : `Alex transit progress: arriving near "${mapPathPoints[nextIndex].name}"`,
        location: mapPathPoints[nextIndex].name,
        status: (nextIndex === 3 ? 'done' : 'active') as any
      };

      const mappedPrevious = logsList.map(log => ({ ...log, status: 'done' as any }));
      setLogsList([newEvent, ...mappedPrevious]);
    } else {
      alert("Textbook delivered successfully! Escrow funds released.");
    }
  };

  const getStepStatus = (stepIndex: number) => {
    const statusHierarchy: OrderItem['status'][] = ['confirmed', 'picked_up', 'in_transit', 'delivered'];
    const currentActiveIndex = statusHierarchy.indexOf(status);
    if (stepIndex < currentActiveIndex) return 'completed';
    if (stepIndex === currentActiveIndex) return 'active';
    return 'pending';
  };

  const steps = [
    { key: 'confirmed', label: 'Order Placed', icon: ShoppingCart },
    { key: 'picked_up', label: 'Pickup Ready', icon: Package },
    { key: 'in_transit', label: 'In Transit', icon: Truck },
    { key: 'delivered', label: 'Delivered', icon: Check }
  ];

  const getProgressBarWidth = () => {
    if (status === 'confirmed') return '16.6%';
    if (status === 'picked_up') return '50%';
    if (status === 'in_transit') return '83.3%';
    return '100%';
  };

  const courierPoint = mapPathPoints[courierPositionIndex];
  const subtotal = order.book.price;
  const serviceFee = 2.50;
  const total = subtotal + serviceFee;

  return (
    <div className="pt-14 pb-24 select-none bg-slate-50/40 min-h-screen font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        
          <div className="flex items-center gap-3">
            <button
              id="track-back-btn"
              onClick={onBack}
              className="p-1.5 hover:bg-white border hover:border-gray-300 rounded-xl transition-all cursor-pointer shadow-sm text-gray-700 bg-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-heading text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
              Track Order #{order.orderNumber || 'CB-84291'}
            </h1>
          </div>

        <div id="progress-timeline-card" className="bg-white rounded-2xl border border-gray-150 p-6 shadow-sm overflow-hidden select-none">
          <div className="relative max-w-4xl mx-auto py-4">
            <div className="absolute top-10 left-12 right-12 h-1 bg-gray-100 rounded-full" />
            <div 
              className="absolute top-10 left-12 h-1 bg-emerald-600 rounded-full transition-all duration-500"
              style={{ width: `calc(${getProgressBarWidth()} - 48px)` }}
            />

            <div className="relative z-10 flex justify-between">
              {steps.map((stepItem, idx) => {
                const stepStatus = getStepStatus(idx);
                const IconComponent = stepItem.icon;
                
                return (
                  <div key={stepItem.key} className="flex flex-col items-center flex-1 max-w-[150px]">
                    <div 
                      className={`h-12 w-12 rounded-full flex items-center justify-center transition-all ${
                        stepStatus === 'completed'
                          ? 'bg-emerald-600 text-white shadow-md'
                          : stepStatus === 'active'
                          ? 'bg-emerald-600 text-white ring-4 ring-emerald-100 animate-pulse shadow-md'
                          : 'bg-gray-150 text-gray-400 border-2 border-white shadow-sm'
                      }`}
                    >
                      {stepStatus === 'completed' && stepItem.key !== 'delivered' ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <IconComponent className="w-5 h-5" />
                      )}
                    </div>
                    <span 
                      className={`text-xs sm:text-sm font-extrabold text-center mt-3 tracking-tight ${
                        stepStatus === 'completed' || stepStatus === 'active'
                          ? 'text-emerald-800 font-black'
                          : 'text-gray-400'
                      }`}
                    >
                      {stepItem.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div id="order-details-card" className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="font-heading text-base font-bold text-gray-900">Order Details</h2>
              </div>
              <div className="p-5 flex flex-col sm:flex-row gap-5">
                <img 
                  id="book-order-image"
                  alt={order.book.title}
                  src={order.book.image}
                  className="w-24 h-32 object-cover rounded-xl border border-gray-200 shrink-0 shadow-sm"
                />
                <div className="space-y-2 select-none text-left">
                  <h3 id="book-order-title" className="font-heading text-base sm:text-lg font-black text-gray-950 leading-tight">
                    {order.book.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-semibold">{order.book.author}</p>
                  
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-100/60 font-black px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                      ★ Condition: {order.book.conditionRating}/10
                    </span>
                    <span className="text-sm font-bold text-blue-955 font-mono">
                      ${order.book.price?.toFixed(2)}
                    </span>
                  </div>

                  <div className="pt-2 text-[11px] text-gray-500 font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Seller: <strong>{order.book.seller?.name || 'Sarah J.'}</strong> (Verified Student)</span>
                  </div>
                </div>
              </div>
            </div>

            <div id="delivery-details-card" className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="font-heading text-base font-bold text-gray-900">Delivery Details</h2>
              </div>
              
              <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                <div className="md:col-span-7 flex flex-col justify-between space-y-5 text-left">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase text-blue-950 tracking-widest block opacity-70">
                        Drop-Off Location
                      </span>
                      <p className="text-xs text-gray-700 font-bold leading-relaxed">
                        {order.deliveryLocation || 'North Hall - Room 302 \n East Campus, University Grounds'}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase text-blue-955 tracking-widest block opacity-70">
                        Delivery Instructions
                      </span>
                      <p className="text-xs text-gray-500 font-medium leading-relaxed italic">
                        "Please leave the book with the front desk assistant if I'm not in the room. I've already notified the hall warden. Thank you!"
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-3">
                    <Clock className="w-5 h-5 text-slate-800 shrink-0" />
                    <div className="text-left leading-normal">
                      <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Estimated Arrival</p>
                      <p className="text-xs text-gray-800 font-extrabold">{status === 'delivered' ? 'Today, Delivered' : 'Today, before 4:00 PM'}</p>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-col gap-3 min-h-[220px]">
                  <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl relative overflow-hidden shadow-inner flex flex-col justify-between p-3">
                    <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

                    <div className="z-10 flex items-center justify-between">
                      <p className="text-[9px] font-bold text-gray-300 dark-glow uppercase tracking-wide">University Campus</p>
                      {status !== 'delivered' && (
                        <button 
                          id="accelerate-courier-btn"
                          onClick={(e) => {
                            e.preventDefault();
                            accelerateCourier();
                          }}
                          className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 border border-emerald-250 text-emerald-950 text-[9px] font-black rounded-lg uppercase tracking-wide animate-pulse select-none cursor-pointer"
                        >
                          Accelerate ✨
                        </button>
                      )}
                    </div>

                    <svg className="absolute inset-0 w-full h-full p-2" viewBox="0 0 400 350" fill="none">
                      <path d="M 50 310 L 140 220 L 250 190 L 350 100" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
                      <path d="M 50 310 L 140 220 L 250 190 L 350 100" stroke="#10b981" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" className="opacity-80 animate-pulse" />

                      {mapPathPoints.map((pt, idx) => {
                        const isCourierHere = idx === courierPositionIndex;
                        return (
                          <g key={idx}>
                            <circle 
                              cx={pt.x} 
                              cy={pt.y} 
                              r={isCourierHere ? "10" : "5"} 
                              fill={isCourierHere ? "#10b981" : "#1e293b"} 
                              stroke="#0284c7" 
                              strokeWidth="2" 
                              className={isCourierHere ? "animate-pulse" : ""}
                            />
                          </g>
                        );
                      })}
                    </svg>

                    <div 
                      style={{ left: `${(courierPoint.x / 400) * 85 + 5}%`, top: `${(courierPoint.y / 350) * 80 + 8}%` }}
                      className="absolute h-7 w-7 bg-emerald-500 rounded-full border-2 border-white text-white flex items-center justify-center shadow-lg transition-all duration-700 pointer-events-none -translate-x-1/2 -translate-y-1/2"
                    >
                      <Navigation className="w-3.5 h-3.5 rotate-45 text-slate-900 fill-slate-900" />
                    </div>

                    <div className="z-10 bg-slate-950/80 backdrop-blur-sm p-2 rounded-lg border border-slate-800 flex items-center gap-2 text-left">
                      <div className="h-2 w-2 bg-emerald-500 rounded-full animate-ping shrink-0" />
                      <p className="text-[10px] text-white font-bold leading-normal truncate max-w-[140px]">
                        {courierPoint.name}
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <img 
                        alt="Courier Avatar" 
                        src={order.courierAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFivjvA2GKGCjd2TI2hZQ1BVNl5nEztDbwKvxbS3Jfz8c0HV4_VGIBORO-vONNwk8Xtd8aiHIVXLHpnqXdqa76Jl6njSmY3e65OYpWkLiDDUdC7Q9Mh9bDpnwYpUlgsKd76PkjHHVkaT5YH68qUuFPbqgBGk6jcs6k6CFQywRcyQZ-5T-2xLOos8MfNGwfDyUSiPB_IZTGUKEF1lMUOlTz8bwyJcO1PtgtWyrhc3TMdWICXp4hkcrjkfRP_n8ygL7u2w5opudL6fk'}
                        className="w-9 h-9 rounded-full object-cover border border-gray-200"
                      />
                      <div className="text-left leading-normal">
                        <div className="flex items-center gap-1">
                          <p className="text-xs font-extrabold text-gray-900">{order.courierName || 'Alex Johnson'}</p>
                          <span className="text-[8px] bg-emerald-100 text-emerald-800 font-extrabold px-1 rounded uppercase">Courier</span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-bold">★ {order.courierRating || '4.9'} rating</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button 
                        onClick={() => alert(`Calling runner Alex Johnson: +1 (555) 0142`) }
                        className="p-1 px-2.5 rounded-lg border hover:bg-white text-gray-600 border-gray-250 font-bold text-[10px] uppercase cursor-pointer"
                      >
                        Call
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

          <div className="space-y-6">
            <div id="payment-summary-card" className="bg-white rounded-2xl border border-gray-150 p-5 shadow-sm space-y-4">
              <h3 className="font-heading text-base font-bold text-gray-900 border-b border-gray-50 pb-2.5 text-left">
                Payment Summary
              </h3>

              <div id="invoice-details" className="space-y-2.5 select-none text-xs text-gray-500 font-medium">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-gray-900 font-bold">${subtotal?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Fee</span>
                  <span className="font-mono text-gray-900 font-bold">${serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-extrabold uppercase text-[10px] tracking-wider">FREE</span>
                </div>

                <div className="border-t border-gray-100 pt-3.5 flex justify-between items-center text-sm">
                  <span className="font-extrabold text-gray-900">Total</span>
                  <span className="font-mono text-blue-950 font-black text-base">${total?.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-4 p-3.5 bg-slate-50/50 rounded-xl border border-gray-150 flex items-center justify-between text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-xl border border-gray-200">
                    <Package className="w-4 h-4 text-blue-950" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">Payment Method</h4>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Scan and Pay with UPI</p>
                  </div>
                </div>
                <div className="h-5 w-5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  id="message-seller-btn"
                  onClick={() => alert(`Opening peer messaging securely...`)}
                  className="w-full bg-[#104e8b] hover:bg-[#0c3e6f] text-white font-extrabold py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  Message Seller
                </button>

                <button
                  id="help-center-btn"
                  onClick={() => alert(`CampusBooks Support & Help hotline is active. Real student agents are available.`)}
                  className="w-full border border-gray-250 bg-white hover:bg-slate-50 text-gray-650 font-extrabold py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
                >
                  <HelpCircle className="w-4 h-4" />
                  Help Center
                </button>
              </div>

            </div>

            <div id="protection-alert-card" className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex gap-3 text-emerald-955 text-left shadow-sm">
              <Shield className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-black uppercase text-emerald-900 tracking-wider">
                  CampusBooks Protection
                </h4>
                <p className="text-[11px] font-semibold text-emerald-700/80 leading-relaxed">
                  Your payment is held in escrow until you confirm book receipt and condition.
                </p>
              </div>
            </div>

            {status === 'delivered' && (
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-2xl p-5 text-center space-y-3.5 shadow-md border border-emerald-400/20 active:scale-95 animate-bounce">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-100">Escrow Vault Available</p>
                <h4 className="text-xs font-black tracking-wide leading-relaxed">
                  Textbook reported delivered nearby! Verify condition to disburse escrow funds.
                </h4>
                <button 
                  onClick={() => {
                    alert("Congratulations on your textbook purchase! Delivery confirmed. Escrow funds transferred cleanly to the peer seller.");
                  }}
                  className="w-full py-2.5 bg-white text-emerald-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-emerald-50 select-none shadow-sm cursor-pointer"
                >
                  Accept Textbook ✓
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

export default OrderTrackingView;
