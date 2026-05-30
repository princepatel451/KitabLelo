import React from 'react';
import { 
  Send, 
  Paperclip, 
  Calendar, 
  DollarSign, 
  Camera, 
  MapPin, 
  BadgeCheck, 
  Check, 
  X, 
  AlertCircle,
  Clock,
  Sparkles,
  Info
} from 'lucide-react';
import { Book, Conversation, Message } from '../types';
import { mockConversations } from '../data';

interface ChatViewProps {
  initialBook?: Book | null;
  onNavigateToOrder: (book: Book) => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ initialBook, onNavigateToOrder }) => {
  const [conversations, setConversations] = React.useState<Conversation[]>(() => {
    // If we have an initial book from "detail view", we bootstrap or inject a new conversation
    if (initialBook) {
      const exists = mockConversations.find(c => c.book.id === initialBook.id);
      if (exists) {
        return mockConversations;
      }
      
      const newConv: Conversation = {
        id: `conv_${initialBook.id}`,
        otherUser: initialBook.seller as NonNullable<Book['seller']>,
        book: initialBook,
        messages: [
          {
            id: 'msg_init_1',
            senderId: initialBook.seller?.id || 'seller_init',
            text: `Hi there! Thanks for checking out my listing for "${initialBook.title}". Let me know if you would like me to ship this via local peer courier today or meet up on campus!`,
            timestamp: 'Just now'
          }
        ],
        unread: false
      };
      return [newConv, ...mockConversations];
    }
    return mockConversations;
  });

  const [activeConvId, setActiveConvId] = React.useState<string>(() => {
    if (initialBook) {
      return `conv_${initialBook.id}`;
    }
    return mockConversations[0]?.id || '';
  });

  const [inputText, setInputText] = React.useState('');
  const [showOfferModal, setShowOfferModal] = React.useState(false);
  const [offerPrice, setOfferPrice] = React.useState('40');
  
  const [showMeetupModal, setShowMeetupModal] = React.useState(false);
  const [meetDate, setMeetDate] = React.useState('2026-05-25');
  const [meetTime, setMeetTime] = React.useState('14:30');
  const [meetLoc, setMeetLoc] = React.useState('Main Library Lobby, Ground Floor');

  const activeConv = conversations.find(c => c.id === activeConvId);

  // Auto scroll logic for messages
  const messageEndRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages.length]);

  const handleSendMessage = (text: string, isSystem: boolean = false, extraProps = {}) => {
    if (!text.trim() && !extraProps) return;
    if (!activeConv) return;

    const newMessage: Message = {
      id: `msg_user_${Date.now()}`,
      senderId: 'currentUser',
      text,
      timestamp: 'Now',
      isSystem,
      ...extraProps
    } as Message;

    const updated = conversations.map(c => {
      if (c.id === activeConv.id) {
        const withNew = [...c.messages, newMessage];
        return { ...c, messages: withNew, unread: false };
      }
      return c;
    });

    setConversations(updated);
    setInputText('');

    // Trigger matching mock peer simulated response to keep the conversation incredibly active
    setTimeout(() => {
      let replyText = "Understood! Let me know when you're ready to proceed with checking out.";
      let offerResponseStatus: 'accepted' | 'declined' | undefined;
      const isOfferMessage = (extraProps as any).isOffer;
      
      if (isOfferMessage) {
        const proposed = (extraProps as any).offerAmount;
        if (proposed >= activeConv.book.price * 0.8) {
          replyText = `That sounds fair! Your offer of $${proposed} is accepted. I've enabled the direct billing updates for you. Click "Order & Track" to complete our exchange!`;
          offerResponseStatus = 'accepted';
        } else {
          replyText = `Sorry, but $${proposed} is slightly lower than what I'm looking for given the textbook's quality. Could we agree on $${Math.round(activeConv.book.price * 0.9)} instead?`;
          offerResponseStatus = 'declined';
        }
      } else if (text.toLowerCase().includes('hello') || text.toLowerCase().includes('hi')) {
        replyText = `Hey! Thanks for messaging. This book is still available for peer pickup near ${activeConv.book.distance}. What times are you usually free on campus?`;
      } else if (text.toLowerCase().includes('schedule') || (isSystem && text.includes('Meetup'))) {
        replyText = `Great! The scheduled meetup works perfectly for me. See you there. I'll bring the textbook!`;
      } else if (text.toLowerCase().includes('photo') || text.includes('photo')) {
        replyText = "Here is a close-up photo of the book spine and active condition markings!";
      }

      const replyMessage: Message = {
        id: `msg_peer_${Date.now()}`,
        senderId: activeConv.otherUser.id || 'seller_peer',
        text: replyText,
        timestamp: 'Just now',
        ...(isOfferMessage ? { offerStatus: offerResponseStatus } : {})
      } as Message;

      // If peer is replying with photos, attach photo Url
      if (text.toLowerCase().includes('photo') || text.includes('photo')) {
        replyMessage.photoUrl = activeConv.book.image;
      }

      setConversations(prev => prev.map(c => {
        if (c.id === activeConv.id) {
          // Update the offer status of the preceding message as well if reply is accept/decline
          const mappedMessages = c.messages.map(m => {
            if (m.isOffer && m.offerStatus === 'pending') {
              return { ...m, offerStatus: offerResponseStatus };
            }
            return m;
          });
          return { ...c, messages: [...mappedMessages, replyMessage] };
        }
        return c;
      }));

    }, 2000);
  };

  const submitOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(offerPrice);
    if (!isNaN(amount) && amount > 0) {
      handleSendMessage(`Proposed Custom Offer: $${amount.toFixed(2)}`, false, {
        isOffer: true,
        offerAmount: amount,
        offerStatus: 'pending'
      });
      setShowOfferModal(false);
    }
  };

  const submitMeetup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetDate || !meetTime || !meetLoc) return;
    const desc = `Campus Meetup Scheduled: ${meetDate} at ${meetTime} inside ${meetLoc}`;
    handleSendMessage(desc, true, {
      meetupDetails: {
        date: meetDate,
        time: meetTime,
        location: meetLoc
      }
    });
    setShowMeetupModal(false);
  };

  const triggerPhotosRequest = () => {
    handleSendMessage("Could you request a detailed page photo?", false);
  };

  return (
    <div className="pt-14 pb-14 bg-gray-50 flex h-[calc(100vh-56px)] select-none">
      
      {/* 1. Sidebar Chats Panel */}
      <aside className="w-full md:w-80 bg-white border-r border-gray-150 flex flex-col shrink-0">
        <header className="p-4 border-b border-gray-100">
          <h3 className="font-heading text-lg font-bold text-blue-900">Market Chats</h3>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Campus bargaining chats</p>
        </header>

        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {conversations.map((c) => {
            const lastMsg = c.messages[c.messages.length - 1];
            const isActive = c.id === activeConvId;

            return (
              <div 
                key={c.id}
                onClick={() => {
                  setActiveConvId(c.id);
                  // mark read
                  setConversations(prev => prev.map(conv => conv.id === c.id ? { ...conv, unread: false } : conv));
                }}
                className={`p-4 cursor-pointer flex gap-3 transition-colors ${
                  isActive ? 'bg-blue-50/50 border-l-4 border-blue-950' : 'hover:bg-gray-50'
                }`}
              >
                <div className="relative shrink-0">
                  <img 
                    alt={c.otherUser.name} 
                    className="w-11 h-11 rounded-full object-cover border border-gray-100 shadow-sm" 
                    src={c.otherUser.avatar}
                  />
                  {c.unread && (
                    <span className="absolute top-0 right-0 h-3 w-3 bg-blue-600 border-2 border-white rounded-full"></span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h4 className={`text-xs font-bold leading-tight ${isActive ? 'text-blue-950' : 'text-gray-900'}`}>
                      {c.otherUser.name}
                    </h4>
                    <span className="text-[9px] text-gray-400 font-bold">{lastMsg ? lastMsg.timestamp : 'Active'}</span>
                  </div>
                  <p className="text-[10px] text-emerald-800 font-bold truncate">Listing: {c.book.title}</p>
                  <p className="text-[11px] text-gray-500 font-medium truncate mt-0.5">
                    {lastMsg ? lastMsg.text : 'Start bargaining!'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      {/* 2. Interactive Negotiation Chat Room */}
      <main className="flex-1 flex flex-col bg-gray-50">
        {activeConv ? (
          <>
            {/* Header: Active Textbook Info */}
            <div className="bg-white px-5 py-3 border-b border-gray-150 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <img 
                  alt={activeConv.otherUser.name} 
                  className="w-10 h-10 rounded-full object-cover" 
                  src={activeConv.otherUser.avatar}
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="font-heading text-sm font-bold text-gray-900">{activeConv.otherUser.name}</h3>
                    <BadgeCheck className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                  </div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{activeConv.otherUser.school} • {activeConv.book.distance}</p>
                </div>
              </div>

              {/* Connected listing strip */}
              <div 
                className="hidden sm:flex items-center gap-2 bg-blue-50/50 p-1.5 pr-3 rounded-xl border border-blue-100 max-w-sm cursor-pointer select-none"
                onClick={() => onNavigateToOrder(activeConv.book)}
              >
                <img 
                  alt={activeConv.book.title} 
                  className="w-8 h-10 object-cover rounded shadow-sm border border-gray-100" 
                  src={activeConv.book.image}
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <h5 className="text-[10px] font-black text-gray-900 truncate">{activeConv.book.title}</h5>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-blue-900 font-extrabold">${activeConv.book.price}</span>
                    <span className="text-[9px] text-gray-400 font-bold">List Price</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Helper Action Suggestions bar */}
            <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 px-4 py-2 flex gap-2 overflow-x-auto scrollbar-none items-center shadow-inner">
              <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 shrink-0">Bargain:</span>
              <button 
                onClick={() => setShowOfferModal(true)}
                className="px-3 py-1 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-950 rounded-lg text-[10px] font-bold tracking-wide flex items-center gap-1 transition-all"
              >
                <DollarSign className="w-3 h-3 text-blue-900" /> Make Custom Offer
              </button>
              <button 
                onClick={() => setShowMeetupModal(true)}
                className="px-3 py-1 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-950 rounded-lg text-[10px] font-bold tracking-wide flex items-center gap-1 transition-all"
              >
                <Calendar className="w-3 h-3 text-indigo-700" /> Campus Schedule
              </button>
              <button 
                onClick={triggerPhotosRequest}
                className="px-3 py-1 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-950 rounded-lg text-[10px] font-bold tracking-wide flex items-center gap-1 transition-all"
              >
                <Camera className="w-3 h-3 text-emerald-750" /> Request Details Proof
              </button>
            </div>

            {/* Scrollable message logs viewport */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {activeConv.messages.map((m) => {
                const isMe = m.senderId === 'currentUser';

                if (m.isSystem) {
                  return (
                    <div key={m.id} className="flex justify-center my-4">
                      <div className="bg-amber-50 border border-amber-200 text-amber-950 px-4 py-2.5 rounded-2xl flex items-center gap-2.5 max-w-md shadow-sm">
                        <Calendar className="w-4 h-4 text-amber-600 shrink-0" />
                        <div className="text-left text-xs font-semibold">
                          <p className="font-bold">Meetup Agenda Requested</p>
                          <p className="text-[10px] leading-relaxed text-amber-800/90 mt-0.5">
                            {m.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className="max-w-[70%] space-y-1">
                      
                      {/* Name label for peer bubble */}
                      {!isMe && (
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest pl-1">
                          {activeConv.otherUser.name}
                        </p>
                      )}

                      {/* Msg bubble container */}
                      <div 
                        className={`p-3.5 rounded-2xl text-xs font-semibold shadow-sm leading-relaxed ${
                          isMe 
                            ? 'bg-blue-950 text-white rounded-tr-none' 
                            : 'bg-white rounded-tl-none text-gray-800 shadow-sm'
                        }`}
                      >
                        {m.photoUrl && (
                          <div className="mb-2 max-w-sm rounded-lg overflow-hidden border border-gray-100 bg-gray-50 shadow-inner">
                            <img alt="Proof detail pages" className="max-h-52 w-full object-cover" src={m.photoUrl} />
                            <div className="p-1.5 bg-white flex items-center gap-1 text-[9px] font-bold text-gray-400">
                              <Sparkles className="w-3 h-3 text-indigo-500" /> Verified proof snapshot uploaded
                            </div>
                          </div>
                        )}
                        <p>{m.text}</p>

                        {/* Interactive internal Offer Card widget */}
                        {m.isOffer && (
                          <div className="mt-3 p-3 bg-slate-900 text-white rounded-xl space-y-3.5 border border-white/10 shadow-md">
                            <div className="flex items-center gap-2">
                              <div className="bg-emerald-500 p-1 rounded-full text-slate-950">
                                <DollarSign className="w-3.5 h-3.5" />
                              </div>
                              <div>
                                <h5 className="text-[10px] font-extrabold text-gray-300">Proposed Bargain Price</h5>
                                <p className="text-sm font-black text-white">${m.offerAmount?.toFixed(2)}</p>
                              </div>
                            </div>

                            {/* Offer status alerts */}
                            {m.offerStatus === 'pending' ? (
                              <div className="flex items-center gap-1.5 text-[9px] bg-white/10 px-2 py-1 rounded text-amber-300 font-bold uppercase tracking-wider">
                                <Clock className="w-3 h-3 animate-spin" /> Awaiting response
                              </div>
                            ) : m.offerStatus === 'accepted' ? (
                              <div className="flex items-center gap-1.5 text-[9px] bg-emerald-500/20 px-2 py-1 rounded text-emerald-400 font-black uppercase tracking-wider border border-emerald-500/10">
                                <Check className="w-3 h-3" /> Offer Accepted • Open checkout!
                              </div>
                            ) : (
                              <div className="flex items-center gap-1.5 text-[9px] bg-rose-500/20 px-2 py-1 rounded text-rose-400 font-black uppercase tracking-wider border border-rose-500/10 animate-shake">
                                <X className="w-3 h-3" /> Countered or Declined
                              </div>
                            )}

                            {/* Trigger details ordering from offer card when accepted */}
                            {m.offerStatus === 'accepted' && (
                              <button 
                                onClick={() => onNavigateToOrder(activeConv.book)}
                                className="w-full py-1.5 bg-emerald-400 hover:bg-emerald-300 font-bold text-[10px] tracking-wide text-emerald-950 uppercase rounded-lg active:scale-95 transition-all text-center"
                              >
                                Checkout at ${m.offerAmount} now!
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Mini Timestamp below bubbles */}
                      <p className={`text-[8.5px] text-gray-400 font-semibold px-2 ${isMe ? 'text-right' : 'text-left'}`}>
                        {m.timestamp}
                      </p>

                    </div>
                  </div>
                );
              })}
              <div ref={messageEndRef} />
            </div>

            {/* Bottom Message compose bar */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (!inputText.trim()) return;
                handleSendMessage(inputText);
              }}
              className="bg-white p-4 border-t border-gray-150 flex items-center gap-2 shadow-inner"
            >
              <button 
                type="button"
                onClick={() => {
                  triggerPhotosRequest();
                  alert("Margins checklist loaded! Request proof template generated.");
                }}
                className="p-3 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 text-gray-400 hover:text-gray-700 active:scale-95 transition-all"
                title="Attach verification page snaps"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              <input 
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Ask ${activeConv.otherUser.name} a question... e.g. "Take $40 for the organic chemistry book?"`}
                className="flex-1 h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 bg-gray-50/70 text-xs text-gray-800 font-semibold"
              />

              <button 
                type="submit"
                className="h-12 w-12 bg-blue-950 text-white rounded-xl shadow-md flex items-center justify-center hover:bg-blue-900 active:scale-90 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gray-50 text-center space-y-3.5">
            <div className="h-14 w-14 rounded-full bg-blue-50 text-blue-900 flex items-center justify-center border border-blue-105">
              <Info className="w-6 h-6 animate-pulse" />
            </div>
            <h4 className="font-heading text-lg font-bold text-gray-900">No chat room selected</h4>
            <p className="text-xs text-gray-500 max-w-md">
              Check out our university textbook listings on the marketplace card grid and click "Chat" or "Negotiate" to bargain!
            </p>
          </div>
        )}
      </main>

      {/* 3. OFFER MODAL FORM */}
      {showOfferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <form 
            onSubmit={submitOffer}
            className="bg-white rounded-3xl p-6 shadow-2xl max-w-sm w-full space-y-4"
          >
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h4 className="font-heading font-black text-sm text-blue-900 uppercase tracking-wide">Propose Bargain Price</h4>
              <button 
                type="button" 
                onClick={() => setShowOfferModal(false)}
                className="p-1 text-gray-400 hover:text-gray-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Counter Price ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4.5 h-4.5" />
                <input 
                  type="number"
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(e.target.value)}
                  placeholder="40"
                  className="w-full h-12 pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-900 outline-none font-bold text-sm text-gray-800"
                  required
                />
              </div>
              <p className="text-[10px] text-gray-400 leading-snug mt-1 pl-1">
                Typical range is between 10% to 25% of the seller's textbook list price for smooth acceptance.
              </p>
            </div>

            <button 
              type="submit"
              className="w-full py-3.5 bg-blue-950 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl hover:bg-blue-900 active:scale-95 transition-all w-full select-none"
            >
              Submit Counter Offer
            </button>
          </form>
        </div>
      )}

      {/* 4. MEETUP MODAL CALENDAR FORM */}
      {showMeetupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <form 
            onSubmit={submitMeetup}
            className="bg-white rounded-3xl p-6 shadow-2xl max-w-md w-full space-y-4"
          >
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <h4 className="font-heading font-black text-sm text-indigo-950 uppercase tracking-wide flex items-center gap-1">
                <Calendar className="w-4 h-4" /> Schedule Campus Meet
              </h4>
              <button 
                type="button" 
                onClick={() => setShowMeetupModal(false)}
                className="p-1 text-gray-400 hover:text-gray-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Target Date</label>
                <input 
                  type="date"
                  value={meetDate}
                  onChange={(e) => setMeetDate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-700"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Target Time</label>
                <input 
                  type="time"
                  value={meetTime}
                  onChange={(e) => setMeetTime(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-700"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-1">Campus Hub Landmark</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-600 w-4 h-4" />
                <input 
                  type="text"
                  value={meetLoc}
                  onChange={(e) => setMeetLoc(e.target.value)}
                  placeholder="e.g. Library Cafe, Level 1"
                  className="w-full h-11 pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-900 outline-none text-xs font-bold text-gray-850"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-indigo-950 hover:bg-indigo-900 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all"
            >
              Propose Meetup
            </button>
          </form>
        </div>
      )}

    </div>
  );
};

export default ChatView;
