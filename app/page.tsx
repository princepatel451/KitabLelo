"use client";

import React from "react";
import {
  BookOpen,
  Compass,
  CreditCard,
  Home,
  LayoutDashboard,
  MessageCircle,
  Package,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import { BookDetailView } from "@/components/BookDetailView";
import { BrowseView } from "@/components/BrowseView";
import { CartView } from "@/components/CartView";
import { ChatView } from "@/components/ChatView";
import { CheckoutView } from "@/components/CheckoutView";
import { Header } from "@/components/Header";
import { HomeView } from "@/components/HomeView";
import { OrdersView } from "@/components/OrdersView";
import { OrderTrackingView } from "@/components/OrderTrackingView";
import { SellerDashboard } from "@/components/SellerDashboard";
import { SellerListings } from "@/components/SellerListings";
import { SellerOrder, SellerOrders } from "@/components/SellerOrders";
import { mockBooks, mockOrder } from "@/data";
import { Book, OrderItem, ViewState } from "@/types";

function LoginView({
  onLoginSuccess,
  mode = "login",
  onBack,
}: {
  onLoginSuccess: (email: string) => void;
  mode?: "login" | "signup";
  onBack?: () => void;
}) {
  const [email, setEmail] = React.useState("student@stanford.edu");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onLoginSuccess(email.trim() || "student@stanford.edu");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-6 flex items-center gap-2 text-blue-900">
        <div className="rounded-lg bg-blue-900 p-2 text-white">
          <BookOpen className="h-5 w-5" />
        </div>
        <h1 className="font-heading text-2xl font-normal tracking-tight">
          CampusBooks
        </h1>
      </div>

      <h2 className="mb-1 text-xl font-bold text-gray-950">
        {mode === "signup" ? "Create your account" : "Welcome back"}
      </h2>
      <p className="mb-5 text-sm text-gray-500">
        {mode === "signup"
          ? "Start buying and selling textbooks with students near you."
          : "Continue to your textbook marketplace dashboard."}
      </p>

      <label
        htmlFor="email"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        Student email
      </label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="mb-4 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/10"
        placeholder="student@university.edu"
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-900"
      >
        {mode === "signup" ? "Sign Up" : "Login"}
      </button>

      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="mt-3 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
        >
          Back to landing page
        </button>
      )}
    </form>
  );
}

function LandingPage({
  books,
  onLogin,
  onSignup,
  onExplore,
}: {
  books: Book[];
  onLogin: () => void;
  onSignup: () => void;
  onExplore: (query?: string) => void;
}) {
  const [activePreview, setActivePreview] = React.useState<"home" | "browse">("home");
  const [query, setQuery] = React.useState("");

  const featureCards = [
    {
      title: "Verified student sellers",
      text: "Profiles, ratings, and seller history help you buy with confidence.",
      icon: ShieldCheck,
      className: "bg-emerald-50 text-emerald-900 border-emerald-100",
    },
    {
      title: "Smart textbook search",
      text: "Find books by title, author, exam stream, subject, price, and condition.",
      icon: Search,
      className: "bg-sky-50 text-sky-900 border-sky-100",
    },
    {
      title: "Secure checkout",
      text: "Cart, coupons, payment tracking, and protected order history are ready.",
      icon: CreditCard,
      className: "bg-amber-50 text-amber-900 border-amber-100",
    },
    {
      title: "Buyer-seller chat",
      text: "Ask questions, negotiate pickup details, and keep conversations organized.",
      icon: MessageCircle,
      className: "bg-rose-50 text-rose-900 border-rose-100",
    },
  ];

  const steps = [
    "Search the book you need or browse by exam stream.",
    "Compare condition, price, seller rating, and location.",
    "Chat with the seller or add books to your cart.",
    "Checkout securely and track your order from pickup to delivery.",
  ];

  const previewBooks = books.slice(0, 6);

  return (
    <main className="min-h-screen bg-slate-50 text-gray-950">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <button
            onClick={() => setActivePreview("home")}
            className="flex items-center gap-2 text-blue-950"
          >
            <span className="rounded-lg bg-blue-950 p-2 text-white">
              <BookOpen className="h-5 w-5" />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight">
              CampusBooks
            </span>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            <button
              onClick={() => setActivePreview("home")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                activePreview === "home"
                  ? "bg-blue-50 text-blue-950"
                  : "text-gray-500 hover:bg-gray-50 hover:text-blue-950"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActivePreview("browse")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                activePreview === "browse"
                  ? "bg-blue-50 text-blue-950"
                  : "text-gray-500 hover:bg-gray-50 hover:text-blue-950"
              }`}
            >
              Browse
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onLogin}
              className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Login
            </button>
            <button
              onClick={onSignup}
              className="rounded-lg bg-blue-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-900"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_420px] lg:items-center">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
            <Sparkles className="h-3.5 w-3.5" />
            Student textbook exchange
          </div>
          <h1 className="max-w-3xl font-heading text-4xl font-black leading-tight text-blue-950 sm:text-6xl">
            Buy and sell used textbooks without campus chaos.
          </h1>
          <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-gray-600 sm:text-lg">
            CampusBooks helps students discover affordable course books, verify sellers,
            chat before buying, checkout safely, and track every order in one clean app.
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              onExplore(query);
            }}
            className="mt-8 flex max-w-2xl flex-col gap-3 rounded-xl border border-gray-200 bg-white p-2 shadow-sm sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="h-5 w-5 text-gray-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title, author, stream, or ISBN"
                className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-blue-950 px-6 py-3 text-sm font-black uppercase tracking-wider text-white transition hover:bg-blue-900"
            >
              Explore Books
            </button>
          </form>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Live marketplace
              </p>
              <h2 className="text-lg font-black text-blue-950">Today&apos;s finds</h2>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              {books.length}+ listed
            </span>
          </div>
          <div className="space-y-3">
            {books.slice(0, 3).map((book) => (
              <button
                key={book.id}
                onClick={() => onExplore(book.title)}
                className="flex w-full items-center gap-3 rounded-lg border border-gray-100 p-3 text-left transition hover:border-blue-200 hover:bg-blue-50/40"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  referrerPolicy="no-referrer"
                  className="h-16 w-12 rounded-md object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-gray-950">
                    {book.title}
                  </span>
                  <span className="block truncate text-xs text-gray-500">
                    {book.author}
                  </span>
                </span>
                <span className="text-sm font-black text-blue-950">
                  ${book.price.toFixed(0)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activePreview === "home" ? (
        <>
          <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-blue-700">
                  Home Page
                </p>
                <h2 className="mt-1 text-3xl font-black text-gray-950">
                  Features built for students
                </h2>
              </div>
              <button
                onClick={() => setActivePreview("browse")}
                className="hidden rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 sm:block"
              >
                See Browse Page
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {featureCards.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className={`rounded-xl border p-5 shadow-sm ${feature.className}`}
                  >
                    <Icon className="mb-4 h-7 w-7" />
                    <h3 className="text-lg font-black">{feature.title}</h3>
                    <p className="mt-2 text-sm font-medium leading-6 opacity-80">
                      {feature.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-black uppercase tracking-wider text-blue-700">
                How It Works
              </p>
              <h2 className="mt-1 text-3xl font-black text-gray-950">
                From search to doorstep in four steps
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
                {steps.map((step, index) => (
                  <div key={step} className="rounded-lg bg-gray-50 p-4">
                    <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-950 text-sm font-black text-white">
                      {index + 1}
                    </div>
                    <p className="text-sm font-semibold leading-6 text-gray-700">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-blue-700">
                Browse Page
              </p>
              <h2 className="mt-1 text-3xl font-black text-gray-950">
                Preview available textbooks
              </h2>
              <p className="mt-2 text-sm font-medium text-gray-500">
                Filter by category, price, condition, distance, and seller details after login.
              </p>
            </div>
            <button
              onClick={() => onExplore(query)}
              className="rounded-lg bg-blue-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-900"
            >
              Open Full Browse
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {previewBooks.map((book) => (
              <button
                key={book.id}
                onClick={() => onExplore(book.title)}
                className="rounded-xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex gap-4">
                  <img
                    src={book.image}
                    alt={book.title}
                    referrerPolicy="no-referrer"
                    className="h-28 w-20 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="mb-2 inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-blue-800">
                      {book.category}
                    </span>
                    <h3 className="line-clamp-2 text-base font-black text-gray-950">
                      {book.title}
                    </h3>
                    <p className="mt-1 truncate text-sm text-gray-500">{book.author}</p>
                    <p className="mt-3 flex items-center gap-1 text-xs font-semibold text-gray-500">
                      <Truck className="h-3.5 w-3.5" />
                      {book.distance}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-blue-950">
                      ${book.price.toFixed(0)}
                    </p>
                    <p className="text-[10px] font-bold uppercase text-emerald-700">
                      {book.conditionText}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-5 text-blue-950">
            <Users className="mb-3 h-6 w-6" />
            <p className="text-2xl font-black">500+</p>
            <p className="text-sm font-semibold">campus communities supported</p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-5 text-emerald-950">
            <BookOpen className="mb-3 h-6 w-6" />
            <p className="text-2xl font-black">70%</p>
            <p className="text-sm font-semibold">possible savings on used books</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-5 text-amber-950">
            <ShieldCheck className="mb-3 h-6 w-6" />
            <p className="text-2xl font-black">Secure</p>
            <p className="text-sm font-semibold">orders, tracking, and seller reviews</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-10 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-blue-950">
              <span className="rounded-lg bg-blue-950 p-2 text-white">
                <BookOpen className="h-5 w-5" />
              </span>
              <span className="font-heading text-xl font-bold tracking-tight">
                CampusBooks
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm font-medium leading-6 text-gray-600">
              A simple way for students to buy and sell textbooks—verified,
              secure, and just a few clicks away.
            </p>
          </div>

          <div className="md:justify-self-center">
            <h3 className="text-sm font-black uppercase tracking-wider text-gray-500">
              Get started
            </h3>
            <div className="mt-3 flex flex-col gap-2">
              <button
                onClick={() => onExplore()}
                className="rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-900"
              >
                Browse Books
              </button>
              <button
                onClick={onLogin}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Login
              </button>
              <button
                onClick={onSignup}
                className="rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-900"
              >
                Sign Up
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-gray-500">
              Contact
            </h3>
            <div className="mt-3 flex flex-col gap-2">
              <button
                onClick={() => onExplore("support")}
                className="text-left text-sm font-semibold text-blue-950 hover:underline"
              >
                Support
              </button>
              <button
                onClick={() => onExplore("terms")}
                className="text-left text-sm font-semibold text-blue-950 hover:underline"
              >
                Terms
              </button>
              <button
                onClick={() => onExplore("privacy")}
                className="text-left text-sm font-semibold text-blue-950 hover:underline"
              >
                Privacy
              </button>
            </div>
            <p className="mt-4 text-xs font-semibold text-gray-500">
              © {new Date().getFullYear()} CampusBooks. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [authMode, setAuthMode] = React.useState<"login" | "signup" | null>(null);
  const [userEmail, setUserEmail] = React.useState("student@stanford.edu");
  const [currentView, setCurrentView] = React.useState<ViewState>("home");
  const [selectedBook, setSelectedBook] = React.useState<Book | null>(null);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("");
  const [isSellerMode, setIsSellerMode] = React.useState(false);
  const [books, setBooks] = React.useState<Book[]>(() => [...mockBooks]);
  const [cart, setCart] = React.useState<Book[]>([]);
  const [checkoutItems, setCheckoutItems] = React.useState<Book[]>([]);
  const [activeOrders, setActiveOrders] = React.useState<OrderItem[]>(() => [
    mockOrder,
  ]);
  const [sellerOrders, setSellerOrders] = React.useState<SellerOrder[]>(() => [
    {
      id: "seller_ord_1",
      book: mockBooks[5] || mockBooks[0],
      buyerName: "Marcus Vance",
      buyerAvatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA75BXQjqkJm5PFHVQNgYWOeRVp4t0cOVsQB-vBt_vqZEEnawWrR5xDIVbab_gean7ZNDEcoNv5nCvyCgDRVV4VFuIWuEukA6i3GEd6fasueusDt_05NNgnbKUvTE3zELc9pWmHCKmaTgLeuPD5xHFIfKotl_jtFq5JTyNMZBYw6ax_n2wHToeFg5YxP2I1_Ngo7xnRAVP-icOCMd0VUA8RczydCakf1fkNdwL31J-NAOGK1LyYOmvtIyOH6r6PQszWKTo3oKvBgM8",
      buyerSchool: "Stanford Medical Center",
      price: 36,
      orderNumber: "CB-99401",
      date: "Yesterday",
      status: "pending_pickup",
      deliveryLocation: "Tresidder Memorial Union Coffee",
    },
    {
      id: "seller_ord_2",
      book: mockBooks[10] || mockBooks[0],
      buyerName: "Emily Taylor",
      buyerAvatar:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDzh7ThK8ifzPRyvnBJEhtfN6Zvp19dy3CHCZLrkYArONW_0qIgvJP4Nbfysb8SnxyVzMVnX98XwEpGvJHh49VIfbpSHf2--AwWka_Lhbi6hDXnbkAXYyeTD9y3yt-r49xYpjvqgeYvuTOrdUwUoj6OKcEbOKq3p8E6qHwAwv0SV_OcwNcgsb9cYamJLZQl2P6u9bMrW0WwKsfUpwj2RfVLhtEZtAJcSt8_zPo9wYxGaZgJNCHPtTYkelHXfCWHn3ZnBO2Z4---on0",
      buyerSchool: "Leland Stanford Jr. University",
      price: 49,
      orderNumber: "CB-88339",
      date: "3 days ago",
      status: "completed",
      deliveryLocation: "Main Quad, Memorial Church Steps",
      courierName: "Alex Johnson",
    },
  ]);
  const [pastOrders] = React.useState(() => [
    {
      id: "past_1",
      book: mockBooks[0],
      orderNumber: "CB-44910",
      completedDate: "2 weeks ago",
      pricePaid: 45,
    },
    {
      id: "past_2",
      book: mockBooks[4],
      orderNumber: "CB-10928",
      completedDate: "Last month",
      pricePaid: 28,
    },
  ]);

  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
    setAuthMode(null);
    setCurrentView("home");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
    setAuthMode(null);
    setCurrentView("home");
  };

  const handleExploreFromLanding = (query = "") => {
    if (query) {
      setSearchQuery(query);
    }
    setIsLoggedIn(true);
    setCurrentView("browse");
  };

  const handleBookSelect = (book: Book) => {
    setSelectedBook(book);
    setCurrentView("detail");
  };

  const handleNavigateToChat = (book: Book) => {
    setSelectedBook(book);
    setCurrentView("chat");
  };

  const handleBuyBook = (book: Book) => {
    setCheckoutItems([book]);
    setCurrentView("checkout");
  };

  const handleAddToCart = (book: Book) => {
    setCart((previous) => {
      if (previous.some((item) => item.id === book.id)) {
        return previous.filter((item) => item.id !== book.id);
      }

      return [...previous, book];
    });
  };

  const handleCompleteCheckout = (
    address: string,
    phone: string,
    instructions: string,
    itemsToCheckout: Book[],
  ) => {
    if (itemsToCheckout.length === 0) {
      return;
    }

    const newOrders: OrderItem[] = itemsToCheckout.map((book) => ({
      id: `order_${book.id}_${Math.floor(Math.random() * 100000)}`,
      book,
      orderNumber: `GB-${Math.floor(10000 + Math.random() * 90000)}`,
      estimatedDeliveryTime: "Est. Delivery: 3 - 5 Business Days",
      courierName: "DHL Express Global",
      courierAvatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
      courierRating: 5,
      courierDeliveries: 4892,
      deliveryLocation: address,
      status: "confirmed",
      minutesRemaining: 120,
      distanceRemaining: "Shipment Label Created",
      logs: [
        {
          time: "Just now",
          text: `Shipment registered at global hub. Shipping to: ${address}`,
          status: "active",
        },
        ...(instructions
          ? [
              {
                time: "Just now",
                text: `Special carrier instructions: "${instructions}"`,
                status: "done" as const,
              },
            ]
          : []),
        {
          time: "Just now",
          text: `Full insurance protection and payment vault authorized. Recipient phone: ${phone}`,
          status: "done",
        },
      ],
    }));

    setActiveOrders((previous) => [...newOrders, ...previous]);
    setCart((previous) =>
      previous.filter(
        (book) => !itemsToCheckout.some((item) => item.id === book.id),
      ),
    );
    setCheckoutItems([]);
    setCurrentView("orders");
  };

  const handleToggleSellerMode = () => {
    setIsSellerMode((previous) => {
      const nextMode = !previous;
      setCurrentView(nextMode ? "seller_dashboard" : "home");
      setSelectedBook(null);
      return nextMode;
    });
  };

  const renderActiveView = () => {
    switch (currentView) {
      case "browse":
        return (
          <BrowseView
            onBookSelect={handleBookSelect}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            onNavigateToChat={handleNavigateToChat}
            onAddToCart={handleAddToCart}
            cartItems={cart}
            books={books}
          />
        );
      case "detail":
        return selectedBook ? (
          <BookDetailView
            book={selectedBook}
            onBack={() =>
              setCurrentView(isSellerMode ? "seller_listings" : "browse")
            }
            onNavigateToChat={handleNavigateToChat}
            onBuyBook={handleBuyBook}
            onBookSelect={handleBookSelect}
            onAddToCart={handleAddToCart}
            isAddedToCart={cart.some((book) => book.id === selectedBook.id)}
          />
        ) : null;
      case "chat":
        return (
          <ChatView initialBook={selectedBook} onNavigateToOrder={handleBuyBook} />
        );
      case "tracking":
        return (
          <OrderTrackingView
            currentBook={selectedBook}
            onBack={() => setCurrentView("orders")}
          />
        );
      case "cart":
        return (
          <CartView
            cartItems={cart}
            onRemoveItem={(bookId) =>
              setCart((previous) =>
                previous.filter((book) => book.id !== bookId),
              )
            }
            onCheckout={() => {
              setCheckoutItems(cart);
              setCurrentView("checkout");
            }}
            onNavigateToBrowse={() => setCurrentView("browse")}
            onBookSelect={handleBookSelect}
          />
        );
      case "checkout":
        return (
          <CheckoutView
            items={checkoutItems}
            onBack={() => {
              if (
                selectedBook &&
                checkoutItems.length === 1 &&
                checkoutItems[0].id === selectedBook.id
              ) {
                setCurrentView("detail");
              } else {
                setCurrentView("cart");
              }
            }}
            onCompleteCheckout={handleCompleteCheckout}
          />
        );
      case "orders":
        return (
          <OrdersView
            activeOrders={activeOrders}
            pastOrders={pastOrders}
            onTrackOrder={(order) => {
              setSelectedBook(order.book);
              setCurrentView("tracking");
            }}
            onNavigateToBrowse={() => setCurrentView("browse")}
          />
        );
      case "seller_dashboard":
        return (
          <SellerDashboard
            books={books}
            onNavigateToView={setCurrentView}
            onNavigateToChat={(book) => {
              setSelectedBook(book);
              setCurrentView("chat");
            }}
          />
        );
      case "seller_listings":
        return (
          <SellerListings
            books={books}
            onAddListing={(newBook) =>
              setBooks((previous) => [newBook, ...previous])
            }
            onRemoveListing={(id) =>
              setBooks((previous) => previous.filter((book) => book.id !== id))
            }
            onBookSelect={handleBookSelect}
          />
        );
      case "seller_orders":
        return (
          <SellerOrders
            orders={sellerOrders}
            onUpdateOrderStatus={(orderId, status) => {
              setSellerOrders((previous) =>
                previous.map((order) =>
                  order.id === orderId ? { ...order, status } : order,
                ),
              );
            }}
            onBookSelect={handleBookSelect}
          />
        );
      case "home":
      default:
        return (
          <HomeView
            onBookSelect={handleBookSelect}
            onViewChange={setCurrentView}
            onSearchChange={setSearchQuery}
            onCategorySelect={setSelectedCategory}
            onAddToCart={handleAddToCart}
            cartItems={cart}
            books={books}
          />
        );
    }
  };

  if (!isLoggedIn) {
    if (!authMode) {
      return (
        <LandingPage
          books={books}
          onLogin={() => setAuthMode("login")}
          onSignup={() => setAuthMode("signup")}
          onExplore={handleExploreFromLanding}
        />
      );
    }

    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
        <LoginView
          mode={authMode}
          onLoginSuccess={handleLoginSuccess}
          onBack={() => setAuthMode(null)}
        />
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        onSearch={setSearchQuery}
        userEmail={userEmail}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        isSellerMode={isSellerMode}
        onToggleSellerMode={handleToggleSellerMode}
      />

      <main className="w-full flex-1 bg-gray-50/50">{renderActiveView()}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-16 items-center justify-around border-t border-gray-200 bg-white px-2 shadow-[0_-4px_12px_rgba(0,0,0,0.035)] md:hidden">
        {isSellerMode ? (
          <>
            <MobileTab
              icon={<LayoutDashboard className="h-5 w-5 shrink-0" />}
              label="Dashboard"
              isActive={currentView === "seller_dashboard"}
              onClick={() => {
                setSelectedBook(null);
                setCurrentView("seller_dashboard");
              }}
            />
            <MobileTab
              icon={<BookOpen className="h-5 w-5 shrink-0" />}
              label="Listings"
              isActive={currentView === "seller_listings"}
              onClick={() => {
                setSelectedBook(null);
                setCurrentView("seller_listings");
              }}
            />
            <MobileTab
              icon={<Package className="h-5 w-5 shrink-0" />}
              label="Orders"
              isActive={currentView === "seller_orders"}
              onClick={() => setCurrentView("seller_orders")}
            />
          </>
        ) : (
          <>
            <MobileTab
              icon={<Home className="h-5 w-5 shrink-0" />}
              label="Home"
              isActive={currentView === "home"}
              onClick={() => {
                setSelectedBook(null);
                setCurrentView("home");
              }}
            />
            <MobileTab
              icon={<Compass className="h-5 w-5 shrink-0" />}
              label="Browse"
              isActive={currentView === "browse"}
              onClick={() => {
                setSelectedBook(null);
                setCurrentView("browse");
              }}
            />
            <MobileTab
              icon={<ShoppingCart className="h-5 w-5 shrink-0" />}
              label="Cart"
              isActive={currentView === "cart"}
              onClick={() => setCurrentView("cart")}
            />
            <MobileTab
              icon={<Package className="h-5 w-5 shrink-0" />}
              label="Orders"
              isActive={currentView === "orders"}
              onClick={() => setCurrentView("orders")}
            />
          </>
        )}
      </nav>
    </div>
  );
}

function MobileTab({
  icon,
  label,
  isActive,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex h-full w-16 cursor-pointer flex-col items-center justify-center gap-0.5 transition-all ${
        isActive
          ? "border-t-2 border-blue-900 text-blue-900"
          : "text-gray-400 hover:text-gray-600"
      }`}
    >
      {icon}
      <span className="text-[9px] font-black uppercase tracking-wider">
        {label}
      </span>
    </button>
  );
}
