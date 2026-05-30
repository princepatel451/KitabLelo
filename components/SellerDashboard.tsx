import React from 'react';
import { 
  CreditCard, 
  Clipboard, 
  Truck, 
  Eye, 
  Pencil, 
  Plus, 
  TrendingUp, 
  ShieldCheck, 
  SquarePen, 
  ChevronDown,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { Book } from '../types';

interface SellerDashboardProps {
  books: Book[];
  onNavigateToView: (view: 'seller_dashboard' | 'seller_listings' | 'seller_orders') => void;
  onNavigateToChat: (book: Book) => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({
  books,
  onNavigateToView,
  onNavigateToChat
}) => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const [selectedPeriod, setSelectedPeriod] = React.useState('This Month');
  const [dropdownStatus, setDropdownStatus] = React.useState<string | null>(null);

  const calculusBook = {
    title: 'Calculus: Early Transcendentals, 9th Ed.',
    isbn: '978-1337613927',
    price: 85.00,
    condition: 'Like New',
    views: 142,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqSFFUKEOtD74D46RRZXs5Oa8hFhaEvJxe6Klm-R3zcyQrzYzGGPrJPVnj-U12yyfxlYwWPhYHP2JCB0jI-_-db-j9MO6O7T0kaXJK7hZbBoroRdDp5v3EwzZtXvM5PNxe5jodyx4YLdr2z6NWe6YJYAxB5gyLgAKlPPVGvnqbRiwqOZ3cWytmD1cybxT_5Oq_JsVF-Go788nAEDqfyCcx_hOxHa1uJdLEc8su8uMOW5sdUrHkA4Tbfs9c5Bi6JEbzzwJ4h-NLSKw'
  };

  const biologyBook = {
    title: 'Campbell Biology, 12th Ed.',
    isbn: '978-0135188743',
    price: 110.00,
    condition: 'Good',
    views: 89,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArGiScAbmfK1v2FGzXPgkwPXLMMNAmZn-bXU5sPyt8jFAFUNog1JdSjf69zpyg46WI_wSiH5wKQfklANr_DHIy3Znv5TMEWUiTWZWyv6i3VR0F7CGPoGX_pK6xwZqgNucZqffX4HN579a4oFW1y87wAZ_60Gcjr3dJtBjm0Cszb002216Tqo5uVfNey5LO9L_090Bp4SV6vD1X2-3G8GFb0yt5FO_sniS9tYzmvcnRJVqySlQ1GtKjHXq8QRZsAmShfXqhtutRf58'
  };

  const activePeriods = ['This Week', 'This Month', 'Last 3 Months', 'This Year'];

  const graphData: Record<string, { labels: string[], values: number[], highlight: string }> = {
    'This Week': {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      values: [20, 45, 30, 80, 50, 95, 75],
      highlight: 'Sun'
    },
    'This Month': {
      labels: ['W1', 'W2', 'W3', 'W4'],
      values: [15, 35, 70, 90],
      highlight: 'W3'
    },
    'Last 3 Months': {
      labels: ['Mar', 'Apr', 'May'],
      values: [30, 65, 85],
      highlight: 'May'
    },
    'This Year': {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      values: [25, 55, 45, 90],
      highlight: 'Q4'
    }
  };

  const currentData = graphData[selectedPeriod] || graphData['This Month'];

  const points = currentData.values.map((val, i) => {
    const x = currentData.values.length > 1 ? (i / (currentData.values.length - 1)) * 100 : 50;
    const y = 100 - val;
    return { x, y, value: val };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const fillPath = points.length > 0 
    ? `${linePath} L ${points[points.length - 1].x} 100 L ${points[0].x} 100 Z` 
    : '';

  const [messages, setMessages] = React.useState([
    {
      id: 'msg_1',
      sender: 'Sarah Jenkins',
      time: '10m ago',
      text: "Is 'Calculus Early Tran...",
      fullText: "Hey! Is 'Calculus: Early Transcendentals, 9th Ed.' still available? I can meet you at the campus library today afternoon.",
      unread: true,
      avatar: calculusBook.image,
      bookId: 'book6'
    },
    {
      id: 'msg_2',
      sender: 'Mike Chen',
      time: '2h ago',
      text: 'Great, I can meet at the li...',
      fullText: "Great, I can meet at the engineering library entrance. Around 3:00 PM works perfect for me.",
      unread: false,
      avatar: biologyBook.image,
      bookId: 'book7'
    }
  ]);

  const handleComposeNotice = () => {
    const target = books.find(b => b.title.includes('Calculus')) || books[0];
    if (target) {
      onNavigateToChat(target);
    }
  };

  const handleRowAction = (type: string) => {
    setDropdownStatus(`Action '${type}' triggered. Navigating to listings controller...`);
    setTimeout(() => {
      onNavigateToView('seller_listings');
    }, 1200);
  };

  return (
    <div className="pt-14 pb-24 bg-[#f8f9fc] min-h-screen select-none font-sans">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 space-y-6">
        
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-medium tracking-tight text-gray-900">
                Welcome back, Alex.
              </h2>
              <p className="text-sm text-gray-500 font-normal mt-1">
                Here's what's happening with your marketplace today.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-[#d1fadf] text-[#027a48] px-3 py-1.5 rounded-full border border-[#a6f4c5] w-fit shrink-0 shadow-sm">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-normal">Account Health: Excellent</span>
            </div>
          </div>

          {dropdownStatus && (
            <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-2.5 rounded-xl text-xs font-normal transition-all duration-300">
              {dropdownStatus}
            </div>
          )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                <CreditCard className="w-[18px] h-[18px] stroke-[1.5]" />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-normal text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+12% vs last month</span>
              </div>
            </div>
            <div className="mt-5">
              <span className="text-sm font-normal text-gray-500">Total Earnings</span>
              <h3 className="text-[32px] font-medium text-gray-950 leading-none mt-1.5">$4,852.00</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 shrink-0">
                <Clipboard className="w-[18px] h-[18px] stroke-[1.5]" />
              </div>
            </div>
            <div className="mt-5">
              <span className="text-sm font-normal text-gray-500">Active Listings</span>
              <h3 className="text-[32px] font-medium text-gray-950 leading-none mt-1.5">12</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                <Truck className="w-[18px] h-[18px] stroke-[1.5]" />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-normal text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+5 this week</span>
              </div>
            </div>
            <div className="mt-5">
              <span className="text-sm font-normal text-gray-500">Orders This Month</span>
              <h3 className="text-[32px] font-medium text-gray-950 leading-none mt-1.5">28</h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="bg-white p-6 rounded-2xl shadow-md lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-medium text-gray-900">Earnings Performance</h3>
              <div className="relative">
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-50 hover:bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-lg transition-all"
                >
                  <span>{selectedPeriod}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400 stroke-[1.5]" />
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-1.5 w-32 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-20">
                    {activePeriods.map((period) => (
                      <button
                        key={period}
                        onClick={() => {
                          setSelectedPeriod(period);
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        {period}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="h-56 w-full relative flex flex-col justify-between pt-4">
              <div className="absolute inset-y-0 left-0 w-8 flex flex-col justify-between text-xs text-gray-400 font-normal pt-2 pb-6">
                <span>$1k</span>
                <span>$500</span>
                <span>$0</span>
              </div>

              <div className="ml-10 h-44 border-b border-gray-200/60 relative flex-1">
                <div className="absolute inset-x-0 h-0 top-[0%] border-t border-dashed border-gray-150/60" />
                <div className="absolute inset-x-0 h-0 top-[50%] border-t border-dashed border-gray-150/60" />
                <svg className="w-full h-full text-blue-500/5 absolute inset-0 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {fillPath && (
                    <path d={fillPath} fill="url(#blue-accent-gradient)" />
                  )}
                  {linePath && (
                    <path d={linePath} fill="none" stroke="#2563eb" strokeWidth="1.5" />
                  )}
                  <defs>
                    <linearGradient id="blue-accent-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0.00" />
                    </linearGradient>
                  </defs>
                </svg>

                {points.map((p, idx) => (
                  <div 
                    key={idx}
                    style={{ 
                      left: `${p.x}%`, 
                      bottom: `${p.value}%` 
                    }}
                    className="absolute w-2 h-2 rounded-full bg-blue-600 border border-white shadow-sm transform -translate-x-1/2 translate-y-1/2 z-10 transition-all duration-300 hover:scale-125 cursor-pointer"
                    title={`Value: ${p.value}%`}
                  />
                ))}
              </div>

              <div className="flex justify-between text-xs text-gray-400 font-normal pl-10 border-t border-gray-200/80 pt-2 pb-1 bg-white">
                {currentData.labels.map((label) => (
                  <span 
                    key={label}
                    className={`text-center flex-1 transition-all duration-200 ${
                      label === currentData.highlight 
                        ? 'text-blue-600 font-medium' 
                        : 'text-gray-400'
                    }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-medium text-gray-900">Recent Messages</h3>
              <button 
                onClick={handleComposeNotice}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium tracking-wide transition-colors"
              >
                View All
              </button>
            </div>

            <div className="space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  onClick={() => {
                    const target = books.find(b => b.id === msg.bookId) || books[0];
                    if (target) {
                      onNavigateToChat(target);
                    }
                  }}
                  className="flex items-center justify-between hover:bg-gray-50/70 p-1.5 rounded-xl transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={msg.avatar} 
                      alt={msg.sender} 
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full border border-gray-100 object-cover shrink-0" 
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-900 group-hover:text-blue-900 transition-colors">
                          {msg.sender}
                        </span>
                        <span className="text-xs text-gray-400 font-normal shrink-0">
                          {msg.time}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 font-normal truncate max-w-[170px] mt-0.5">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                  
                  {msg.unread && (
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                  )}
                </div>
              ))}
            </div>

            <button 
              onClick={handleComposeNotice}
              className="w-full py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-normal text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.99]"
            >
              <SquarePen className="w-3.5 h-3.5 text-gray-550 stroke-[1.5]" />
              <span>Compose</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="p-6 pb-4 border-b border-gray-150 flex items-center justify-between">
            <h3 className="text-base font-medium text-gray-900">Top Active Listings</h3>
            
            <button 
              onClick={() => onNavigateToView('seller_listings')}
              className="bg-[#002d51] hover:bg-blue-950 text-white px-4 py-2.5 rounded-lg text-xs font-normal tracking-wide transition-all active:scale-[0.98] inline-flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>New Listing</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-150 text-[11px] text-gray-400 font-normal">
                  <th className="py-3 px-6 text-left font-normal w-1/2">Item</th>
                  <th className="py-3 px-4 text-left font-normal">Price</th>
                  <th className="py-3 px-4 text-left font-normal">Condition</th>
                  <th className="py-3 px-4 text-left font-normal">Views</th>
                  <th className="py-3 px-6 text-right font-normal">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <img 
                        src={calculusBook.image} 
                        alt="Calculus Cover" 
                        referrerPolicy="no-referrer"
                        className="w-10 h-12 object-cover rounded shadow-sm border border-gray-150" 
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {calculusBook.title}
                        </div>
                        <div className="text-xs text-gray-400 font-normal mt-0.5">
                          ISBN: {calculusBook.isbn}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm font-medium text-gray-900">
                    ${calculusBook.price.toFixed(2)}
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center text-xs font-normal text-[#027a48] bg-[#ecfdf3] px-2.5 py-0.5 rounded-full border border-[#abf0c6]">
                      Like New
                    </span>
                  </td>
                  <td className="py-4 px-4 text-xs text-gray-500 font-normal">
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-gray-400 stroke-[1.5]" />
                      <span>{calculusBook.views}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button 
                      onClick={() => handleRowAction('Edit Calculus')}
                      className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-450 hover:text-blue-900 transition-colors inline-block"
                      title="Edit listing"
                    >
                      <Pencil className="w-[15px] h-[15px] stroke-[1.5]" />
                    </button>
                  </td>
                </tr>

                <tr className="hover:bg-gray-50/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <img 
                        src={biologyBook.image} 
                        alt="Biology Cover" 
                        referrerPolicy="no-referrer"
                        className="w-10 h-12 object-cover rounded shadow-sm border border-gray-150" 
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {biologyBook.title}
                        </div>
                        <div className="text-xs text-gray-400 font-normal mt-0.5">
                          ISBN: {biologyBook.isbn}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm font-medium text-gray-900">
                    ${biologyBook.price.toFixed(2)}
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center text-xs font-normal text-[#b54708] bg-[#fffaeb] px-2.5 py-0.5 rounded-full border border-[#fecdca]">
                      Good
                    </span>
                  </td>
                  <td className="py-4 px-4 text-xs text-gray-500 font-normal">
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-gray-400 stroke-[1.5]" />
                      <span>{biologyBook.views}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button 
                      onClick={() => handleRowAction('Edit Biology')}
                      className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-450 hover:text-blue-900 transition-colors inline-block"
                      title="Edit listing"
                    >
                      <Pencil className="w-[15px] h-[15px] stroke-[1.5]" />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 bg-white">
            <button 
              onClick={() => onNavigateToView('seller_listings')}
              className="w-full py-4 text-xs text-[#002d51] hover:text-blue-900 font-medium text-center hover:bg-gray-50/40 transition-all flex items-center justify-center gap-1"
            >
              <span>View All 12 Listings</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default SellerDashboard;
