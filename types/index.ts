export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  salesCount: number;
  isVerified: boolean;
  school: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  edition: string;
  price: number;
  originalPrice?: number;
  conditionRating: number; // e.g. 9 for 9/10
  conditionText: string; // e.g. "Excellent" or "Very Good"
  category: string; // e.g. "Engineering", "Medical", "Economics", "Computer Science", "UPSC"
  image: string;
  seller: User;
  distance: string; // e.g. "0.4 miles away" or "2km away"
  description: string;
  resalePotential?: string;
  courseMatch?: string;
  publishYear?: number;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isOffer?: boolean;
  offerAmount?: number;
  offerStatus?: 'pending' | 'accepted' | 'declined';
  isSystem?: boolean;
  photoUrl?: string;
  meetupDetails?: {
    date: string;
    time: string;
    location: string;
  };
}

export interface Conversation {
  id: string;
  otherUser: User;
  book: Book;
  messages: Message[];
  unread?: boolean;
}

export interface OrderItem {
  id: string;
  book: Book;
  orderNumber: string;
  estimatedDeliveryTime: string;
  courierName: string;
  courierAvatar: string;
  courierRating: number;
  courierDeliveries: number;
  deliveryLocation: string;
  status: 'confirmed' | 'picked_up' | 'in_transit' | 'delivered';
  minutesRemaining: number;
  distanceRemaining: string;
  logs: {
    time: string;
    text: string;
    location?: string;
    status: 'done' | 'active' | 'upcoming';
  }[];
}

export type ViewState = 'login' | 'home' | 'browse' | 'detail' | 'tracking' | 'chat' | 'cart' | 'orders' | 'seller_dashboard' | 'seller_listings' | 'seller_orders' | 'checkout';

export default {} as unknown;
