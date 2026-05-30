import { Book } from '../types';

export const campusOptions = [
  'Stanford University',
  'Harvard University',
  'MIT',
  'UC Berkeley',
  'University of Oxford'
];

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'Calculus 101',
    author: 'James Stewart',
    price: 29.99,
    image: '/images/book1.jpg',
    category: 'Mathematics',
    conditionRating: 8,
    conditionText: 'Good',
    edition: '3rd',
    courseMatch: 'Calculus I - Engineering',
    originalPrice: 59.99,
    seller: {
      id: 'alex-p',
      name: 'Alex P.',
      role: 'Verified Student',
      avatar: '/images/avatars/alex.jpg',
      isVerified: true,
      school: 'Stanford University',
      rating: 4.8,
      salesCount: 42
    },
    publishYear: 2018,
    description:
      "A clear and concise introduction to single-variable calculus. Well-suited for engineers and physical scientists. Includes exercises and example problems.",
    distance: '0.5 mi'
  },
  {
    id: '2',
    title: 'Organic Chemistry',
    author: 'Paula Yurkanis Bruice',
    price: 39.5,
    image: '/images/book2.jpg',
    category: 'Chemistry',
    conditionRating: 7,
    conditionText: 'Fair',
    edition: '2nd',
    courseMatch: 'Organic Chemistry - Pre-Med',
    originalPrice: 89.99,
    seller: {
      id: 'sam-k',
      name: 'Sam K.',
      role: 'Student Seller',
      avatar: '/images/avatars/sam.jpg',
      isVerified: false,
      school: 'UC Berkeley',
      rating: 4.2,
      salesCount: 15
    },
    publishYear: 2016,
    description:
      "Comprehensive coverage of organic chemistry fundamentals with emphasis on reaction mechanisms and synthesis. Good reference for pre-med courses.",
    distance: '1.2 mi'
  },
  {
    id: '3',
    title: 'Physics for Engineers',
    author: 'Serway & Jewett',
    price: 49.0,
    image: '/images/book3.jpg',
    category: 'Physics',
    conditionRating: 9,
    conditionText: 'Like New',
    edition: '1st',
    courseMatch: 'General Physics - Intro',
    originalPrice: 99.0,
    seller: {
      id: 'rita-s',
      name: 'Rita S.',
      role: 'Verified Student',
      avatar: '/images/avatars/rita.jpg',
      isVerified: true,
      school: 'MIT',
      rating: 4.9,
      salesCount: 63
    },
    publishYear: 2020,
    description:
      "An applied physics text tailored for engineering students. Covers mechanics, electromagnetism, and thermodynamics with practical examples.",
    distance: '0.9 mi'
  },
  {
    id: '4',
    title: 'Introduction to Algorithms',
    author: 'Cormen, Leiserson, Rivest, Stein',
    price: 89.99,
    image: '/images/book4.jpg',
    category: 'Computer Science',
    conditionRating: 6,
    conditionText: 'Used',
    edition: '4th',
    courseMatch: 'Algorithms - CS',
    originalPrice: 119.99,
    seller: {
      id: 'jordan-l',
      name: 'Jordan L.',
      role: 'Student Seller',
      avatar: '/images/avatars/jordan.jpg',
      isVerified: false,
      school: 'Harvard University',
      rating: 4.5,
      salesCount: 27
    },
    publishYear: 2015,
    description:
      "The classic algorithms textbook. Dense but comprehensive — excellent as both a course text and a long-term reference.",
    distance: '2.3 mi'
  },
  {
    id: '5',
    title: 'Biology Basics',
    author: 'Campbell',
    price: 34.0,
    image: '/images/book5.jpg',
    category: 'Biology',
    conditionRating: 8,
    conditionText: 'Good',
    edition: '6th',
    courseMatch: 'Intro Biology',
    originalPrice: 69.0,
    seller: {
      id: 'maya-r',
      name: 'Maya R.',
      role: 'Verified Student',
      avatar: '/images/avatars/maya.jpg',
      isVerified: true,
      school: 'University of Oxford',
      rating: 4.7,
      salesCount: 34
    },
    publishYear: 2017,
    description:
      "A reader-friendly introduction to modern biology. Good for first-year students, with engaging illustrations and study questions.",
    distance: '0.7 mi'
  },
  {
    id: '6',
    title: 'Principles of Economics',
    author: 'Mankiw',
    price: 44.0,
    image: '/images/book6.jpg',
    category: 'Economics',
    conditionRating: 7,
    conditionText: 'Fair',
    edition: '8th',
    courseMatch: 'Microeconomics - Intro',
    originalPrice: 79.0,
    seller: {
      id: 'liam-q',
      name: 'Liam Q.',
      role: 'Student Seller',
      avatar: '/images/avatars/liam.jpg',
      isVerified: false,
      school: 'Stanford University',
      rating: 4.3,
      salesCount: 9
    },
    publishYear: 2019,
    description:
      "A concise introduction to micro and macroeconomics. Clear examples and a useful companion for introductory courses.",
    distance: '1.8 mi'
  }
];

// Lightweight mock conversations for chat UI
import { Conversation, Message } from '../types';

export const mockConversations: Conversation[] = [
  {
    id: 'conv_2',
    otherUser: mockBooks[1].seller as NonNullable<typeof mockBooks[1]['seller']>,
    book: mockBooks[1],
    unread: true,
    messages: [
      {
        id: 'm1',
        senderId: mockBooks[1].seller?.id || 'seller_2',
        text: 'Hi — I can meet at the library tomorrow between 2–4pm.',
        timestamp: '2:32 PM',
      },
      {
        id: 'm2',
        senderId: 'currentUser',
        text: "Sounds good — can you do 3pm?",
        timestamp: '2:34 PM'
      }
    ]
  },
  {
    id: 'conv_4',
    otherUser: mockBooks[3].seller as NonNullable<typeof mockBooks[3]['seller']>,
    book: mockBooks[3],
    unread: false,
    messages: [
      {
        id: 'm3',
        senderId: mockBooks[3].seller?.id || 'seller_4',
        text: 'Are you still interested in the algorithms book?',
        timestamp: 'Yesterday'
      }
    ]
  }
];

export default {} as unknown;
