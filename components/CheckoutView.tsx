import React from 'react';
import { Book } from '../types';
import { ArrowLeft, MapPin, CreditCard, ShieldCheck, Check, ShoppingBag, Truck, ChevronDown, ChevronUp, Sparkles, HelpCircle, QrCode, Clock, Shield, ArrowRight } from 'lucide-react';

interface CheckoutViewProps {
  items: Book[];
  onBack: () => void;
  onCompleteCheckout: (address: string, phone: string, instructions: string, items: Book[]) => void;
}

const COUNTRIES = [
  { code: 'IN', name: 'India' },
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'SG', name: 'Singapore' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'JP', name: 'Japan' }
];

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry'
];

const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 
  'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 
  'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  onBack,
  onCompleteCheckout,
}) => {
  // Step indicator
  const [step, setStep] = React.useState<'address' | 'payment'>('address');
  const [saveStatus, setSaveStatus] = React.useState('');

  // Global address states based on the screenshot
  const [country, setCountry] = React.useState('India');
  const [fullName, setFullName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [pincode, setPincode] = React.useState('');
  const [flatHouse, setFlatHouse] = React.useState('');
  const [areaStreet, setAreaStreet] = React.useState('');
  const [landmark, setLandmark] = React.useState('');
  const [city, setCity] = React.useState('');
  const [stateValue, setStateValue] = React.useState('');
  const [isDefault, setIsDefault] = React.useState(false);
  const [addressLabel, setAddressLabel] = React.useState('Home'); // Option like Home, Work, Office, Other
  const [editingAddressId, setEditingAddressId] = React.useState<string | null>(null);

  const ADDRESS_LABELS = ['Home', 'Work', 'Office', 'Other'];
  
  // Custom Saved Address Multiple list types & states
  interface SavedAddressType {
    id: string;
    country: string;
    fullName: string;
    phone: string;
    pincode: string;
    flatHouse: string;
    areaStreet: string;
    landmark: string;
    city: string;
    stateValue: string;
    isDefault: boolean;
    instructions: string;
    label: string; // Home, Work, Office, Other
  }

  const [savedAddresses, setSavedAddresses] = React.useState<SavedAddressType[]>([]);
  const [selectedAddressId, setSelectedAddressId] = React.useState<string | null>(null);

  // Address selection states
  const [hasSavedAddress, setHasSavedAddress] = React.useState(false);
  const [addressChoice, setAddressChoice] = React.useState<'saved' | 'new'>('new');
  const [showAddressForm, setShowAddressForm] = React.useState(true);
  
  // Expandable instructions state
  const [showInstructions, setShowInstructions] = React.useState(false);
  const [instructions, setInstructions] = React.useState('');

  // Payment states
  const [paymentMethod, setPaymentMethod] = React.useState<'card' | 'upi_id' | 'upi_scan' | 'cod'>('card');
  const [cardNumber, setCardNumber] = React.useState('4111 2222 3333 4444');
  const [expiry, setExpiry] = React.useState('09/28');
  const [cvv, setCvv] = React.useState('382');
  const [cardholderName, setCardholderName] = React.useState('Alex Johnson');
  const [upiId, setUpiId] = React.useState('prince.patel@okaxis');
  const [upiVerified, setUpiVerified] = React.useState(false);
  const [isVerifyingUpi, setIsVerifyingUpi] = React.useState(false);
  const [upiTimer, setUpiTimer] = React.useState(299); // 4:59
  const [saveCardStatus, setSaveCardStatus] = React.useState('');
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [isAutofilled, setIsAutofilled] = React.useState(false);

  // Live UPI QR code timer countdown logic
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 'payment' && paymentMethod === 'upi_scan') {
      interval = setInterval(() => {
        setUpiTimer((prev) => {
          if (prev <= 1) {
            return 299; // Reset back to 4:59 if it expires
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setUpiTimer(299);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [step, paymentMethod]);

  const formatUpiTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const subtotal = items.reduce((acc, curr) => acc + curr.price, 0);
  const serviceFee = items.length > 0 ? 2.50 : 0;
  const total = subtotal + serviceFee;

  // Load saved address on component load
  React.useEffect(() => {
    let addressesList: SavedAddressType[] = [];
    
    // 1. Load multiple addresses if they exist
    const savedList = localStorage.getItem('global_delivery_addresses_list');
    if (savedList) {
      try {
        const parsed = JSON.parse(savedList);
        if (Array.isArray(parsed)) {
          addressesList = parsed.map(addr => ({
            ...addr,
            label: addr.label || 'Home'
          }));
        }
      } catch (e) {
        console.error("Error reading saved delivery addresses list", e);
      }
    }
    
    // 2. Migration fallback to old single address
    if (addressesList.length === 0) {
      const savedSingle = localStorage.getItem('global_delivery_address');
      if (savedSingle) {
        try {
          const parsed = JSON.parse(savedSingle);
          const singleAddr: SavedAddressType = {
            id: 'addr_default',
            label: parsed.label || 'Home',
            ...parsed
          };
          addressesList = [singleAddr];
          localStorage.setItem('global_delivery_addresses_list', JSON.stringify(addressesList));
        } catch (e) {
          console.error("Error migrating single address to list", e);
        }
      }
    }

    setSavedAddresses(addressesList);

    if (addressesList.length > 0) {
      setHasSavedAddress(true);
      setAddressChoice('saved');
      setShowAddressForm(false);
      
      const defaultAddr = addressesList.find(a => a.isDefault) || addressesList[0];
      setSelectedAddressId(defaultAddr.id);

      setCountry(defaultAddr.country || 'India');
      setFullName(defaultAddr.fullName || '');
      setPhone(defaultAddr.phone || '');
      setPincode(defaultAddr.pincode || '');
      setFlatHouse(defaultAddr.flatHouse || '');
      setAreaStreet(defaultAddr.areaStreet || '');
      setLandmark(defaultAddr.landmark || '');
      setCity(defaultAddr.city || '');
      setStateValue(defaultAddr.stateValue || '');
      setIsDefault(defaultAddr.isDefault || false);
      setInstructions(defaultAddr.instructions || '');
      setAddressLabel(defaultAddr.label || 'Home');
    } else {
      setHasSavedAddress(false);
      setAddressChoice('new');
      setShowAddressForm(true);
    }

    const savedCard = localStorage.getItem('global_card_details');
    if (savedCard) {
      try {
        const parsed = JSON.parse(savedCard);
        if (parsed.cardNumber) setCardNumber(parsed.cardNumber);
        if (parsed.expiry) setExpiry(parsed.expiry);
        if (parsed.cvv) setCvv(parsed.cvv);
      } catch (e) {
        console.error("Error reading saved card details", e);
      }
    }
  }, []);

  const selectAddressById = (id: string) => {
    const found = savedAddresses.find(a => a.id === id);
    if (found) {
      setSelectedAddressId(id);
      setAddressChoice('saved');
      setShowAddressForm(false);
      setEditingAddressId(null);
      
      setCountry(found.country || 'India');
      setFullName(found.fullName || '');
      setPhone(found.phone || '');
      setPincode(found.pincode || '');
      setFlatHouse(found.flatHouse || '');
      setAreaStreet(found.areaStreet || '');
      setLandmark(found.landmark || '');
      setCity(found.city || '');
      setStateValue(found.stateValue || '');
      setIsDefault(found.isDefault || false);
      setInstructions(found.instructions || '');
      setAddressLabel(found.label || 'Home');
    }
  };

  const handleEditAddress = (idToEdit: string) => {
    const found = savedAddresses.find(a => a.id === idToEdit);
    if (found) {
      setEditingAddressId(idToEdit);
      setAddressChoice('new');
      setShowAddressForm(true);
      
      setCountry(found.country || 'India');
      setFullName(found.fullName || '');
      setPhone(found.phone || '');
      setPincode(found.pincode || '');
      setFlatHouse(found.flatHouse || '');
      setAreaStreet(found.areaStreet || '');
      setLandmark(found.landmark || '');
      setCity(found.city || '');
      setStateValue(found.stateValue || '');
      setIsDefault(found.isDefault || false);
      setInstructions(found.instructions || '');
      setAddressLabel(found.label || 'Home');
    }
  };

  const handleDeleteAddress = (idToDelete: string) => {
    const updatedList = savedAddresses.filter(a => a.id !== idToDelete);
    setSavedAddresses(updatedList);
    localStorage.setItem('global_delivery_addresses_list', JSON.stringify(updatedList));
    
    if (editingAddressId === idToDelete) {
      setEditingAddressId(null);
    }
    
    if (updatedList.length > 0) {
      setHasSavedAddress(true);
      const defaultAddr = updatedList.find(a => a.isDefault) || updatedList[0];
      selectAddressById(defaultAddr.id);
    } else {
      setHasSavedAddress(false);
      setAddressChoice('new');
      setShowAddressForm(true);
      setSelectedAddressId(null);
      localStorage.removeItem('global_delivery_address');
    }
  };

  // Handles manual saving of credit card details
  const handleSaveCard = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (!cardNumber.trim()) {
      setErrorMsg('Card Number is required to save.');
      return;
    }
    if (!expiry.trim()) {
      setErrorMsg('Expiry Date is required to save.');
      return;
    }
    if (!cvv.trim()) {
      setErrorMsg('CVV is required to save.');
      return;
    }
    const cardData = {
      cardNumber,
      expiry,
      cvv
    };
    localStorage.setItem('global_card_details', JSON.stringify(cardData));
    setSaveCardStatus('Card details successfully saved for later!');
    setErrorMsg('');
    setTimeout(() => setSaveCardStatus(''), 4000);
  };

  // Handles manual saving of the address details into list
  const handleSaveAddress = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    
    if (!fullName.trim()) {
      setErrorMsg('Recipient name is required.');
      return;
    }
    if (!phone.trim()) {
      setErrorMsg('Mobile number is required for global secure handoff.');
      return;
    }
    if (!pincode.trim()) {
      setErrorMsg('Pincode / ZIP code is required.');
      return;
    }
    if (!flatHouse.trim() || !areaStreet.trim()) {
      setErrorMsg('Detailed delivery address is required.');
      return;
    }
    if (!city.trim()) {
      setErrorMsg('Town or City is required.');
      return;
    }
    if (!stateValue.trim()) {
      setErrorMsg('Please select or specify your state/region.');
      return;
    }

    const isEditing = !!editingAddressId;
    const targetId = editingAddressId || `addr_${Date.now()}`;
    
    const addressData: SavedAddressType = {
      id: targetId,
      country,
      fullName,
      phone,
      pincode,
      flatHouse,
      areaStreet,
      landmark,
      city,
      stateValue,
      isDefault,
      instructions,
      label: addressLabel
    };

    let updatedList = [...savedAddresses];
    if (isDefault) {
      updatedList = updatedList.map(a => ({ ...a, isDefault: false }));
    }

    if (isEditing) {
      const idx = updatedList.findIndex(a => a.id === targetId);
      if (idx > -1) {
        updatedList[idx] = addressData;
      } else {
        updatedList.push(addressData);
      }
    } else {
      updatedList.push(addressData);
    }

    localStorage.setItem('global_delivery_addresses_list', JSON.stringify(updatedList));
    localStorage.setItem('global_delivery_address', JSON.stringify(addressData));

    setSavedAddresses(updatedList);
    setHasSavedAddress(true);
    setAddressChoice('saved');
    setSelectedAddressId(targetId);
    setShowAddressForm(false);
    setEditingAddressId(null);
    
    setSaveStatus(isEditing ? 'Address successfully updated!' : 'Address successfully saved for future checkouts!');
    setErrorMsg('');
    setTimeout(() => setSaveStatus(''), 4000);
  };

  // Handles clicking Autofill to instantly populate realistic details
  const handleAutofill = () => {
    setCountry('India');
    setFullName('Prince Patel');
    setPhone('+91 98765 43210');
    setPincode('380009');
    setFlatHouse('Plot No. 42, G-Block, Horizon Towers');
    setAreaStreet('C.G. Road, Navrangpura');
    setLandmark('Near Apollo Hospital');
    setCity('Ahmedabad');
    setStateValue('Gujarat');
    setInstructions('Leave with apartment security guard, lobby desk if away.');
    setIsDefault(true);
    setAddressLabel('Home');
    setIsAutofilled(true);
    setTimeout(() => setIsAutofilled(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (addressChoice === 'saved') {
      const selectedAddr = savedAddresses.find(a => a.id === selectedAddressId);
      if (selectedAddr) {
        setCountry(selectedAddr.country || 'India');
        setFullName(selectedAddr.fullName || '');
        setPhone(selectedAddr.phone || '');
        setPincode(selectedAddr.pincode || '');
        setFlatHouse(selectedAddr.flatHouse || '');
        setAreaStreet(selectedAddr.areaStreet || '');
        setLandmark(selectedAddr.landmark || '');
        setCity(selectedAddr.city || '');
        setStateValue(selectedAddr.stateValue || '');
        setIsDefault(selectedAddr.isDefault || false);
        setInstructions(selectedAddr.instructions || '');
        setAddressLabel(selectedAddr.label || 'Home');
        
        setErrorMsg('');
        setStep('payment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      } else {
        setErrorMsg('Please select a saved address or add a new one to continue.');
        return;
      }
    }

    if (!fullName.trim()) {
      setErrorMsg('Recipient name is required.');
      return;
    }
    if (!phone.trim()) {
      setErrorMsg('Mobile number is required for global secure handoff.');
      return;
    }
    if (!pincode.trim()) {
      setErrorMsg('Pincode / ZIP code is required.');
      return;
    }
    if (!flatHouse.trim() || !areaStreet.trim()) {
      setErrorMsg('Detailed delivery address is required.');
      return;
    }
    if (!city.trim()) {
      setErrorMsg('Town or City is required.');
      return;
    }
    if (!stateValue.trim()) {
      setErrorMsg('Please select or specify your state/region.');
      return;
    }

    setErrorMsg('');
    
    const isEditing = !!editingAddressId;
    const targetId = editingAddressId || `addr_${Date.now()}`;
    
    const addressData: SavedAddressType = {
      id: targetId,
      country,
      fullName,
      phone,
      pincode,
      flatHouse,
      areaStreet,
      landmark,
      city,
      stateValue,
      isDefault,
      instructions,
      label: addressLabel
    };

    let updatedList = [...savedAddresses];
    if (isDefault) {
      updatedList = updatedList.map(a => ({ ...a, isDefault: false }));
    }

    if (isEditing) {
      const idx = updatedList.findIndex(a => a.id === targetId);
      if (idx > -1) {
        updatedList[idx] = addressData;
      } else {
        updatedList.push(addressData);
      }
    } else {
      updatedList.push(addressData);
    }

    localStorage.setItem('global_delivery_addresses_list', JSON.stringify(updatedList));
    localStorage.setItem('global_delivery_address', JSON.stringify(addressData));
    
    setSavedAddresses(updatedList);
    setHasSavedAddress(true);
    setSelectedAddressId(targetId);
    setAddressChoice('saved');
    setShowAddressForm(false);
    setEditingAddressId(null);
    
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePayNow = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMsg('');

    // Combine precise details into a beautifully formatted address
    const constructedAddress = `${fullName}, ${flatHouse}, ${areaStreet}${landmark ? `, Near ${landmark}` : ''}, ${city}, ${stateValue} - ${pincode}, ${country}`;

    // Processing payment simulate delay
    setTimeout(() => {
      setIsProcessing(false);
      onCompleteCheckout(constructedAddress, phone, instructions, items);
    }, 2000);
  };

  const handleMainButtonAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'address') {
      handleSubmit(e);
    } else {
      handlePayNow(e);
    }
  };

  return (
    <div className="pt-14 pb-20 select-none bg-gray-50/70 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        
        {/* Back navigation button */}
        <button 
          onClick={step === 'payment' ? () => setStep('address') : onBack}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-950 font-bold mb-6 select-none cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {step === 'payment' ? 'Back to delivery details' : 'Back to Listings'}
        </button>

        {/* Global Header */}
        <div className="mb-6">
          <h2 className="font-heading text-2.5xl font-extrabold text-blue-950 tracking-tight">Checkout Process</h2>
          <p className="text-xs text-gray-500 font-semibold mt-1">
            Global delivery protection, secure transit tracking, and guaranteed buyer escrow safeguard
          </p>
        </div>

        {/* Progress Timeline Tracker - Centered, floating, clean design matched to mockup */}
        <div className="flex items-center justify-center gap-3 mb-8 select-none font-sans">
          <div className="flex items-center gap-2">
            {step === 'payment' ? (
              <span className="h-6 w-6 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0">
                <Check className="w-3.5 h-3.5" />
              </span>
            ) : (
              <span className="h-6 w-6 rounded-full bg-blue-950 flex items-center justify-center text-white text-xs font-bold leading-none shrink-0">
                1
              </span>
            )}
            <span className={`text-xs sm:text-sm font-bold leading-none ${step === 'payment' ? 'text-emerald-700 font-extrabold' : 'text-blue-950'}`}>
              Delivery
            </span>
          </div>
          <div className="h-[1.5px] w-12 sm:w-16 bg-gray-300"></div>
          <div className="flex items-center gap-2">
            <span className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
              step === 'payment' ? 'bg-blue-950 text-white' : 'bg-gray-200 text-gray-500 border border-gray-300'
            }`}>
              2
            </span>
            <span className={`text-xs sm:text-sm font-bold leading-none ${step === 'payment' ? 'text-blue-950 font-extrabold' : 'text-gray-400 font-medium'}`}>
              Payment
            </span>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center max-w-xl mx-auto space-y-4 shadow-sm border border-gray-100">
            <div className="h-16 w-16 rounded-full bg-blue-50 text-blue-900 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h4 className="font-heading text-xl font-bold text-gray-900">No books selected for checkout</h4>
            <p className="text-xs text-gray-500 font-semibold max-w-sm mx-auto leading-relaxed">
              Browse listings, check textbook editions, and finalize your direct secure courier checkout.
            </p>
            <button
              onClick={onBack}
              className="px-6 py-2.5 bg-blue-950 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-blue-900 transition-colors cursor-pointer"
            >
              Browse Global Catalog
            </button>
          </div>
        ) : (
          <form onSubmit={handleMainButtonAction} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column Content switcher based on current step */}
            <div className="lg:col-span-8 space-y-6">
              
              {step === 'address' ? (
                /* STEP 1: Address Input Section */
                <div className="space-y-6">
                  {/* Saved Address Selection Block */}
                  {hasSavedAddress && savedAddresses.length > 0 && (
                    <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 space-y-4 animate-fadeIn text-left">
                      <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                        <div>
                          <h3 className="font-heading text-base font-bold text-gray-900">Delivery Address</h3>
                          <p className="text-xs text-gray-400 font-medium mt-1">
                            Select a saved delivery destination or create/edit one.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Radio selection of saved addresses */}
                        {savedAddresses.map((addr) => (
                          <div 
                            key={addr.id}
                            onClick={() => selectAddressById(addr.id)}
                            className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                              addressChoice === 'saved' && selectedAddressId === addr.id
                                ? 'border-blue-950 bg-blue-50/10 ring-1 ring-blue-950/20 shadow-sm'
                                : 'border-gray-200 bg-white hover:border-gray-300'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <input
                                type="radio"
                                name="address-choice"
                                checked={addressChoice === 'saved' && selectedAddressId === addr.id}
                                onChange={() => selectAddressById(addr.id)}
                                className="mt-1 h-4.5 w-4.5 border-gray-300 text-blue-950 focus:ring-blue-950 cursor-pointer animate-fadeIn"
                              />
                              <div className="text-xs text-gray-700 space-y-1 select-none text-left w-full">
                                <div className="flex items-center justify-between gap-2.5 mb-1.5 border-b border-gray-100/60 pb-1.5">
                                  <span className="text-[10px] bg-sky-50 text-sky-900 border border-sky-100 font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider">
                                    {addr.label || 'Home'}
                                  </span>
                                  {addr.isDefault && (
                                    <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-100 font-extrabold px-1.5 py-0.2 rounded uppercase tracking-wider scale-90">Default</span>
                                  )}
                                </div>
                                <p className="font-bold text-gray-900">{addr.fullName}</p>
                                <p className="text-gray-500 font-medium">{addr.flatHouse}, {addr.areaStreet}</p>
                                {addr.landmark && <p className="text-[10px] text-gray-400 font-medium">Landmark: {addr.landmark}</p>}
                                <p className="text-gray-500 font-medium">{addr.city}, {addr.stateValue} - {addr.pincode}</p>
                                <p className="text-gray-500 font-bold">{addr.country} | Phone: {addr.phone}</p>
                              </div>
                            </div>
                            
                            <div className="flex justify-end items-center gap-3 pt-2 mt-2 border-t border-gray-100">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditAddress(addr.id);
                                }}
                                className="text-[10px] text-blue-700 hover:text-blue-900 font-bold hover:underline"
                              >
                                Edit
                              </button>
                              <span className="text-[9px] text-gray-200">|</span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteAddress(addr.id);
                                }}
                                className="text-[10px] text-red-500 hover:text-red-700 font-bold hover:underline"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}

                        {/* Button for add new address */}
                        <button
                          type="button"
                          onClick={() => {
                            setAddressChoice('new');
                            setShowAddressForm(true);
                            setSelectedAddressId(null);
                            setEditingAddressId(null);
                            // Clear form details for fresh input
                            setCountry('India');
                            setFullName('');
                            setPhone('');
                            setPincode('');
                            setFlatHouse('');
                            setAreaStreet('');
                            setLandmark('');
                            setCity('');
                            setStateValue('');
                            setIsDefault(false);
                            setInstructions('');
                            setAddressLabel('Home');
                          }}
                          className={`p-6 rounded-2xl border border-dashed border-gray-300 hover:border-blue-900 hover:bg-gray-50 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all text-center leading-normal ${
                            addressChoice === 'new' && !editingAddressId ? 'border-solid border-blue-950 bg-blue-50/5 ring-1 ring-blue-950/20' : ''
                          }`}
                        >
                          <span className="text-xs font-black text-blue-955 uppercase tracking-wider">+ Add New Address</span>
                          <span className="text-[10px] text-gray-400 font-semibold">Enter custom shipping coordinates</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Form is only shown if showAddressForm is true */}
                  {showAddressForm && (
                    <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 space-y-5 animate-fadeIn text-left">
                      
                      {/* Heading */}
                      <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                        <div>
                          <h3 className="font-heading text-lg font-bold text-gray-900">
                            {editingAddressId ? 'Edit saved delivery address' : 'Enter a new delivery address'}
                          </h3>
                          <p className="text-xs text-gray-400 font-medium mt-1">
                            {editingAddressId 
                              ? 'Modify your shipping preferences and location indicators below.' 
                              : 'Please provide precise geographical markers for reliable global routing.'}
                          </p>
                        </div>
                      </div>

                      {/* Form fields */}
                      <div className="space-y-4">
                        
                        {/* Address Label selection UI */}
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-700 block">Address Type / Label</label>
                          <div className="flex flex-wrap gap-2">
                            {ADDRESS_LABELS.map((lbl) => (
                              <button
                                key={lbl}
                                type="button"
                                onClick={() => setAddressLabel(lbl)}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border shadow-sm ${
                                  addressLabel === lbl
                                    ? 'bg-blue-950 text-white border-blue-950'
                                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                              >
                                {lbl}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Country/Region */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-gray-750">Country/Region</label>
                          <select
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none cursor-pointer"
                          >
                            {COUNTRIES.map((c) => (
                              <option key={c.code} value={c.name}>{c.name}</option>
                            ))}
                          </select>
                        </div>

                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700">Full name (First and Last name)</label>
                      <input 
                        type="text"
                        required
                        placeholder="Enter full recipient name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm placeholder:text-gray-300"
                      />
                    </div>

                    {/* Mobile number */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700">Mobile number</label>
                      <input 
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm placeholder:text-gray-350"
                      />
                      <p className="text-[10px] text-gray-400 font-semibold pl-1">
                        May be used to assist delivery
                      </p>
                    </div>

                    {/* Pincode */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700">Pincode</label>
                      <input 
                        type="text"
                        required
                        maxLength={10}
                        placeholder="6 digits [0-9] PIN code"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm placeholder:text-gray-300 font-mono"
                      />
                    </div>

                    {/* Flat, House no. */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700">Flat, House no., Building, Company, Apartment</label>
                      <input 
                        type="text"
                        required
                        placeholder="Flat, Mansion, Wing, Floor Number"
                        value={flatHouse}
                        onChange={(e) => setFlatHouse(e.target.value)}
                        className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm placeholder:text-gray-300"
                      />
                    </div>

                    {/* Area, Street */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700">Area, Street, Sector, Village</label>
                      <input 
                        type="text"
                        required
                        placeholder="Street Lane, Sector Unit, Locality"
                        value={areaStreet}
                        onChange={(e) => setAreaStreet(e.target.value)}
                        className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm placeholder:text-gray-300"
                      />
                    </div>

                    {/* Landmark */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700">Landmark</label>
                      <input 
                        type="text"
                        placeholder="e.g. near Apollo Hospital"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm placeholder:text-gray-300"
                      />
                    </div>

                    {/* Town/City and State inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700">Town/City</label>
                        <input 
                          type="text"
                          required
                          placeholder="e.g. Ahmedabad"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm placeholder:text-gray-300"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700">State</label>
                        {country === 'India' ? (
                          <select
                            value={stateValue}
                            onChange={(e) => setStateValue(e.target.value)}
                            className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm cursor-pointer"
                          >
                            <option value="">Choose a state</option>
                            {INDIAN_STATES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        ) : country === 'United States' ? (
                          <select
                            value={stateValue}
                            onChange={(e) => setStateValue(e.target.value)}
                            className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm cursor-pointer"
                          >
                            <option value="">Choose a state</option>
                            {US_STATES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type="text"
                            required
                            placeholder="State / Province"
                            value={stateValue}
                            onChange={(e) => setStateValue(e.target.value)}
                            className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-xl px-3.5 py-3 text-xs font-semibold text-gray-800 outline-none shadow-sm placeholder:text-gray-300"
                          />
                        )}
                      </div>
                    </div>

                    {/* Checkbox and NEW SAVE ADDRESS BUTTON */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-gray-100 select-none">
                      <div className="flex items-center gap-2.5 cursor-pointer">
                        <input 
                          id="default-address-chk"
                          type="checkbox"
                          checked={isDefault}
                          onChange={(e) => setIsDefault(e.target.checked)}
                          className="h-4 w-4 border-gray-300 text-blue-950 focus:ring-blue-950 rounded cursor-pointer"
                        />
                        <label htmlFor="default-address-chk" className="text-xs font-bold text-gray-700 cursor-pointer">
                          Make this my default address
                        </label>
                      </div>

                      <button
                        type="button"
                        onClick={handleSaveAddress}
                        className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 self-start sm:self-auto cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Save Address for later
                      </button>
                    </div>

                    {saveStatus && (
                      <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs font-bold text-emerald-800 animate-fadeIn">
                        {saveStatus}
                      </div>
                    )}

                    {/* Expandable delivery options */}
                    <div className="border-t border-gray-100 pt-3">
                      <button
                        type="button"
                        onClick={() => setShowInstructions(!showInstructions)}
                        className="flex items-center gap-1.5 text-xs font-bold text-blue-900 hover:text-blue-950 focus:outline-none transition-colors cursor-pointer"
                      >
                        <span>Delivery instructions (optional)</span>
                        <span className="text-gray-400 font-semibold">•</span>
                        <span className="hover:underline">Add preferences, notes, access codes and more</span>
                        {showInstructions ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      {showInstructions && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-2.5 animate-fadeIn">
                          <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Gate Access Code / Safety Guidelines</label>
                          <textarea
                            placeholder="Write flat buzz numbers, delivery drop boxes, security gate pins, or hours of presence here..."
                            value={instructions}
                            onChange={(e) => setInstructions(e.target.value)}
                            rows={2}
                            className="w-full bg-white border border-gray-200 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 rounded-lg p-2.5 text-xs font-semibold text-gray-700 outline-none resize-none"
                          />
                          <p className="text-[9px] text-gray-400 font-semibold">These special notes travel directly to the courier manifest.</p>
                        </div>
                      )}
                    </div>

                  </div>
                </div>
                )}
              </div>
            ) : (
                /* STEP 2: Payment Selection and Method Configuration */
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Verified address preview container - Mockup Designed */}
                  <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 text-left">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                      <h3 className="font-heading text-sm font-black text-gray-950 flex items-center gap-2">
                        <Truck className="w-4.5 h-4.5 text-blue-950" />
                        Delivering to:
                      </h3>
                      <button
                        type="button"
                        onClick={() => setStep('address')}
                        className="text-xs text-blue-900 hover:text-blue-950 hover:underline font-extrabold cursor-pointer"
                      >
                        Change
                      </button>
                    </div>

                    <div className="mt-4 text-xs text-gray-700 space-y-1 select-none">
                      <p className="font-bold text-gray-900 text-sm">{fullName || 'Alex Johnson'}</p>
                      <p className="text-gray-500 font-semibold">{flatHouse}, {areaStreet}</p>
                      {landmark && <p className="text-gray-400 text-[10px] font-semibold">Landmark: {landmark}</p>}
                      <p className="text-gray-500 font-semibold">{city}, {stateValue} - {pincode} | {country}</p>
                      <p className="text-xs text-gray-400 font-bold mt-2 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-blue-950 shrink-0" />
                        Estimated delivery: Tomorrow, 10:00 AM - 2:00 PM
                      </p>
                    </div>
                  </div>

                  {/* Payment Selection Form widget */}
                  <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 space-y-5 text-left">
                    <div>
                      <h3 className="font-heading text-base font-extrabold text-gray-950">
                        Payment Methods
                      </h3>
                    </div>

                    <div className="space-y-3.5">
                      {/* Credit/Debit Card Option */}
                      <div 
                        onClick={() => setPaymentMethod('card')}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-3 relative ${
                          paymentMethod === 'card'
                            ? 'border-blue-950 bg-blue-50/10 ring-1 ring-blue-950/20 shadow-sm'
                            : 'border-gray-205 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center ${
                              paymentMethod === 'card' ? 'border-blue-950' : 'border-gray-300'
                            }`}>
                              {paymentMethod === 'card' && <span className="h-2.5 w-2.5 rounded-full bg-blue-950"></span>}
                            </span>
                            <span className="text-xs font-black uppercase text-blue-950">Credit / Debit Card</span>
                          </div>
                          <CreditCard className="w-4 h-4 text-blue-900" />
                        </div>

                        {paymentMethod === 'card' && (
                          <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-150 space-y-3 animate-fadeIn mt-1" onClick={(e) => e.stopPropagation()}>
                            <div className="grid grid-cols-1 gap-1.5">
                              <label className="text-[10px] font-black uppercase tracking-wider text-gray-500">Card Number</label>
                              <input 
                                type="text" 
                                value={cardNumber}
                                onChange={(e) => {
                                  // format card spacing for display
                                  const val = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                                  setCardNumber(val.substring(0, 19));
                                }}
                                placeholder="XXXX XXXX XXXX XXXX"
                                className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-gray-750 outline-none font-mono placeholder:text-gray-350 shadow-sm"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase tracking-wider text-gray-500">Expiry Date</label>
                                <input 
                                  type="text" 
                                  value={expiry}
                                  onChange={(e) => {
                                    const val = e.target.value.replace(/\D/g, '');
                                    if (val.length <= 2) setExpiry(val);
                                    else setExpiry(`${val.substring(0, 2)}/${val.substring(2, 4)}`);
                                  }}
                                  placeholder="MM / YY"
                                  maxLength={5}
                                  className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-gray-755 outline-none text-center font-mono placeholder:text-gray-350 shadow-sm"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-black uppercase tracking-wider text-gray-500">CVV</label>
                                <input 
                                  type="password" 
                                  value={cvv}
                                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
                                  placeholder="***"
                                  maxLength={4}
                                  className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-gray-755 outline-none text-center font-mono placeholder:text-gray-350 shadow-sm"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 gap-1.5">
                              <label className="text-[10px] font-black uppercase tracking-wider text-gray-500">Cardholder Name</label>
                              <input 
                                type="text" 
                                value={cardholderName}
                                onChange={(e) => setCardholderName(e.target.value)}
                                placeholder="Name as on card"
                                className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-gray-750 outline-none placeholder:text-gray-350 shadow-sm"
                              />
                            </div>

                            {/* Save Button below the Credit/Debit Card Details */}
                            <div className="pt-2 border-t border-gray-200 flex flex-col gap-2">
                              <button
                                type="button"
                                onClick={handleSaveCard}
                                className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-lg active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                Save Card for Later
                              </button>
                              {saveCardStatus && (
                                <p className="text-[10px] text-emerald-750 font-extrabold text-center mt-1 animate-fadeIn">
                                  {saveCardStatus}
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Pay using UPI ID Option */}
                      <div 
                        onClick={() => setPaymentMethod('upi_id')}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-3 relative ${
                          paymentMethod === 'upi_id'
                            ? 'border-blue-950 bg-blue-50/10 ring-1 ring-blue-950/20 shadow-sm'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center ${
                              paymentMethod === 'upi_id' ? 'border-blue-950' : 'border-gray-300'
                            }`}>
                              {paymentMethod === 'upi_id' && <span className="h-2.5 w-2.5 rounded-full bg-blue-950"></span>}
                            </span>
                            <span className="text-xs font-black uppercase text-blue-950">Pay using UPI ID</span>
                          </div>
                        </div>

                        {paymentMethod === 'upi_id' && (
                          <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-150 space-y-2.5 animate-fadeIn mt-1" onClick={(e) => e.stopPropagation()}>
                            <div className="flex gap-2">
                              <input 
                                type="text" 
                                value={upiId}
                                onChange={(e) => {
                                  setUpiId(e.target.value);
                                  setUpiVerified(false);
                                }}
                                placeholder="username@bank"
                                className="flex-1 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-gray-750 outline-none font-mono placeholder:text-gray-350"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (!upiId.trim() || !upiId.includes('@')) {
                                    setErrorMsg('Please enter a valid UPI ID (e.g. username@upi)');
                                    return;
                                  }
                                  setIsVerifyingUpi(true);
                                  setErrorMsg('');
                                  setTimeout(() => {
                                    setIsVerifyingUpi(false);
                                    setUpiVerified(true);
                                  }, 1200);
                                }}
                                className={`px-4 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                                  upiVerified 
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                    : 'bg-white text-blue-950 border-gray-300 hover:bg-gray-50'
                                }`}
                              >
                                {isVerifyingUpi ? (
                                  <div className="w-4 h-4 border-2 border-blue-950 border-t-transparent rounded-full animate-spin"></div>
                                ) : upiVerified ? (
                                  'Verified ✓'
                                ) : (
                                  'Verify'
                                )}
                              </button>
                            </div>
                            <p className="text-[9px] text-gray-400 font-medium">
                              A UPI notification request will automatically be sent to your device app for immediate payment approval.
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Scan and Pay with UPI Option */}
                      <div 
                        onClick={() => setPaymentMethod('upi_scan')}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-3 relative ${
                          paymentMethod === 'upi_scan'
                            ? 'border-blue-950 bg-blue-50/10 ring-1 ring-blue-950/20 shadow-sm'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center ${
                              paymentMethod === 'upi_scan' ? 'border-blue-950' : 'border-gray-300'
                            }`}>
                              {paymentMethod === 'upi_scan' && <span className="h-2.5 w-2.5 rounded-full bg-blue-950"></span>}
                            </span>
                            <span className="text-xs font-black uppercase text-blue-950">Scan and Pay with UPI</span>
                          </div>
                        </div>

                        {paymentMethod === 'upi_scan' && (
                          <div className="p-4 bg-gray-55 rounded-xl border border-gray-150 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4 animate-fadeIn mt-1" onClick={(e) => e.stopPropagation()}>
                            <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden group shrink-0">
                              {/* Sleek simulated QR Code */}
                              <div className="w-24 h-24 bg-gray-105 flex flex-col items-center justify-center relative rounded-md border border-dashed border-gray-300">
                                <QrCode className="w-16 h-16 text-gray-800" />
                                <span className="text-[6px] font-bold text-blue-900 bg-blue-50 px-1 py-0.2 rounded mt-0.5 select-none tracking-wider">SECURE PAY</span>
                                
                                {/* Scanning Laser Animation Line */}
                                <div className="absolute left-0 right-0 h-0.5 bg-emerald-500 top-2 animate-bounce opacity-80 ring-1 ring-emerald-500"></div>
                              </div>
                            </div>
                            <div className="text-center sm:text-left space-y-1">
                              <p className="text-xs font-extrabold text-gray-800">Scan to pay securely</p>
                              <p className="text-[10px] text-gray-400 font-semibold leading-normal">
                                Works with Google Pay, PhonePe, BHIM, and more.
                              </p>
                              <p className="text-[10px] text-[#104e8b] font-bold flex items-center gap-1 mt-1 justify-center sm:justify-start">
                                <Clock className="w-3.5 h-3.5" />
                                <span>Valid for {formatUpiTimer(upiTimer)}</span>
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Cash on Delivery (COD) Option */}
                      <div 
                        onClick={() => setPaymentMethod('cod')}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-2 relative ${
                          paymentMethod === 'cod'
                            ? 'border-blue-950 bg-blue-50/10 ring-1 ring-blue-950/20 shadow-sm'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center ${
                              paymentMethod === 'cod' ? 'border-blue-950' : 'border-gray-300'
                            }`}>
                              {paymentMethod === 'cod' && <span className="h-2.5 w-2.5 rounded-full bg-blue-950"></span>}
                            </span>
                            <span className="text-xs font-black uppercase text-blue-950">Cash on Delivery</span>
                          </div>
                        </div>
                        
                        {paymentMethod === 'cod' && (
                          <p className="text-[11px] text-gray-500 font-semibold leading-relaxed pl-7 animate-fadeIn mt-1">
                            Pay when you receive the book from the student seller.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Protection badge info banner */}
              <div className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-4 flex gap-3 text-emerald-955 shadow-sm">
                <ShieldCheck className="w-5.5 h-5.5 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-xs font-black text-emerald-950">Global Buyer Safeguard Warranty</p>
                  <p className="text-[11px] text-emerald-800 font-medium leading-relaxed mt-1">
                    Your shipment is trackable with direct insurance cover. We hold any disputed charge back for verified condition matches, keeping global peer transactions honest and efficient.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Review Book Items & Real Prices, and "Proceed to payment" button */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Product Review list container */}
              <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 space-y-4">
                <h3 className="font-heading text-sm font-bold text-gray-950 border-b border-gray-100 pb-3">
                  Review booked items ({items.length})
                </h3>

                <div className="space-y-4 divide-y divide-gray-100 max-h-72 overflow-y-auto pr-1">
                  {items.map((item, index) => (
                    <div key={item.id} className={`flex gap-3.5 ${index > 0 ? 'pt-4' : ''}`}>
                      {/* Image Preview */}
                      <div className="w-14 h-20 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 shadow-sm shrink-0 flex items-center justify-center">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="max-h-full max-w-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Title Detail meta details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                        <div>
                          <h4 className="font-heading text-xs font-bold text-gray-900 truncate">
                            {item.title}
                          </h4>
                          <p className="text-[10px] text-gray-400 mt-0.5 font-bold">By {item.author}</p>
                          <p className="text-[9px] text-blue-900 font-extrabold uppercase mt-1">
                            Condition rating: {item.conditionRating}/10
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[9px] text-gray-400 font-bold truncate">Seller: {item.seller.name}</span>
                          <span className="text-xs font-black text-blue-950 font-mono">${item.price.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order total breakdowns card */}
              <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 space-y-6">
                <h3 className="font-heading text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">
                  Price Breakdown
                </h3>

                <div className="space-y-3 font-semibold text-xs">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal price</span>
                    <span className="font-mono text-gray-900 font-bold">${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-500">
                    <span>Service Fee</span>
                    <span className="font-mono text-gray-900 font-bold">${serviceFee.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-500">
                    <span>Standard Insured Shipping</span>
                    <span className="text-emerald-600 font-bold uppercase text-[10px]">FREE</span>
                  </div>

                  <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                    <span className="text-xs font-extrabold text-gray-900 uppercase tracking-wide">Total price check</span>
                    <span className="text-xl font-black text-blue-950 font-mono">${total.toFixed(2)}</span>
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-100 font-bold">
                    {errorMsg}
                  </p>
                )}

                {/* DYNAMIC ACTION BUTTON */}
                <div className="space-y-2">
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className={`w-full py-3.5 bg-blue-950 hover:bg-blue-900 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 ${
                      isProcessing ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        {step === 'address' ? 'Processing routing...' : 'Authorizing Funds...'}
                      </>
                    ) : (
                      <>
                        <Truck className="w-4 h-4" />
                        {step === 'address' ? `Proceed to Payment ($${total.toFixed(2)})` : `Pay Now ($${total.toFixed(2)})`}
                      </>
                    )}
                  </button>

                  {step === 'payment' && (
                    <button
                      type="button"
                      onClick={() => setStep('address')}
                      className="w-full text-center text-xs font-bold text-gray-400 hover:text-blue-950 underline transition-colors pt-1 block cursor-pointer"
                    >
                      Modify delivery details
                    </button>
                  )}
                </div>

                <div className="text-center">
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 select-none">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Fully Secured 256-bit Connection
                  </p>
                </div>
              </div>

            </div>

          </form>
        )}

      </div>
    </div>
  );
};
