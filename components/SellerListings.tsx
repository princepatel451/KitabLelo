import React from 'react';
import { 
  PlusCircle, 
  Trash2, 
  Edit3, 
  MapPin, 
  Layers, 
  CheckCircle, 
  Clock, 
  Sparkles,
  Search,
  BookOpen,
  DollarSign,
  AlertCircle,
  X
} from 'lucide-react';
import { Book, User } from '../types';

interface SellerListingsProps {
  books: Book[];
  onAddListing: (newBook: Book) => void;
  onRemoveListing: (id: string) => void;
  onBookSelect: (book: Book) => void;
}

export const SellerListings: React.FC<SellerListingsProps> = ({
  books,
  onAddListing,
  onRemoveListing,
  onBookSelect
}) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  
  // Form fields
  const [title, setTitle] = React.useState('');
  const [author, setAuthor] = React.useState('');
  const [edition, setEdition] = React.useState('1st Edition');
  const [publishYear, setPublishYear] = React.useState(2023);
  const [category, setCategory] = React.useState('Engineering');
  const [price, setPrice] = React.useState('');
  const [originalPrice, setOriginalPrice] = React.useState('');
  const [conditionRating, setConditionRating] = React.useState(9);
  const [conditionText, setConditionText] = React.useState('Excellent');
  const [courseMatch, setCourseMatch] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [selectedImagePreset, setSelectedImagePreset] = React.useState('engineering');

  // Filter seller's books (listed by Jordan Smith)
  const sellerBooks = books.filter(b => b.seller && (b.seller.id === 'jordanSmith' || (b.seller.name && b.seller.name.includes('Jordan')) || b.id.startsWith('seller_')));

  const imagePresets: Record<string,string> = {
    engineering: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCPo4RlxjoSpFf88rw4faf-1vpZezylz-C7Muw8s5Inn1rFs88RLlLoEzoHAOi6iGyTRaiNCdXzA_sRBg6DJH8OlfURJB1WL78Rjf634GftXiINDCVf27x-sWogkh_zPE4OYnixCy-ZCHt8GrIsj_kd0ipL1hBuyDmbBGJ7JJEq281zUHDwdZcJNc2mVNboM89d5GVaA8aRU6N4v-TdKBJFMBRTSGtDav5lCiPV4w_M05qbWmI1GTABBrbmcVUkRJuyls9vpn97F4',
    medical: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArGiScAbmfK1v2FGzXPgkwPXLMMNAmZn-bXU5sPyt8jFAFUNog1JdSjf69zpyg46WI_wSiH5wKQfklANr_DHIy3Znv5TMEWUiTWZWyv6i3VR0F7CGPoGX_pK6xwZqgNucZqffX4HN579a4oFW1y87wAZ_60Gcjr3dJtBjm0Cszb002216Tqo5uVfNey5LO9L_090Bp4SV6vD1X2-3G8GFb0yt5FO_sniS9tYzmvcnRJVqySlQ1GtKjHXq8QRZsAmShfXqhtutRf58',
    economics: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCR5nwwhRgt8j1r8Gq6yhXXCubSgvkeD6LgCnZj7SWtXxmhOyALH6jflzOXRQOnw17KhIt53HyKcNazMM9rV2bizQ97qvlbkE_9Q6WXzO-6D3CftrWbopf7RHaq1aLpxNcuT9AW_yL_AWmiGum-m3mgicu_C87lQnEfShVa3eaQjBczxO1dJVWIXfkfo8aIyp17j-kyLmbRTVSNvPGvMjPnUW97mL9umRegbe9UWWi8UmKsfvgAco9s2P2q9DJs3RcmuqpjzyMs89s',
    commerce: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCM2EWlGZlG0FXiMCr4skMPf8LEAogI33CtUNp3cwxBZK6iMGEfZrt0iZPxhuCxn_sNFu9XrUyJCTw7pKyuA3Lv-QD6F9nSRZXC7TAv2Xjzr_WtnrZqiLXyvr6XCaBu5jXexWH2mcDHXUlgeMlBf8nAsiloWG7J63MwPYtUbDVpmqYQbLVXZvcBfUWA2v358on2fYN4QzApAugsS0OYM0YOW_MlRAFHu42PiGUNUl7-QBNSvqiz3LUbyQTHi8NfNJzR54xR2QiC6d8',
  };

  const handleRatingChange = (val: number) => {
    setConditionRating(val);
    if (val >= 10) setConditionText('New');
    else if (val >= 9) setConditionText('Excellent');
    else if (val >= 7) setConditionText('Very Good');
    else if (val >= 6) setConditionText('Good');
    else setConditionText('Acceptable');
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author || !price) {
      window.alert('Please fill out the Textbook Title, Author, and Peer Price.');
      return;
    }

    const jordanUser: User = {
      id: 'jordanSmith',
      name: 'Jordan Smith',
      role: 'Active Seller',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-bJfWdbGQoPb80-hpXss9Oco-amMnOGJK-1z-jYA32ZcDKzpx78SDYpzRxNrYraVJc0Aw-tGC_0cwzE9lrAVoBXCjJQbNJ9UF9W_f_ZWQHTLkg_5K_4grNSPPMN4ogftAIAxJ96C9Qr570I_PpaBKa_JwpwYzL7v58Np0oF9FRbj7mARSNJAXysFcHzo_r-Dm24SRehH3dMdRO7mnu8cQxzD08YhQD6Wi_iA6NJUvQcfS06b1ia4KPd1bZ88oM5diilWki4I2P7g',
      rating: 4.8,
      salesCount: 15,
      isVerified: true,
      school: 'Stanford University'
    };

    const newBook: Book = {
      id: `seller_${Math.floor(Math.random() * 100000)}`,
      title,
      author,
      edition,
      price: parseFloat(price),
      originalPrice: originalPrice ? parseFloat(originalPrice) : undefined,
      conditionRating,
      conditionText,
      category,
      image: imagePresets[selectedImagePreset as keyof typeof imagePresets] || imagePresets.engineering,
      seller: jordanUser,
      distance: 'Listed by you',
      description: description || `No custom notes. Genuine textbook listed in ${conditionText} condition for ${category} coursework. Save on university bookstore pricing.`,
      courseMatch: courseMatch || undefined,
      publishYear: publishYear
    };

    onAddListing(newBook);
    setIsModalOpen(false);

    // Reset fields
    setTitle('');
    setAuthor('');
    setEdition('1st Edition');
    setPublishYear(2023);
    setCategory('Engineering');
    setPrice('');
    setOriginalPrice('');
    setConditionRating(9);
    setConditionText('Excellent');
    setCourseMatch('');
    setDescription('');
  };

  return (
    <div className="pt-14 pb-24 bg-gray-50/50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 font-sans">
        
          {/* Header segment with listing triggers */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-black text-blue-950">Active Peer Listings</h2>
              <p className="text-xs text-gray-500 font-bold mt-1">Manage, update, or publish textbooks looking to swap</p>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-1.5 px-4.5 py-3 bg-blue-950 hover:bg-blue-900 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              Add New Textbook
            </button>
          </div>

          {/* Listings Display Grid */}
          {sellerBooks.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-md flex flex-col items-center justify-center max-w-xl mx-auto space-y-4">
              <div className="bg-blue-50 text-blue-900 p-4 rounded-full">
                <BookOpen className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-heading text-lg font-black text-blue-950">No textbook listed yet</h4>
                <p className="text-xs text-gray-400 font-bold mt-1 max-w-md">
                  List the textbooks you no longer require. Academic books are highly sought on campus by underclassmen, generating immediate earnings.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-5 py-2.5 bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
              >
                List your first Book
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sellerBooks.map((book) => {
                const savings = book.originalPrice ? book.originalPrice - book.price : 0;
                const savingsPercent = book.originalPrice ? Math.round((savings / (book.originalPrice || 1)) * 100) : 0;

                return (
                  <div 
                    key={book.id}
                    onClick={() => onBookSelect(book)}
                    className="bg-white p-4.5 rounded-2xl shadow-md hover:shadow-lg cursor-pointer group transition-all flex gap-4 relative"
                  >
                    <div className="w-24 h-32 bg-gray-50 rounded-xl overflow-hidden shadow-inner border border-gray-100 shrink-0 relative">
                      <img 
                        alt={book.title} 
                        className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-300" 
                        src={book.image}
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[9px] bg-blue-105 text-blue-950 border border-blue-900/10 px-2 py-0.5 rounded font-black tracking-widest uppercase">
                            {book.category}
                          </span>
                          <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded font-black tracking-widest uppercase">
                            Condition {book.conditionRating}/10
                          </span>
                        </div>

                        <h3 className="font-heading text-sm sm:text-base font-black text-gray-900 group-hover:text-blue-900 truncate mt-2">
                          {book.title}
                        </h3>
                        <p className="text-xs text-gray-400 font-bold mt-0.5">
                          {book.author} — {book.edition}
                        </p>
                        {book.courseMatch && (
                          <p className="text-[10px] text-blue-905 font-bold mt-1 font-mono">
                            Course: {book.courseMatch}
                          </p>
                        )}
                      </div>

                      <div className="flex items-baseline gap-2 pt-2 border-t border-gray-50 mt-2">
                        <span className="font-heading text-lg font-black text-blue-900">${book.price.toFixed(2)}</span>
                        {book.originalPrice && (
                          <span className="text-xs text-gray-400 font-medium line-through">${book.originalPrice.toFixed(2)}</span>
                        )}
                        
                        {savingsPercent > 0 && (
                          <span className="text-[9px] text-emerald-600 font-extrabold ml-auto bg-emerald-50 px-2 py-0.5 rounded-full">
                            Save {savingsPercent}%
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions overlay buttons on corner */}
                    <div className="absolute top-4 right-4 flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm(`Are you sure you want to remove your listing "${book.title}"?`)) {
                            onRemoveListing(book.id);
                          }
                        }}
                        className="p-1.5 bg-gray-50 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                        title="Delist textbook"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

      </div>

      {/* PUBLISH BOOK LISTING MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="px-6 py-4.5 bg-blue-950 text-white flex items-center justify-between">
              <div>
                <h3 className="font-heading text-base sm:text-lg font-black flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  List Your Campus Textbook
                </h3>
                <p className="text-[10px] text-blue-200 mt-0.5 font-bold uppercase tracking-wider">Sell directly to other verified students</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-blue-100 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Scroll Body */}
            <form onSubmit={handlePublish} className="flex-1 overflow-y-auto p-6 space-y-4">
              
              {/* Textbook details */}
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">Core Identity</label>
                
                <input
                  type="text"
                  placeholder="Textbook Title (e.g. Advanced Inorganic Chemistry)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-900 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none"
                  required
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Author name"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-900 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 mt-3">
                  <input
                    type="text"
                    placeholder="Edition (e.g. 9th Edition)"
                    value={edition}
                    onChange={(e) => setEdition(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-blue-900 transition-all focus:outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Published Year"
                    value={publishYear}
                    onChange={(e) => setPublishYear(parseInt(e.target.value) || 2023)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-blue-900 transition-all focus:outline-none"
                  />
                </div>
              </div>

              {/* Course match and fields */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Stream / Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-900 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none"
                  >
                    <option value="Engineering">JEE Main (Engineering)</option>
                    <option value="Medical">NEET UG (Medical)</option>
                    <option value="UPSC">UPSC Civil</option>
                    <option value="Computer Science">CS &amp; IT (Computer Science)</option>
                    <option value="Commerce">Commerce</option>
                    <option value="GATE">GATE</option>
                    <option value="CAT">CAT</option>
                    <option value="NDA">NDA</option>
                    <option value="SSC CGL">SSC CGL</option>
                    <option value="SSC CHSL">SSC CHSL</option>
                    <option value="CLAT">CLAT</option>
                    <option value="CA">CA</option>
                    <option value="UGC NET">UGC NET</option>
                    <option value="Chemical Engineering">Chemical Engineering</option>
                    <option value="Economics">Economics</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Course Match Code</label>
                  <input
                    type="text"
                    placeholder="e.g. CS106B / ECO140"
                    value={courseMatch}
                    onChange={(e) => setCourseMatch(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-900 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all focus:outline-none"
                  />
                </div>
              </div>

              {/* Pricing & Publication Year */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Peer Price ($)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      placeholder="e.g. 45"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-bold transition-all focus:ring-2 focus:ring-blue-900 focus:outline-none"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Original Price ($)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                    <input
                      type="number"
                      placeholder="e.g. 110"
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(e.target.value)}
                      className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-bold transition-all focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Published Year</label>
                  <input
                    type="number"
                    placeholder="e.g. 2021"
                    value={publishYear}
                    onChange={(e) => setPublishYear(parseInt(e.target.value) || 2023)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Condition rating slider */}
              <div className="bg-gray-50 p-4 rounded-xl shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Physical Condition Rating</label>
                  <span className="text-xs bg-blue-900 text-white px-2 py-0.5 rounded-lg font-black uppercase tracking-wide">
                    {conditionRating}/10 ({conditionText})
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="10"
                  step="1"
                  value={conditionRating}
                  onChange={(e) => handleRatingChange(parseInt(e.target.value))}
                  className="w-full accent-blue-900 cursor-pointer"
                />
                <p className="text-[9px] text-gray-400 leading-normal">
                  Rate accurately: 10/10 indicates shrinkwrap/new, 9/10 indicates excellent/clean notes, 7-8/10 represents light pencil handwritings, &lt;6 indicates visible wear.
                </p>
              </div>

              {/* Choose image Preset */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">Select Book Cover Vibe</label>
                <div className="grid grid-cols-4 gap-2">
                  {Object.entries(imagePresets).map(([key, value]) => (
                    <div 
                      key={key}
                      onClick={() => setSelectedImagePreset(key)}
                      className={`cursor-pointer rounded-xl overflow-hidden border-2 relative h-16 transition-all ${
                        selectedImagePreset === key ? 'border-blue-900' : 'border-gray-200 opacity-60'
                      }`}
                    >
                      <img src={value} alt={key} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-[8px] font-bold text-white uppercase tracking-wider">
                        {key}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">Public Description</label>
                <textarea
                  placeholder="Detail highlights, ink underlines, folds, missing pages, or campus delivery handovers... (e.g. Perfect copy, used lightly for CS106B)."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-4 bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-900 rounded-xl text-xs sm:text-sm font-semibold transition-all h-24 focus:outline-none placeholder:text-gray-400/80"
                />
              </div>

              {/* Disclaimer */}
              <div className="text-[9px] text-gray-400 bg-gray-50 p-3 rounded-lg flex items-start gap-1.5 font-medium leading-relaxed">
                <AlertCircle className="w-3.5 h-3.5 text-blue-900 shrink-0" />
                <span>
                  By compiling this textbook listing. You agree to peer escrow policies. Physical conditions are checked manually by hands prior to peer release code completion.
                </span>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 bg-gray-100 hover:bg-gray-200/80 text-gray-600 font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-blue-950 hover:bg-blue-900 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md"
                >
                  Publish Textbook Listing
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default SellerListings;