import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { Routes, Route, NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import "./App.css";

// ============================================================================
// ERROR BOUNDARY — catches render errors instead of blank screen
// ============================================================================
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

<<<<<<< Updated upstream
function App() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetch foods from backend
  useEffect(() => {
    fetch("https://lakeside-cafe-backend.onrender.com/api/foods")
      .then((res) => res.json())
      .then((data) => setFoods(data))
      .catch((error) => console.log(error));
  }, []);

  // Add To Cart
  const addToCart = (food) => {
    const existingItem = cart.find((item) => item.id === food.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
=======
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: 40, textAlign: "center", background: "#FBE9E7", color: "#B71C1C",
          minHeight: "60vh", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
        }}>
          <h2>Something went wrong</h2>
          <p>{this.state.error?.message || "Unknown error"}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}
            style={{ background: "#D92D20", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "8px", cursor: "pointer", marginTop: "16px" }}>
            Try Again
          </button>
        </div>
>>>>>>> Stashed changes
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// STATE ARCHITECTURE
// storeConfig   -> Restaurant branding, open/closed status, about text, gallery, video
// menuItems     -> Admin-managed dish catalog (empty by default)
// cart          -> Line items with qty, notes, image
// tables        -> Dine-in table map T-01..T-12
// orderApiService -> Isolated async submitOrder function
// ---------------------------------------------------------------

const DEFAULT_GALLERY = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=700&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=700&auto=format&fit=crop",
];

const INITIAL_CONFIG = {
  restaurantName: "Krantic",
  logoUrl: null,
  tagline: "Fusion of taste and comfort.",
  isOpen: true,
  aboutText: "Welcome to Krantic, where culinary excellence meets warm hospitality in every dish we serve. Crafted with fresh, locally sourced ingredients, our kitchen invites you to experience bold flavors in a cozy dining space.",
  gallery: DEFAULT_GALLERY,
  galleryCustomized: false,
  homepageVideoUrl: "https://www.pexels.com/download/video/3196094/",
  heroImageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=85&w=900&auto=format&fit=crop",
  showcasePosterUrl: "https://images.pexels.com/videos/3196094/free-video-3196094.jpg?auto=compress&cs=tinysrgb&w=1400",
  aboutImageUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=85&w=800&auto=format&fit=crop",
};

const FALLBACK_DISH_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop";

<<<<<<< Updated upstream
    try {
      const response = await fetch(
        "https://lakeside-cafe-backend.onrender.com/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(orderData)
        }
      );
=======
const INITIAL_MENU = [];
>>>>>>> Stashed changes

const INITIAL_TABLES = [
  { number: "T-01", seats: 2, status: "available" },
  { number: "T-02", seats: 4, status: "available" },
  { number: "T-03", seats: 4, status: "available" },
  { number: "T-04", seats: 6, status: "available" },
  { number: "T-05", seats: 2, status: "available" },
  { number: "T-06", seats: 4, status: "available" },
  { number: "T-07", seats: 6, status: "available" },
  { number: "T-08", seats: 4, status: "available" },
  { number: "T-09", seats: 2, status: "available" },
  { number: "T-10", seats: 4, status: "available" },
  { number: "T-11", seats: 6, status: "available" },
  { number: "T-12", seats: 4, status: "available" },
];

const INITIAL_COUPONS = [
  {
    id: "coupon-festive20",
    code: "FESTIVE20",
    discount: 20,
    type: "percent",
    label: "Festive 20% Off",
    startDate: "",
    endDate: "",
    isActive: true,
  },
  {
    id: "coupon-dine10",
    code: "DINE10",
    discount: 10,
    type: "percent",
    label: "Dine-In 10% Off",
    startDate: "",
    endDate: "",
    isActive: true,
  },
];

const getTodayDateStr = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const ICON_PATHS = {
  cart: (
    <>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  utensils: (
    <>
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </>
  ),
  bag: (
    <>
      <path d="M6 7h12l1 13H5L6 7Z" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2" />
    </>
  ),
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </>
  ),
  flame: (
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  ),
  chef: (
    <>
      <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
      <line x1="6" y1="17" x2="18" y2="17" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  orders: (
    <>
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
      <path d="M8 7h8" />
      <path d="M8 11h8" />
      <path d="M8 15h5" />
    </>
  ),
  tables: (
    <>
      <rect x="3" y="5" width="18" height="4" rx="1" />
      <path d="M6 9v10" />
      <path d="M18 9v10" />
      <path d="M12 9v10" />
    </>
  ),
  coupons: (
    <>
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M9 12h6" />
    </>
  ),
  settings: (
    <>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </>
  ),
  arrowLeft: (
    <>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </>
  ),
  trash: (
    <>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </>
  ),
  gallery: (
    <>
      <rect x="2" y="4" width="16" height="16" rx="2" />
      <path d="M6 2h12a2 2 0 0 1 2 2v12" />
      <circle cx="8" cy="10" r="1.5" />
      <path d="M18 14l-4-4-6 6" />
    </>
  ),
  store: (
    <>
      <path d="M3 9l1.5-4.5A2 2 0 0 1 6.4 3h11.2a2 2 0 0 1 1.9 1.5L21 9" />
      <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" />
      <path d="M9 21V13h6v8" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </>
  ),
  refresh: (
    <>
      <path d="M21.5 2v6h-6" />
      <path d="M2.5 22v-6h6" />
      <path d="M2.78 12.05A10 10 0 0 1 21.5 8" />
      <path d="M21.22 11.95A10 10 0 0 1 2.5 16" />
    </>
  ),
  plus: (
    <>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </>
  ),
  check: (
    <polyline points="20 6 9 17 4 12" />
  ),
  eye: (
    <>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

function AppIcon({ name, size = 18, className = "" }) {
  return (
    <svg
      className={`app-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

const getCouponStatus = (coupon, todayStr = getTodayDateStr()) => {
  if (coupon.isActive === false) return "disabled";
  if (coupon.startDate && todayStr < coupon.startDate) return "scheduled";
  if (coupon.endDate && todayStr > coupon.endDate) return "expired";
  return "active";
};

const getYouTubeEmbedUrl = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0` : null;
};

const API = "http://localhost:5000";

// ============================================================================
// HELPERS
// ============================================================================

const getGreeting = (hour) => {
  if (hour >= 5 && hour < 12) return "Good Morning";
  if (hour >= 12 && hour < 17) return "Good Afternoon";
  if (hour >= 17 && hour < 21) return "Good Evening";
  return "Good Night";
};
const formatMoney = (n) => `₹${n}`;
const isAdminPath = (path) => path === "/admin" || path.startsWith("/admin/");

// ============================================================================
// SHARED COMPONENTS
// ============================================================================

function Header({ config, onCartToggle, cartCount, isOpen }) {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <div className="nav-container">
        <Link className="logo" to="/">
          {config.restaurantName}
        </Link>
        <nav className="main-nav" aria-label="Primary">
          <Link className={location.pathname === "/" ? "nav-item active" : "nav-item"} to="/">
            Home
          </Link>
          <button type="button" className="nav-item nav-btn" onClick={() => scrollToSection("about")}>
            About us
          </button>
          <Link className={location.pathname === "/menu" ? "nav-item active" : "nav-item"} to="/menu">
            Menu
          </Link>
          <button type="button" className="nav-item nav-btn" onClick={() => scrollToSection("gallery")}>
            Gallery
          </button>
          <Link className={location.pathname === "/testimonials" ? "nav-item active" : "nav-item"} to="/testimonials">
            Testimonials
          </Link>
        </nav>
        <div className="header-right">
          <span className={`store-status-pill ${isOpen ? "open" : "closed"}`}>
            <span className="status-dot" />
            {isOpen ? "Open Now" : "Closed"}
          </span>
          <button className="cart-trigger" onClick={onCartToggle} title="Cart" aria-label={`Open cart (${cartCount} items)`}>
            <AppIcon name="cart" size={19} />
            <span className="cart-badge" id="cart-badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

// ============================================================================
// CUSTOMER COMPONENTS
// ============================================================================

function Hero({ config, greeting }) {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            <span>{greeting ? `${greeting} • ` : ""}Dine-In Kitchen &amp; Café</span>
          </div>
          <h1 className="hero-title">{config.tagline}</h1>
          <p className="hero-subtitle">
            Fresh ingredients, bold flavors, and a warm welcome. Browse our chef-crafted menu,
            customize your order, and enjoy seamless table service.
          </p>
          <div className="hero-cta-row">
            <button className="btn-book-table" onClick={() => navigate("/menu")}>
              <svg className="book-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 10h16M6 10v7m12-7v7M3 17h18M8 7h8M10 4h4" />
                <circle cx="12" cy="6" r="1.5" />
              </svg>
              Explore Menu
            </button>
            <button
              className="btn-hero-secondary"
              type="button"
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            >
              Our Story
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>Fresh</strong>
              <span>Daily Sourced</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>Table</strong>
              <span>Direct Ordering</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>12</strong>
              <span>Cozy Tables</span>
            </div>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-photo-main">
            <img
              src={config.heroImageUrl || INITIAL_CONFIG.heroImageUrl}
              alt=""
            />
            <div className="hero-floating-card">
              <span className="floating-badge">Chef&apos;s Special</span>
              <strong>Prepared Fresh to Order</strong>
              <p>Order directly from your table</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FoodShowcase({ config }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const videoSrc = config?.homepageVideoUrl?.trim() || INITIAL_CONFIG.homepageVideoUrl;
  const posterSrc = config?.showcasePosterUrl?.trim() || INITIAL_CONFIG.showcasePosterUrl;
  const youtubeEmbedUrl = getYouTubeEmbedUrl(videoSrc);

  useEffect(() => {
    setIsPlaying(false);
    setVideoError(false);
  }, [videoSrc]);

  const playVideo = async () => {
    if (youtubeEmbedUrl) {
      setIsPlaying(true);
      return;
    }
    try {
      setVideoError(false);
      await videoRef.current?.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setVideoError(true);
    }
  };

  return (
    <section className="food-showcase" aria-label="Freshly prepared food">
      <div className="showcase-video-frame">
        {youtubeEmbedUrl ? (
          isPlaying ? (
            <iframe
              className="showcase-video"
              src={youtubeEmbedUrl}
              title="Food preparation video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              style={{ border: 0 }}
            />
          ) : (
            <img className="showcase-video" src={posterSrc} alt="Food preparation preview" />
          )
        ) : (
          <video
            key={videoSrc}
            ref={videoRef}
            className="showcase-video"
            src={videoSrc}
            poster={posterSrc}
            muted
            playsInline
            preload="metadata"
            controls={isPlaying}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onError={() => {
              setIsPlaying(false);
              setVideoError(true);
            }}
            aria-label="Food preparation video"
          />
        )}
        {!isPlaying && (
          <div className="showcase-overlay">
            <button className="showcase-play" onClick={playVideo} aria-label="Play food preparation video">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </button>
            <span className="showcase-caption">
              {videoError ? "Unable to load video URL" : "Watch Our Kitchen in Action"}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

function AboutSection({ config }) {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-text">
          <span className="about-badge">OUR STORY</span>
          <h2 className="about-heading">Crafted with care for unforgettable dining</h2>
          <p className="about-desc">{config.aboutText}</p>
          <div className="about-highlights">
            <div className="about-highlight-item">
              <span className="highlight-icon" aria-hidden="true"><AppIcon name="leaf" size={20} /></span>
              <div>
                <strong>Fresh Ingredients</strong>
                <p>Locally sourced produce &amp; herbs</p>
              </div>
            </div>
            <div className="about-highlight-item">
              <span className="highlight-icon" aria-hidden="true"><AppIcon name="chef" size={20} /></span>
              <div>
                <strong>Chef-Crafted</strong>
                <p>Balanced recipes made to order</p>
              </div>
            </div>
            <div className="about-highlight-item">
              <span className="highlight-icon" aria-hidden="true"><AppIcon name="utensils" size={20} /></span>
              <div>
                <strong>Table Service</strong>
                <p>Fast token-based dine-in flow</p>
              </div>
            </div>
          </div>
        </div>
        <div className="about-image-wrap">
          <img
            className="about-image"
            src={config.aboutImageUrl || INITIAL_CONFIG.aboutImageUrl}
            alt="Freshly plated signature dish"
          />
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const navigate = useNavigate();
  const steps = [
    { num: "01", title: "Browse the Menu", desc: "Explore starters, mains, beverages, and desserts with veg & non-veg filters." },
    { num: "02", title: "Customize Your Cart", desc: "Adjust quantities, add kitchen instructions, and apply available dine-in coupons." },
    { num: "03", title: "Pick Your Table", desc: "Select your table number and receive an instant order token for your meal." },
  ];

  return (
    <section className="how-it-works">
      <div className="container">
        <div className="section-header-center">
          <span className="about-badge">SEAMLESS DINE-IN</span>
          <h2 className="section-title-lg">Order in Three Simple Steps</h2>
        </div>
        <div className="steps-grid">
          {steps.map((s) => (
            <div className="step-card" key={s.num}>
              <span className="step-num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="steps-cta">
          <button className="btn-book-table" onClick={() => navigate("/menu")}>
            Start Ordering
          </button>
        </div>
      </div>
    </section>
  );
}

function GallerySection({ config }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const images = Array.isArray(config.gallery) ? config.gallery : [];

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-header">
        <span className="about-badge">AMBIANCE</span>
        <h2 className="gallery-heading">Our Gallery</h2>
        <p className="gallery-desc">A glimpse of our kitchen, signature plates, and cozy dining space</p>
      </div>
      {images.length === 0 ? (
        <p className="gallery-empty">No photos in the gallery yet.</p>
      ) : (
        <div className="gallery-grid">
          {images.map((img, i) => (
            <button
              className="gallery-item"
              key={`${img}-${i}`}
              onClick={() => setSelectedImage(img)}
              aria-label={`Open gallery image ${i + 1}`}
            >
              <img
                src={img}
                alt={`Gallery ${i + 1}`}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  const btn = event.currentTarget.closest("button");
                  if (btn) {
                    btn.disabled = true;
                    btn.title = "Image unavailable.";
                  }
                }}
              />
            </button>
          ))}
        </div>
      )}
      {selectedImage && (
        <div className="gallery-lightbox" role="presentation" onClick={() => setSelectedImage(null)}>
          <button className="gallery-lightbox-close" onClick={() => setSelectedImage(null)} aria-label="Close image">×</button>
          <img
            src={selectedImage}
            alt="Selected gallery view"
            onClick={(event) => event.stopPropagation()}
            onError={() => setSelectedImage(null)}
          />
        </div>
      )}
    </section>
  );
}

function Footer({ config }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">{config.restaurantName}</div>
          <p className="footer-tagline">{config.tagline}</p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/testimonials">Testimonials</Link>
        </div>
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} {config.restaurantName}. Dine-in ordering system.
        </div>
      </div>
    </footer>
  );
}

function DishCard({ item, cartQty, onAdd, onQtyChange }) {
  const [imgSrc, setImgSrc] = useState(item.imageUrl || FALLBACK_DISH_IMAGE);
  const vegType = (item.vegOrNonVeg || item.vegornonveg || "veg").toLowerCase();

  useEffect(() => {
    setImgSrc(item.imageUrl || FALLBACK_DISH_IMAGE);
  }, [item.imageUrl]);

  return (
    <article className="dish-card">
      <div className="dish-image-wrap">
        <img
          className="dish-image"
          src={imgSrc}
          alt={item.name}
          loading="lazy"
          onError={() => {
            if (imgSrc !== FALLBACK_DISH_IMAGE) setImgSrc(FALLBACK_DISH_IMAGE);
          }}
        />
        <div className="dish-card-overlay">
          <div className="dish-badges-left">
            {item.isBestseller && <span className="badge bestseller">Bestseller</span>}
            {!item.isAvailable && <span className="badge unavailable">Unavailable</span>}
          </div>
          <span className="card-price">₹{item.price}</span>
        </div>
      </div>
      <div className="dish-info">
        <div className="dish-info-row">
          <h3 className="dish-name">{item.name}</h3>
          <span className="dish-category">{item.category}</span>
        </div>
        {item.description && <p className="dish-description">{item.description}</p>}
        <div className="dish-meta">
          <span className={`tag tag-${vegType === "non-veg" ? "non-veg" : "veg"}`}>
            {vegType === "non-veg" ? "Non-Veg" : "Veg"}
          </span>
        </div>
      </div>
      <div className="dish-actions">
        {!item.isAvailable ? (
          <button className="btn-add disabled" disabled>Sold Out</button>
        ) : cartQty === 0 ? (
          <button className="btn-add quick-add" onClick={() => onAdd(item)}>
            <span className="add-icon">+</span>
            <span className="add-text">Add to Cart</span>
          </button>
        ) : (
          <div className="dish-qty-bar">
            <button className="btn-qty" onClick={() => onQtyChange(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}>−</button>
            <span className="qty">{cartQty}</span>
            <button className="btn-qty" onClick={() => onQtyChange(item.id, 1)} aria-label={`Increase ${item.name} quantity`}>+</button>
          </div>
        )}
      </div>
    </article>
  );
}

// ============================================================================
// CART & ORDER COMPONENTS (unchanged logic, new styling)
// ============================================================================

function CartItem({ item, onQtyChange, onRemove, onNoteChange }) {
  const [note, setNote] = useState(item.notes || "");

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.imageUrl || FALLBACK_DISH_IMAGE} alt={item.name} />
      </div>
      <div className="cart-item-info">
        <div className="cart-item-header">
          <h4 className="cart-item-name">{item.name}</h4>
          <span className="cart-item-line-price">₹{item.price * item.quantity}</span>
        </div>
        <p className="cart-item-price">₹{item.price} each</p>
        <div className="cart-item-notes">
          <label>Kitchen Instructions</label>
          <textarea
            value={note}
            onChange={(e) => { setNote(e.target.value); onNoteChange(item.id, e.target.value); }}
            rows={2}
            placeholder="e.g. Extra cheese, no onions"
          />
        </div>
      </div>
      <div className="cart-item-controls">
        <button className="btn-qty" onClick={() => onQtyChange(item.id, -1)}>−</button>
        <span className="qty">{item.quantity}</span>
        <button className="btn-qty" onClick={() => onQtyChange(item.id, 1)}>+</button>
        <button className="btn-remove" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  );
}

<<<<<<< Updated upstream
=======
function CouponEngine({ coupons, appliedCoupon, couponInput, setCouponInput, onApply, onRemove }) {
  const [couponError, setCouponError] = useState("");
  const todayStr = getTodayDateStr();
  const activeCoupons = coupons.filter((c) => getCouponStatus(c, todayStr) === "active");

  const handleApply = () => {
    setCouponError("");
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError("Enter a coupon code.");
      return;
    }
    const found = coupons.find((c) => c.code.toUpperCase() === code);
    if (!found) {
      setCouponError("Invalid coupon code.");
      return;
    }
    const status = getCouponStatus(found, todayStr);
    if (status === "disabled") {
      setCouponError("This coupon is currently disabled.");
      return;
    }
    if (status === "scheduled") {
      setCouponError(`This coupon starts on ${found.startDate}.`);
      return;
    }
    if (status === "expired") {
      setCouponError(`This coupon expired on ${found.endDate}.`);
      return;
    }
    onApply(found);
  };

  return (
    <section className="coupon-section">
      <h3 className="section-title">Coupon Code</h3>
      {appliedCoupon ? (
        <div className="coupon-applied">
          <span className="coupon-tag">{appliedCoupon.code}</span>
          <span className="coupon-savings">
            {appliedCoupon.type === "percent" ? `${appliedCoupon.discount}% off` : `−${formatMoney(appliedCoupon.discount)}`}
          </span>
          <button className="btn-remove" onClick={() => { setCouponError(""); onRemove(); }}>Remove</button>
        </div>
      ) : (
        <div className="coupon-input-row">
          <input
            type="text"
            value={couponInput}
            onChange={(e) => { setCouponInput(e.target.value); if (couponError) setCouponError(""); }}
            placeholder="Enter coupon code"
            className="coupon-input"
          />
          <button className="btn-apply" onClick={handleApply}>Apply</button>
        </div>
      )}
      {couponError && <p className="coupon-error">{couponError}</p>}
      {activeCoupons.length > 0 && (
        <div className="coupon-pills">
          {activeCoupons.map((c) => (
            <button
              key={c.id || c.code}
              className="coupon-pill"
              onClick={() => { setCouponError(""); setCouponInput(c.code); onApply(c); }}
            >
              {c.code} • {c.label || (c.type === "percent" ? `${c.discount}% Off` : `₹${c.discount} Off`)}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

function TableSelector({ tables, selectedTable, onSelect }) {
  return (
    <section className="table-section">
      <h3 className="section-title">Select Table</h3>
      <div className="table-grid">
        {tables.map((t) => {
          const isSelected = selectedTable?.number === t.number;
          const isOccupied = t.status === "occupied";
          return (
            <button
              key={t.number}
              className={`table-btn ${isSelected ? "selected" : ""} ${isOccupied ? "occupied" : ""}`}
              onClick={isOccupied ? undefined : () => onSelect(t)}
              disabled={isOccupied}
              title={`${t.number} • ${t.seats} seats • ${t.status}`}
            >
              <div className="table-number">{t.number}</div>
              <div className="table-seats">{t.seats} seats</div>
              <span className={`table-status ${t.status}`}>{t.status}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function CartDialog({
  isOpen,
  onClose,
  cart,
  subtotal,
  discount,
  total,
  coupons,
  appliedCoupon,
  couponInput,
  setCouponInput,
  orderType,
  onOrderTypeChange,
  tables,
  selectedTable,
  onSelectTable,
  onQtyChange,
  onRemove,
  onNoteChange,
  onApplyCoupon,
  onRemoveCoupon,
  onSubmitOrder,
  isSubmitting,
}) {
  if (!isOpen) return null;

  const isMobile = window.innerWidth < 768;
  const isTakeaway = orderType === "takeaway";
  const canPlaceOrder = cart.length > 0 && !isSubmitting && (isTakeaway || Boolean(selectedTable));

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div
        className={`cart-sheet ${isMobile ? "sheet-bottom" : "sheet-center"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-header">
          <h2>Your Order</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="sheet-body">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
              <p className="muted">Add items from the menu to get started</p>
            </div>
          ) : (
            <>
              <section className="order-type-section" aria-label="Order type">
                <h3 className="section-title">Order Type</h3>
                <div className="order-type-toggle">
                  <button
                    type="button"
                    className={`order-type-btn ${orderType === "dine_in" ? "active" : ""}`}
                    onClick={() => onOrderTypeChange("dine_in")}
                  >
                    <AppIcon name="utensils" size={16} />
                    <span>Dine-In</span>
                  </button>
                  <button
                    type="button"
                    className={`order-type-btn ${orderType === "takeaway" ? "active" : ""}`}
                    onClick={() => onOrderTypeChange("takeaway")}
                  >
                    <AppIcon name="bag" size={16} />
                    <span>Takeaway</span>
                  </button>
                </div>
              </section>

              <div className="cart-items-list">
                {cart.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onQtyChange={onQtyChange}
                    onRemove={onRemove}
                    onNoteChange={onNoteChange}
                  />
                ))}
              </div>

              <CouponEngine
                coupons={coupons}
                appliedCoupon={appliedCoupon}
                couponInput={couponInput}
                setCouponInput={setCouponInput}
                onApply={onApplyCoupon}
                onRemove={onRemoveCoupon}
              />

              {isTakeaway ? (
                <div className="takeaway-notice">
                  <span className="takeaway-icon" aria-hidden="true"><AppIcon name="bag" size={20} /></span>
                  <div>
                    <strong>Counter Pickup</strong>
                    <p>No table selection needed. We&apos;ll call your token number when your takeaway order is packed.</p>
                  </div>
                </div>
              ) : (
                <TableSelector
                  tables={tables}
                  selectedTable={selectedTable}
                  onSelect={onSelectTable}
                />
              )}

              <div className="order-summary">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatMoney(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="summary-row discount-row">
                    <span>Discount</span>
                    <span>-{formatMoney(discount)}</span>
                  </div>
                )}
                <div className="summary-row total">
                  <span>Total</span>
                  <span>{formatMoney(total)}</span>
                </div>
              </div>

              <button
                className="btn-place-order"
                onClick={onSubmitOrder}
                disabled={!canPlaceOrder}
              >
                {isSubmitting
                  ? "Placing Order…"
                  : isTakeaway
                  ? "Place Takeaway Order"
                  : selectedTable
                  ? `Place Order • Table ${selectedTable.number}`
                  : "Select a Table to Order"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// eslint-disable-next-line no-unused-vars
function OrderTokenPass({ config, token, orderType, table, items, discount, onReset }) {
  const isTakeaway = orderType === "takeaway";

  return (
    <div className="token-overlay">
      <div className="token-card">
        <div className="token-header">
          <div className="brand-mini">
            {config.logoUrl ? (
              <img src={config.logoUrl} alt={config.restaurantName} />
            ) : (
              <div className="brand-monogram">{config.restaurantName.charAt(0)}</div>
            )}
            <div className="brand-name-mini">{config.restaurantName}</div>
          </div>
          <span className="status-open">Order Confirmed</span>
        </div>

        <div className="token-body">
          <h1 className="token-number">#{token}</h1>
          <p className="token-subtitle">
            {isTakeaway ? "Your Takeaway Order Token" : "Your Dine-In Order Token"}
          </p>

          <div className="token-info">
            <div className="info-row">
              <span className="info-label">Order Type</span>
              <span className="info-value">{isTakeaway ? "Takeaway" : "Dine-In"}</span>
            </div>
            <div className="info-row">
              <span className="info-label">{isTakeaway ? "Pickup" : "Table"}</span>
              <span className="info-value">{isTakeaway ? "Counter Pickup" : table}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Token</span>
              <span className="info-value">#{token}</span>
            </div>
            {discount > 0 && (
              <div className="info-row">
                <span className="info-label">Discount</span>
                <span className="info-value">−{formatMoney(discount)}</span>
              </div>
            )}
          </div>

          <div className="token-items">
            <h3 className="section-title">Your Order</h3>
            <div className="token-item-list">
              {items.map((item) => (
                <div className="token-item" key={item.id}>
                  <span className="token-item-name">{item.name}</span>
                  <span className="token-item-qty">x{item.quantity}</span>
                  <span className="token-item-price">{formatMoney(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button className="btn-new-order" onClick={onReset}>
          Start New Order
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// TESTIMONIALS COMPONENT
// ============================================================================

function Testimonials() {
  const [reviews, setReviews] = useState([
    {
      name: "Sarah J.",
      rating: 5,
      text: "Amazing food and great service. Will definitely come back!",
      date: "Today",
    },
    {
      name: "Mike R.",
      rating: 4,
      text: "Love the ambiance and the food quality is top notch.",
      date: "Yesterday",
    },
  ]);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, text: "" });

  const addReview = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) return;
    setReviews([
      { ...newReview, date: "Just now" },
      ...reviews,
    ]);
    setNewReview({ name: "", rating: 5, text: "" });
  };

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <h2 className="section-heading">Customer Reviews</h2>
        <div className="testimonials-list">
          {reviews.map((r, i) => (
            <div className="testimonial-card" key={i}>
              <div className="review-header">
                <span className="reviewer-name">{r.name}</span>
                <span className="review-rating">{r.rating} ★</span>
                <span className="review-date">{r.date}</span>
              </div>
              <p className="review-text">"{r.text}"</p>
            </div>
          ))}
        </div>
        <div className="add-review-form">
          <h3 className="add-review-heading">Add Your Review</h3>
          <form onSubmit={addReview} className="review-form">
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" value={newReview.name} onChange={(e) => setNewReview({ ...newReview, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Your Rating</label>
              <div className="star-select">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star-btn ${star <= newReview.rating ? "active" : ""}`}
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Your Review</label>
              <textarea value={newReview.text} onChange={(e) => setNewReview({ ...newReview, text: e.target.value })} rows={3} required placeholder="Share your experience..." />
            </div>
            <button type="submit" className="btn-submit-review">Submit Review</button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// ADMIN COMPONENTS
// ============================================================================

const normalizeFood = (f) => ({
  ...f,
  imageUrl: f.image || null,
  isAvailable: f.available !== undefined ? f.available : true,
  vegOrNonVeg: f.vegOrNonVeg || f.vegornonveg || "veg",
  isBestseller: f.isBestseller !== undefined ? f.isBestseller : (f.isbestseller || false),
});

function AdminLayout({ children, onLogout, restaurantName }) {
  const navItems = [
    { path: "/admin", label: "Dashboard", icon: "dashboard" },
    { path: "/admin/dishes", label: "Dishes", icon: "utensils" },
    { path: "/admin/orders", label: "Orders", icon: "orders" },
    { path: "/admin/tables", label: "Tables", icon: "tables" },
    { path: "/admin/coupons", label: "Coupons", icon: "coupons" },
    { path: "/admin/settings", label: "Settings", icon: "settings" },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="brand-monogram">{(restaurantName || "K").charAt(0)}</div>
          <div className="brand-name">{restaurantName || "Admin"} Panel</div>
        </div>
        <nav className="admin-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}
            >
              <span className="nav-icon"><AppIcon name={item.icon} size={18} /></span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="admin-logout">
          <Link className="btn-storefront-link" to="/">
            <AppIcon name="store" size={16} />
            <span>View Storefront</span>
          </Link>
          <button className="btn-logout" onClick={onLogout}>
            <AppIcon name="logout" size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      localStorage.setItem("admin_token", data.token);
      onLogin(data.token);
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-brand">
          <div className="brand-monogram">K</div>
          <div className="brand-name">Admin Login</div>
        </div>
        <h2>Sign In</h2>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input type="text" placeholder="admin" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

function AdminDashboard({ token, config, tables }) {
  const [stats, setStats] = useState({ totalOrders: 0, totalRevenue: 0, pendingOrders: 0, takeawayOrders: 0 });

  useEffect(() => {
    fetch(`${API}/api/orders`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => res.json())
      .then((data) => {
        const orders = Array.isArray(data) ? data : [];
        const revenue = orders.reduce((s, o) => s + (o.total || 0), 0);
        const pending = orders.filter((o) => o.status === "pending").length;
        const takeaway = orders.filter((o) => o.order_type === "takeaway" || o.table_number === 0).length;
        setStats({ totalOrders: orders.length, totalRevenue: revenue, pendingOrders: pending, takeawayOrders: takeaway });
      })
      .catch(() => {});
  }, [token]);

  const availableTables = tables.filter((t) => t.status === "available").length;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="admin-note">Overview for {config.restaurantName} ({config.isOpen ? "Open" : "Closed"})</p>
        </div>
      </div>
      <div className="admin-stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.totalOrders}</div>
          <div className="stat-label">Total Orders ({stats.takeawayOrders} Takeaway)</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{formatMoney(stats.totalRevenue)}</div>
          <div className="stat-label">Total Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.pendingOrders}</div>
          <div className="stat-label">Pending Orders</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{availableTables}/{tables.length}</div>
          <div className="stat-label">Available Tables</div>
        </div>
      </div>
      <div className="admin-card">
        <h2>Quick Actions</h2>
        <div className="admin-quick-links">
          <Link className="quick-link-card" to="/admin/dishes">
            <span className="quick-link-icon"><AppIcon name="utensils" size={22} /></span>
            <div>
              <strong>Manage Dishes</strong>
              <p>Add, edit, or toggle availability</p>
            </div>
          </Link>
          <Link className="quick-link-card" to="/admin/orders">
            <span className="quick-link-icon"><AppIcon name="orders" size={22} /></span>
            <div>
              <strong>Live Orders</strong>
              <p>Track dine-in &amp; takeaway tokens</p>
            </div>
          </Link>
          <Link className="quick-link-card" to="/admin/tables">
            <span className="quick-link-icon"><AppIcon name="tables" size={22} /></span>
            <div>
              <strong>Manage Tables</strong>
              <p>Update table occupancy &amp; seating</p>
            </div>
          </Link>
          <Link className="quick-link-card" to="/admin/coupons">
            <span className="quick-link-icon"><AppIcon name="coupons" size={22} /></span>
            <div>
              <strong>Manage Coupons</strong>
              <p>Create &amp; schedule promo codes</p>
            </div>
          </Link>
          <Link className="quick-link-card" to="/admin/settings">
            <span className="quick-link-icon"><AppIcon name="settings" size={22} /></span>
            <div>
              <strong>Store Settings</strong>
              <p>Branding, gallery &amp; credentials</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

function AdminDishes({ token }) {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState({
    name: "", price: "", image: "", imageFile: null, category: "Main",
    description: "", available: true, vegOrNonVeg: "veg", isBestseller: false,
  });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/api/foods`)
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setFoods(list.map(normalizeFood));
      })
      .catch(() => setFoods([]));
  }, [token]);

  const handleInput = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file" && files && files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm((p) => ({ ...p, image: reader.result, imageFile: files[0] }));
      };
      reader.readAsDataURL(files[0]);
      return;
    }
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    const imageValue = form.image || null;
    const payload = {
      name: form.name,
      price: parseInt(form.price, 10),
      image: imageValue,
      category: form.category,
      description: form.description || null,
      available: form.available,
      vegOrNonVeg: form.vegOrNonVeg,
      isBestseller: form.isBestseller,
    };
    try {
      const res = editId
        ? await fetch(`${API}/api/foods/${editId}`, {
            method: "PUT", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify(payload),
          })
        : await fetch(`${API}/api/foods`, {
            method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify(payload),
          });
      if (!res.ok) { setError("Failed to save dish"); return; }
      setForm({
        name: "", price: "", image: "", imageFile: null, category: "Main",
        description: "", available: true, vegOrNonVeg: "veg", isBestseller: false,
      });
      setEditId(null);
      fetch(`${API}/api/foods`)
        .then((r) => r.json())
        .then((d) => setFoods((Array.isArray(d) ? d : []).map(normalizeFood)));
    } catch { setError("Failed to save dish"); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this dish?")) return;
    await fetch(`${API}/api/foods/${id}`, {
      method: "DELETE", headers: { Authorization: `Bearer ${token}` },
    });
    setFoods(foods.filter((f) => f.id !== id));
  };

  const handleEdit = (f) => {
    window.scrollTo(0, 0);
    setEditId(f.id);
    setForm({
      name: f.name, price: f.price, image: f.imageUrl || f.image || "",
      imageFile: null,
      category: f.category || "Main", description: f.description || "",
      available: f.available !== undefined ? f.available : true,
      vegOrNonVeg: f.vegOrNonVeg || f.vegornonveg || "veg",
      isBestseller: f.isBestseller !== undefined ? f.isBestseller : (f.isbestseller || false),
    });
  };

  return (
    <div className="admin-page">
      <h1 className="page-title">Dishes</h1>
      <div className="admin-card">
        <h2>{editId ? "Edit Dish" : "Add New Dish"}</h2>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSave} className="admin-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Dish Name</label>
              <input name="name" value={form.name} onChange={handleInput} required />
            </div>
            <div className="form-group">
              <label>Price (₹)</label>
              <input name="price" type="number" value={form.price} onChange={handleInput} required />
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input name="image" type="text" value={form.image} onChange={handleInput} placeholder="Paste image URL…" />
            </div>
            <div className="form-group">
              <label>Or Upload Image</label>
              <input type="file" name="imageFile" accept="image/*" onChange={handleInput} />
              {form.image && (
                <div style={{ marginTop: 8 }}>
                  <img src={form.image} alt="Preview" style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8 }} />
                </div>
              )}
            </div>
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleInput}>
                <option value="Main">Main</option>
                <option value="Beverage">Beverage</option>
                <option value="Starter">Starter</option>
                <option value="Dessert">Dessert</option>
              </select>
            </div>
            <div className="form-group">
              <label>Veg / Non-Veg</label>
              <div className="veg-toggle">
                <button
                  type="button"
                  className={`veg-toggle-btn ${form.vegOrNonVeg === "veg" ? "active" : ""}`}
                  onClick={() => setForm((p) => ({ ...p, vegOrNonVeg: "veg" }))}
                >
                  <AppIcon name="leaf" size={15} />
                  <span className="label">Veg</span>
                </button>
                <button
                  type="button"
                  className={`veg-toggle-btn ${form.vegOrNonVeg === "non-veg" ? "active" : ""}`}
                  onClick={() => setForm((p) => ({ ...p, vegOrNonVeg: "non-veg" }))}
                >
                  <AppIcon name="flame" size={15} />
                  <span className="label">Non-Veg</span>
                </button>
              </div>
            </div>
            <div className="form-group full">
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleInput} />
            </div>
            <div className="form-group">
              <label className="toggle-label">
                <input name="available" type="checkbox" checked={form.available} onChange={handleInput} />
                Available
              </label>
            </div>
            <div className="form-group">
              <label className="toggle-label">
                <input name="isBestseller" type="checkbox" checked={form.isBestseller} onChange={handleInput} />
                Bestseller
              </label>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => { setEditId(null); setForm({ name: "", price: "", image: "", imageFile: null, category: "Main", description: "", available: true, vegOrNonVeg: "veg", isBestseller: false }); }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">Save Dish</button>
          </div>
        </form>
      </div>

      <div className="admin-card mt">
        <h2>Current Menu</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Category</th><th>Price</th><th>Type</th><th>Available</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {foods.map((f) => (
                <tr key={f.id}>
                  <td>{f.name}</td>
                  <td>{f.category}</td>
                  <td>{formatMoney(f.price)}</td>
                  <td>{f.vegOrNonVeg || f.vegornonveg || "veg"}</td>
                  <td><span className={`badge ${f.available ? "status-open" : "status-closed"}`}>{f.available ? "Yes" : "No"}</span></td>
                  <td>
                    <button className="btn-sm" onClick={() => handleEdit(f)}>Edit</button>
                    <button className="btn-sm btn-danger" onClick={() => handleDelete(f.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {foods.length === 0 && <tr><td colSpan="6" className="empty-row">No dishes yet</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AdminOrders({ token }) {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  const fetchOrders = useCallback(() => {
    setLoading(true);
    fetch(`${API}/api/orders`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => res.json())
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, [token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (id, status) => {
    try {
      await fetch(`${API}/api/orders/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      });
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    } catch {
      // ignore transient error
    }
  };

  const filteredOrders = statusFilter === "all" ? orders : orders.filter((o) => o.status === statusFilter);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1 className="page-title">Orders</h1>
        <button type="button" className="btn-secondary" onClick={fetchOrders} disabled={loading}>
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>
      <div className="admin-filter-pills">
        {["all", "pending", "preparing", "ready", "served"].map((st) => (
          <button
            key={st}
            type="button"
            className={`pill ${statusFilter === st ? "active" : ""}`}
            onClick={() => setStatusFilter(st)}
          >
            {st.charAt(0).toUpperCase() + st.slice(1)}
          </button>
        ))}
      </div>
      <div className="admin-card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Token</th>
                <th>Type</th>
                <th>Table / Pickup</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((o) => {
                const isTakeaway = o.order_type === "takeaway" || o.table_number === 0;
                return (
                  <tr key={o.id}>
                    <td><strong>#{o.token_number}</strong></td>
                    <td>
                      <span className={`order-type-pill ${isTakeaway ? "takeaway" : "dine-in"}`}>
                        {isTakeaway ? "Takeaway" : "Dine-In"}
                      </span>
                    </td>
                    <td>{isTakeaway ? "Counter Pickup" : `Table ${o.table_number}`}</td>
                    <td>
                      {Array.isArray(o.items)
                        ? o.items.map((i) => `${i.name} x${i.quantity}${i.notes ? ` (${i.notes})` : ""}`).join(", ")
                        : ""}
                    </td>
                    <td><strong>{formatMoney(o.total)}</strong></td>
                    <td>
                      <select
                        className={`status-select status-${o.status}`}
                        value={o.status}
                        onChange={(e) => updateStatus(o.id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="preparing">Preparing</option>
                        <option value="ready">Ready</option>
                        <option value="served">Served</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
              {filteredOrders.length === 0 && (
                <tr><td colSpan="6" className="empty-row">No orders found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AdminTables({ tables, setTables }) {
  const [tableNumber, setTableNumber] = useState("");
  const [seats, setSeats] = useState("4");
  const [status, setStatus] = useState("available");
  const [error, setError] = useState("");

  const availableCount = tables.filter((t) => t.status === "available").length;
  const occupiedCount = tables.length - availableCount;
  const totalSeats = tables.reduce((sum, t) => sum + (Number(t.seats) || 0), 0);

  const handleAddTable = (e) => {
    e.preventDefault();
    setError("");
    const normalized = tableNumber.trim().toUpperCase();
    if (!normalized) {
      setError("Please enter a table number (e.g. T-13).");
      return;
    }
    if (tables.some((t) => t.number.toUpperCase() === normalized)) {
      setError(`Table ${normalized} already exists.`);
      return;
    }
    const parsedSeats = Math.max(1, parseInt(seats, 10) || 2);
    setTables((prev) => [...prev, { number: normalized, seats: parsedSeats, status }]);
    setTableNumber("");
    setSeats("4");
    setStatus("available");
  };

  const toggleTableStatus = (num) => {
    setTables((prev) =>
      prev.map((t) =>
        t.number === num
          ? { ...t, status: t.status === "available" ? "occupied" : "available" }
          : t
      )
    );
  };

  const updateTableSeats = (num, newSeats) => {
    const parsed = Math.max(1, parseInt(newSeats, 10) || 1);
    setTables((prev) => prev.map((t) => (t.number === num ? { ...t, seats: parsed } : t)));
  };

  const deleteTable = (num) => {
    if (!window.confirm(`Remove table ${num}?`)) return;
    setTables((prev) => prev.filter((t) => t.number !== num));
  };

  const markAllAvailable = () => {
    setTables((prev) => prev.map((t) => ({ ...t, status: "available" })));
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1 className="page-title">Tables</h1>
        <button type="button" className="btn-secondary" onClick={markAllAvailable}>
          Mark All Available
        </button>
      </div>

      <div className="admin-stats-grid">
        <div className="stat-card">
          <div className="stat-value">{tables.length}</div>
          <div className="stat-label">Total Tables</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{availableCount}</div>
          <div className="stat-label">Available</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{occupiedCount}</div>
          <div className="stat-label">Occupied</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalSeats}</div>
          <div className="stat-label">Total Seats</div>
        </div>
      </div>

      <div className="admin-card">
        <h2>Add New Table</h2>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleAddTable} className="admin-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Table Number</label>
              <input
                type="text"
                placeholder="e.g. T-13"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Seats</label>
              <input
                type="number"
                min="1"
                max="20"
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Initial Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">Add Table</button>
          </div>
        </form>
      </div>

      <div className="admin-card">
        <h2>Floor Map ({tables.length} Tables)</h2>
        <div className="admin-tables-grid">
          {tables.map((t) => (
            <div key={t.number} className={`admin-table-card ${t.status}`}>
              <div className="admin-table-top">
                <strong>{t.number}</strong>
                <span className={`table-status ${t.status}`}>{t.status}</span>
              </div>
              <div className="admin-table-seats">
                <label>
                  Seats:
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={t.seats}
                    onChange={(e) => updateTableSeats(t.number, e.target.value)}
                  />
                </label>
              </div>
              <div className="admin-table-actions">
                <button
                  type="button"
                  className="btn-sm"
                  onClick={() => toggleTableStatus(t.number)}
                >
                  {t.status === "available" ? "Mark Occupied" : "Mark Available"}
                </button>
                <button
                  type="button"
                  className="btn-sm btn-danger"
                  onClick={() => deleteTable(t.number)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminCoupons({ coupons, setCoupons }) {
  const emptyForm = {
    code: "",
    label: "",
    type: "percent",
    discount: "",
    startDate: "",
    endDate: "",
    isActive: true,
  };
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const todayStr = getTodayDateStr();

  const handleSave = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    const code = form.code.trim().toUpperCase();
    const discountVal = parseInt(form.discount, 10);

    if (!code) {
      setError("Coupon code is required.");
      return;
    }
    if (!Number.isFinite(discountVal) || discountVal <= 0) {
      setError("Discount must be a positive number.");
      return;
    }
    if (form.type === "percent" && discountVal > 100) {
      setError("Percentage discount cannot exceed 100%.");
      return;
    }
    if (form.startDate && form.endDate && form.endDate < form.startDate) {
      setError("End date cannot be earlier than start date.");
      return;
    }
    const duplicate = coupons.find((c) => c.code.toUpperCase() === code && c.id !== editId);
    if (duplicate) {
      setError(`Coupon code "${code}" already exists.`);
      return;
    }

    const label =
      form.label.trim() ||
      (form.type === "percent" ? `${discountVal}% Off` : `₹${discountVal} Off`);

    if (editId) {
      setCoupons((prev) =>
        prev.map((c) =>
          c.id === editId
            ? {
                ...c,
                code,
                label,
                type: form.type,
                discount: discountVal,
                startDate: form.startDate,
                endDate: form.endDate,
                isActive: form.isActive,
              }
            : c
        )
      );
      setMessage(`Coupon ${code} updated.`);
    } else {
      setCoupons((prev) => [
        ...prev,
        {
          id: `coupon-${Date.now()}`,
          code,
          label,
          type: form.type,
          discount: discountVal,
          startDate: form.startDate,
          endDate: form.endDate,
          isActive: form.isActive,
        },
      ]);
      setMessage(`Coupon ${code} created.`);
    }
    setForm(emptyForm);
    setEditId(null);
  };

  const handleEdit = (c) => {
    window.scrollTo(0, 0);
    setError("");
    setMessage("");
    setEditId(c.id);
    setForm({
      code: c.code,
      label: c.label || "",
      type: c.type || "percent",
      discount: String(c.discount),
      startDate: c.startDate || "",
      endDate: c.endDate || "",
      isActive: c.isActive !== false,
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this coupon?")) return;
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    if (editId === id) {
      setEditId(null);
      setForm(emptyForm);
    }
  };

  const toggleActive = (id) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: c.isActive === false } : c))
    );
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="page-title">Coupons</h1>
          <p className="admin-note">Create promotional codes and schedule start/end dates</p>
        </div>
      </div>

      <div className="admin-card">
        <h2>{editId ? "Edit Coupon" : "Create New Coupon"}</h2>
        {error && <div className="auth-error">{error}</div>}
        {message && <div className="admin-msg success">{message}</div>}
        <form onSubmit={handleSave} className="admin-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Coupon Code</label>
              <input
                type="text"
                placeholder="e.g. SAVE25"
                value={form.code}
                onChange={(e) => setForm((p) => ({ ...p, code: e.target.value.toUpperCase() }))}
                required
              />
            </div>
            <div className="form-group">
              <label>Display Label</label>
              <input
                type="text"
                placeholder="e.g. Weekend 25% Off"
                value={form.label}
                onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Discount Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
              >
                <option value="percent">Percentage (%)</option>
                <option value="flat">Flat Amount (₹)</option>
              </select>
            </div>
            <div className="form-group">
              <label>{form.type === "percent" ? "Discount (%)" : "Discount (₹)"}</label>
              <input
                type="number"
                min="1"
                max={form.type === "percent" ? "100" : undefined}
                placeholder={form.type === "percent" ? "20" : "100"}
                value={form.discount}
                onChange={(e) => setForm((p) => ({ ...p, discount: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label>Start Date (optional)</label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>End Date (optional)</label>
              <input
                type="date"
                value={form.endDate}
                min={form.startDate || undefined}
                onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
                />
                Coupon Enabled
              </label>
            </div>
          </div>
          <div className="form-actions">
            {editId && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setEditId(null);
                  setForm(emptyForm);
                  setError("");
                }}
              >
                Cancel Edit
              </button>
            )}
            <button type="submit" className="btn-primary">
              {editId ? "Update Coupon" : "Create Coupon"}
            </button>
          </div>
        </form>
      </div>

      <div className="admin-card">
        <h2>All Coupons ({coupons.length})</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Discount</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => {
                const status = getCouponStatus(c, todayStr);
                return (
                  <tr key={c.id}>
                    <td>
                      <strong>{c.code}</strong>
                      {c.label && <div className="admin-note">{c.label}</div>}
                    </td>
                    <td>{c.type === "percent" ? `${c.discount}%` : formatMoney(c.discount)}</td>
                    <td>{c.startDate || "Immediate"}</td>
                    <td>{c.endDate || "No expiry"}</td>
                    <td>
                      <span className={`coupon-status-badge status-${status}`}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions-row">
                        <button type="button" className="btn-sm" onClick={() => toggleActive(c.id)}>
                          {c.isActive === false ? "Enable" : "Disable"}
                        </button>
                        <button type="button" className="btn-sm" onClick={() => handleEdit(c)}>
                          Edit
                        </button>
                        <button type="button" className="btn-sm btn-danger" onClick={() => handleDelete(c.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {coupons.length === 0 && (
                <tr><td colSpan="6" className="empty-row">No coupons created yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const compressImageFile = (file, maxDimension = 1400) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error(`${file.name} is not a supported image`));
      image.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
function AdminSettings({ token, config, setConfig }) {
  const [activeTab, setActiveTab] = useState("store");
  const [storeForm, setStoreForm] = useState({
    restaurantName: config.restaurantName || "",
    tagline: config.tagline || "",
    aboutText: config.aboutText || "",
    isOpen: config.isOpen !== false,
  });
  const [mediaForm, setMediaForm] = useState({
    heroImageUrl: config.heroImageUrl || INITIAL_CONFIG.heroImageUrl,
    showcasePosterUrl: config.showcasePosterUrl || INITIAL_CONFIG.showcasePosterUrl,
    aboutImageUrl: config.aboutImageUrl || INITIAL_CONFIG.aboutImageUrl,
    homepageVideoUrl: config.homepageVideoUrl || INITIAL_CONFIG.homepageVideoUrl,
  });

  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [configMsg, setConfigMsg] = useState(null);
  const [mediaMsg, setMediaMsg] = useState(null);
  const [galleryMsg, setGalleryMsg] = useState(null);
  const [credMsg, setCredMsg] = useState(null);

  const tabs = [
    { key: "store", label: "Store", icon: "store" },
    { key: "media", label: "Media", icon: "image" },
    { key: "gallery", label: "Gallery", icon: "image" },
    { key: "credentials", label: "Credentials", icon: "settings" },
  ];

  const updateConfig = (e) => {
    e.preventDefault();
    setConfig((prev) => ({
      ...prev,
      restaurantName: storeForm.restaurantName.trim() || INITIAL_CONFIG.restaurantName,
      tagline: storeForm.tagline,
      aboutText: storeForm.aboutText,
      isOpen: storeForm.isOpen,
    }));
    setConfigMsg({ type: "success", text: "Store configuration updated." });
  };

  const handleMediaImageUpload = async (field, file) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setMediaForm((prev) => ({ ...prev, [field]: dataUrl }));
      setMediaMsg({ type: "success", text: "Image loaded. Click Save Homepage Media to apply." });
    } catch (err) {
      setMediaMsg({ type: "error", text: err.message || "Could not load image." });
    }
  };

  const handleVideoFileUpload = (file) => {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setMediaMsg({ type: "error", text: "Video file is too large for browser storage (max 4 MB). Use a video URL instead." });
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => setMediaMsg({ type: "error", text: `Could not read ${file.name}` });
    reader.onload = () => {
      setMediaForm((prev) => ({ ...prev, homepageVideoUrl: reader.result }));
      setMediaMsg({ type: "success", text: "Video loaded. Click Save Homepage Media to apply." });
    };
    reader.readAsDataURL(file);
  };

  const saveMedia = (e) => {
    e.preventDefault();
    setConfig((prev) => ({
      ...prev,
      heroImageUrl: mediaForm.heroImageUrl.trim() || INITIAL_CONFIG.heroImageUrl,
      showcasePosterUrl: mediaForm.showcasePosterUrl.trim() || INITIAL_CONFIG.showcasePosterUrl,
      aboutImageUrl: mediaForm.aboutImageUrl.trim() || INITIAL_CONFIG.aboutImageUrl,
      homepageVideoUrl: mediaForm.homepageVideoUrl.trim() || INITIAL_CONFIG.homepageVideoUrl,
    }));
    setMediaMsg({ type: "success", text: "Homepage images and video updated." });
  };

  const updateGallery = async (e) => {
    e.preventDefault();
    const input = document.getElementById("gallery-files");
    const files = input.files;
    if (!files || files.length === 0) return;
    let newUrls;
    try {
      newUrls = await Promise.all(Array.from(files).map((file) => compressImageFile(file)));
    } catch (error) {
      setGalleryMsg({ type: "error", text: error.message || "Could not add gallery images" });
      return;
    }
    setConfig((prev) => ({
      ...prev,
      gallery: [...prev.gallery, ...newUrls],
      galleryCustomized: true,
    }));
    setGalleryMsg({ type: "success", text: "Gallery images added." });
    input.value = "";
  };

  const addGalleryByUrl = (e) => {
    e.preventDefault();
    const url = galleryUrlInput.trim();
    if (!url) return;
    setConfig((prev) => ({
      ...prev,
      gallery: [...prev.gallery, url],
      galleryCustomized: true,
    }));
    setGalleryUrlInput("");
    setGalleryMsg({ type: "success", text: "Gallery image link added." });
  };

  const removeGalleryImage = (index) => {
    setConfig((prev) => {
      const next = [...prev.gallery];
      next.splice(index, 1);
      return { ...prev, gallery: next, galleryCustomized: true };
    });
    setGalleryMsg({ type: "success", text: "Gallery image removed." });
  };

  const restoreDefaultGallery = () => {
    setConfig((prev) => ({
      ...prev,
      gallery: [...DEFAULT_GALLERY],
      galleryCustomized: true,
    }));
    setGalleryMsg({ type: "success", text: "Default gallery photos restored." });
  };

  const changeCredentials = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setCredMsg({ type: "error", text: "Passwords do not match." });
      return;
    }
    try {
      const res = await fetch(`${API}/api/auth/profile`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          ...(newUsername && { username: newUsername }),
          ...(newPassword && { password: newPassword }),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCredMsg({ type: "error", text: data.error || "Failed to update credentials." });
        return;
      }
      setCredMsg({ type: "success", text: "Credentials updated successfully." });
      setNewUsername("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setCredMsg({ type: "error", text: "Failed to update credentials." });
    }
  };

  const previewYoutube = getYouTubeEmbedUrl(mediaForm.homepageVideoUrl);

  const tabFields = {
    store: (
      <form onSubmit={updateConfig} className="admin-form tab-panel">
        <div className="form-grid">
          <div className="form-group">
            <label>Restaurant Name</label>
            <input
              type="text"
              value={storeForm.restaurantName}
              onChange={(e) => setStoreForm((p) => ({ ...p, restaurantName: e.target.value }))}
              required
            />
          </div>
          <div className="form-group">
            <label>Tagline</label>
            <input
              type="text"
              value={storeForm.tagline}
              onChange={(e) => setStoreForm((p) => ({ ...p, tagline: e.target.value }))}
            />
          </div>
          <div className="form-group full">
            <label>About Us Text</label>
            <textarea
              value={storeForm.aboutText}
              onChange={(e) => setStoreForm((p) => ({ ...p, aboutText: e.target.value }))}
              rows={3}
            />
          </div>
          <div className="form-group full">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={storeForm.isOpen}
                onChange={(e) => setStoreForm((p) => ({ ...p, isOpen: e.target.checked }))}
              />
              Store is Open
            </label>
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">Save Configuration</button>
        </div>
        {configMsg && <div className={`admin-msg ${configMsg.type}`}>{configMsg.text}</div>}
      </form>
    ),
    media: (
      <div className="tab-panel">
        <form onSubmit={saveMedia} className="admin-form">
          <div className="media-editor-grid">
            {[
              { key: "heroImageUrl", label: "Top Banner Photo", fallback: INITIAL_CONFIG.heroImageUrl },
              { key: "showcasePosterUrl", label: "Video Cover Photo", fallback: INITIAL_CONFIG.showcasePosterUrl },
              { key: "aboutImageUrl", label: "About Us Photo", fallback: INITIAL_CONFIG.aboutImageUrl },
            ].map((item) => (
              <div className="media-editor-card" key={item.key}>
                <div className="media-preview-box">
                  <img src={mediaForm[item.key] || item.fallback} alt={item.label} />
                </div>
                <div className="form-group">
                  <label>{item.label}</label>
                  <input
                    type="text"
                    value={mediaForm[item.key]}
                    onChange={(e) => setMediaForm((p) => ({ ...p, [item.key]: e.target.value }))}
                    placeholder="Paste photo link (https://...)"
                  />
                </div>
                <div className="media-upload-row">
                  <label className="btn-sm media-upload-btn">
                    Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => handleMediaImageUpload(item.key, e.target.files?.[0])}
                    />
                  </label>
                  <button
                    type="button"
                    className="btn-sm"
                    onClick={() => setMediaForm((p) => ({ ...p, [item.key]: item.fallback }))}
                  >
                    Reset
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="video-editor-box">
            <div className="form-grid">
              <div className="form-group full">
                <label>Kitchen Video Link (YouTube or direct video link)</label>
                <input
                  type="text"
                  value={mediaForm.homepageVideoUrl}
                  onChange={(e) => setMediaForm((p) => ({ ...p, homepageVideoUrl: e.target.value }))}
                  placeholder="Paste YouTube or video link (https://...)"
                />
              </div>
              <div className="form-group">
                <label>Or Upload Video File (max 4 MB)</label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => handleVideoFileUpload(e.target.files?.[0])}
                />
              </div>
              <div className="form-group" style={{ justifyContent: "flex-end" }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setMediaForm((p) => ({ ...p, homepageVideoUrl: INITIAL_CONFIG.homepageVideoUrl }))}
                >
                  Reset Video to Default
                </button>
              </div>
            </div>
            {mediaForm.homepageVideoUrl && (
              <div className="video-preview-wrap">
                {previewYoutube ? (
                  <iframe
                    src={previewYoutube.replace("autoplay=1", "autoplay=0")}
                    title="Homepage video preview"
                    allow="encrypted-media; picture-in-picture"
                    allowFullScreen
                    style={{ border: 0 }}
                  />
                ) : (
                  <video
                    key={mediaForm.homepageVideoUrl}
                    src={mediaForm.homepageVideoUrl}
                    poster={mediaForm.showcasePosterUrl}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                  />
                )}
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">Save Homepage Media</button>
          </div>
        </form>
        {mediaMsg && <div className={`admin-msg ${mediaMsg.type}`}>{mediaMsg.text}</div>}
      </div>
    ),
    gallery: (
      <div className="tab-panel">
        <div className="admin-card">
          <div className="admin-page-header">
            <h2 style={{ marginBottom: 0 }}>Add Gallery Photos</h2>
          </div>
          <form onSubmit={updateGallery} className="admin-form" style={{ marginTop: 16 }}>
            <div className="form-group full">
              <label>Upload Gallery Photos</label>
              <input id="gallery-files" type="file" accept="image/*" multiple />
            </div>
            <button type="submit" className="btn-primary">Add Photos</button>
          </form>
          <form onSubmit={addGalleryByUrl} className="admin-form" style={{ marginTop: 16 }}>
            <div className="form-group full">
              <label>Or Paste Photo Link</label>
              <input
                type="text"
                value={galleryUrlInput}
                onChange={(e) => setGalleryUrlInput(e.target.value)}
                placeholder="Paste photo link (https://...)"
              />
            </div>
            <button type="submit" className="btn-secondary">Add Link</button>
          </form>
          <div className="form-actions" style={{ marginTop: 16 }}>
            <button type="button" className="btn-secondary" onClick={restoreDefaultGallery}>
              Restore Default Photos
            </button>
          </div>
          {galleryMsg && <div className={`admin-msg ${galleryMsg.type}`}>{galleryMsg.text}</div>}
        </div>

        <div className="admin-page-header" style={{ margin: "32px 0 16px 0" }}>
          <div>
            <h2 style={{ marginBottom: 0 }}>Current Gallery Photos ({config.gallery.length})</h2>
          </div>
        </div>
        <div className="gallery-preview">
          {config.gallery.length === 0 ? (
            <p className="admin-note">No gallery photos right now. Upload photos above or restore the defaults.</p>
          ) : (
            <div className="gallery-images-grid">
              {config.gallery.map((img, i) => (
                <div className="gallery-preview-item" key={`${img}-${i}`}>
                  <img src={img} alt={`Gallery ${i + 1}`} onError={(event) => { event.currentTarget.style.opacity = "0.25"; }} />
                  <button type="button" className="btn-remove-gallery" onClick={() => removeGalleryImage(i)}>Remove</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    ),
    credentials: (
      <form onSubmit={changeCredentials} className="admin-form tab-panel">
        <div className="form-grid">
          <div className="form-group">
            <label>New Username</label>
            <input type="text" value={newUsername} onChange={(e) => setNewUsername(e.target.value)} />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">Update Credentials</button>
        </div>
        {credMsg && <div className={`admin-msg ${credMsg.type}`}>{credMsg.text}</div>}
      </form>
    ),
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="admin-note">Manage branding, media, gallery, and admin access.</p>
        </div>
      </div>

      <div className="admin-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`admin-tab ${activeTab === tab.key ? "active" : ""}`}
            onClick={() => setActiveTab(tab.key)}
          >
            <AppIcon name={tab.icon} size={16} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {tabFields[activeTab]}
    </div>
  );
}

// ============================================================================
// MAIN APP
// ============================================================================

function App() {
  const routerLocation = useLocation();
  const [storeConfig, setStoreConfig] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("store_config"));
      if (!saved) return INITIAL_CONFIG;
      const hasGalleryArray = Array.isArray(saved.gallery);
      const resolvedGallery =
        hasGalleryArray && (saved.galleryCustomized || saved.gallery.length > 0)
          ? saved.gallery
          : DEFAULT_GALLERY;
      return { ...INITIAL_CONFIG, ...saved, gallery: resolvedGallery };
    } catch {
      return INITIAL_CONFIG;
    }
  });
  const [tables, setTables] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("store_tables"));
      return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_TABLES;
    } catch {
      return INITIAL_TABLES;
    }
  });
  const [coupons, setCoupons] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("store_coupons"));
      return Array.isArray(saved) ? saved : INITIAL_COUPONS;
    } catch {
      return INITIAL_COUPONS;
    }
  });
  const [menuItems, setMenuItems] = useState(INITIAL_MENU);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [orderType, setOrderType] = useState("dine_in");
  const [selectedTable, setSelectedTable] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [tokenNumber, setTokenNumber] = useState(null);
  const [adminToken, setAdminToken] = useState(localStorage.getItem("admin_token") || null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dietaryFilter, setDietaryFilter] = useState("all");

  const [greeting, setGreetingText] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem("store_config", JSON.stringify(storeConfig));
    } catch (error) {
      console.warn("Could not save store configuration in this browser", error);
    }
  }, [storeConfig]);

  useEffect(() => {
    try {
      localStorage.setItem("store_tables", JSON.stringify(tables));
    } catch (error) {
      console.warn("Could not save tables in this browser", error);
    }
  }, [tables]);

  useEffect(() => {
    try {
      localStorage.setItem("store_coupons", JSON.stringify(coupons));
    } catch (error) {
      console.warn("Could not save coupons in this browser", error);
    }
  }, [coupons]);

  useEffect(() => {
    setGreetingText(getGreeting(new Date().getHours()));
  }, []);

  useEffect(() => {
    if (isAdminPath(routerLocation.pathname)) return;
    fetch(`${API}/api/foods`)
      .then((res) => res.json())
      .then((data) => {
        const foods = Array.isArray(data) ? data : [];
        setMenuItems(
          foods.map((f) => ({
            ...f,
            imageUrl: f.image || null,
            isAvailable: f.available !== undefined ? f.available : true,
            vegOrNonVeg: f.vegOrNonVeg || f.vegornonveg || "veg",
            isBestseller: f.isBestseller !== undefined ? f.isBestseller : (f.isbestseller || false),
          }))
        );
      })
      .catch((err) => console.log("Failed to fetch foods:", err));
  }, [routerLocation.pathname]);

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = appliedCoupon
    ? appliedCoupon.type === "percent"
      ? Math.floor((subtotal * appliedCoupon.discount) / 100)
      : appliedCoupon.discount
    : 0;
  const total = subtotal - discount;

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const menuCategories = useMemo(() => {
    const cats = new Set(menuItems.map((item) => item.category).filter(Boolean));
    return ["All", ...Array.from(cats)];
  }, [menuItems]);

  const filteredMenuItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) return false;
      const vegType = (item.vegOrNonVeg || item.vegornonveg || "veg").toLowerCase();
      if (dietaryFilter === "veg" && vegType !== "veg") return false;
      if (dietaryFilter === "non-veg" && vegType !== "non-veg") return false;
      if (q) {
        const matchName = item.name?.toLowerCase().includes(q);
        const matchDesc = item.description?.toLowerCase().includes(q);
        const matchCat = item.category?.toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchCat) return false;
      }
      return true;
    });
  }, [menuItems, selectedCategory, dietaryFilter, searchQuery]);

  const cartQtyMap = useMemo(() => {
    const map = {};
    for (const item of cart) map[item.id] = item.quantity;
    return map;
  }, [cart]);

  const addToCart = useCallback((itemToAdd) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemToAdd.id);
      if (existing) {
        return prev.map((i) =>
          i.id === itemToAdd.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...itemToAdd, quantity: 1 }];
    });
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) => {
      const next = prev.map((i) => {
        if (i.id !== id) return i;
        const nq = i.quantity + delta;
        if (nq <= 0) return null;
        return { ...i, quantity: nq };
      });
      return next.filter(Boolean);
    });
  }, []);

  const removeFromCart = useCallback((id) => setCart((p) => p.filter((i) => i.id !== id)), []);
  const updateNote = useCallback((id, note) => setCart((p) => p.map((i) => i.id === id ? { ...i, notes: note } : i)), []);

  const applyCouponCode = useCallback((c) => {
    if (!c) { setAppliedCoupon(null); return; }
    setAppliedCoupon({ code: c.code, discount: c.discount, type: c.type });
  }, []);
  const removeCouponCode = useCallback(() => setAppliedCoupon(null), []);

  const submitOrder = async () => {
    const isTakeaway = orderType === "takeaway";
    if (cart.length === 0 || (!isTakeaway && !selectedTable)) return;
    setIsSubmitting(true);
    try {
      const payload = {
        items: cart.map((c) => ({ id: c.id, name: c.name, price: c.price, quantity: c.quantity, notes: c.notes || "" })),
        total,
        order_type: orderType,
        table_number: isTakeaway ? 0 : parseInt(selectedTable.number.replace("T-", ""), 10),
        discount,
        coupon_code: appliedCoupon?.code || null,
      };
      const res = await fetch(`${API}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Order failed");
      const data = await res.json();
      const token = data.tokenNumber || Math.floor(1000 + Math.random() * 9000);
      setTokenNumber(token);
      setPlacedOrder({
        token,
        orderType,
        table: isTakeaway ? null : selectedTable,
        items: [...cart],
        discount,
      });
      setCart([]);
    } catch {
      const token = Math.floor(1000 + Math.random() * 9000);
      setTokenNumber(token);
      setPlacedOrder({
        token,
        orderType,
        table: isTakeaway ? null : selectedTable,
        items: [...cart],
        discount,
      });
      setCart([]);
    } finally {
      setIsSubmitting(false);
    }
  };

  // eslint-disable-next-line no-unused-vars
  const resetOrder = () => {
    setCart([]); setSelectedTable(null); setAppliedCoupon(null); setCouponCode("");
    setTokenNumber(null); setShowCart(false); setPlacedOrder(null);
  };

  return (
    <div className={`app ${routerLocation.pathname === "/" ? "home-app" : ""}`}>
      <ErrorBoundary>
        {!isAdminPath(routerLocation.pathname) && (
          <Header
            config={storeConfig}
            onCartToggle={() => setShowCart(!showCart)}
            cartCount={cartCount}
            isOpen={storeConfig.isOpen}
          />
        )}

        {!isAdminPath(routerLocation.pathname) && routerLocation.pathname === "/" && (
          <>
            <Hero config={storeConfig} greeting={greeting} />
            <FoodShowcase config={storeConfig} />
            <AboutSection config={storeConfig} />
            <HowItWorksSection />
            <GallerySection config={storeConfig} />
            <Footer config={storeConfig} />
          </>
        )}

        {!isAdminPath(routerLocation.pathname) && routerLocation.pathname === "/menu" && (
          <>
            <main className="menu-page">
              <div className="menu-page-header">
                <span className="about-badge">DINE-IN &amp; TAKEAWAY MENU</span>
                <h1>Our Menu</h1>
                <p>Browse freshly prepared dishes and order for your table or counter pickup</p>
              </div>
              <div className="container">
                <div className="menu-controls-card">
                  <div className="menu-filters">
                    <div className="search-wrap">
                      <input
                        type="text"
                        className="search-input"
                        placeholder="Search dishes, ingredients, or categories…"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        aria-label="Search dishes"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          className="search-clear"
                          onClick={() => setSearchQuery("")}
                          aria-label="Clear search"
                        >
                          ×
                        </button>
                      )}
                    </div>
                    <div className="dietary-pills" role="group" aria-label="Dietary filter">
                      <button
                        type="button"
                        className={`pill ${dietaryFilter === "all" ? "active" : ""}`}
                        onClick={() => setDietaryFilter("all")}
                      >
                        All
                      </button>
                      <button
                        type="button"
                        className={`pill pill-veg ${dietaryFilter === "veg" ? "active" : ""}`}
                        onClick={() => setDietaryFilter("veg")}
                      >
                        <AppIcon name="leaf" size={14} /> Veg
                      </button>
                      <button
                        type="button"
                        className={`pill pill-nonveg ${dietaryFilter === "non-veg" ? "active" : ""}`}
                        onClick={() => setDietaryFilter("non-veg")}
                      >
                        <AppIcon name="flame" size={14} /> Non-Veg
                      </button>
                    </div>
                  </div>
                  {menuCategories.length > 1 && (
                    <div className="category-pills" role="group" aria-label="Categories">
                      {menuCategories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          className={`pill ${selectedCategory === cat ? "active" : ""}`}
                          onClick={() => setSelectedCategory(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="dish-grid">
                  {filteredMenuItems.map((item) => (
                    <DishCard
                      key={item.id}
                      item={item}
                      cartQty={cartQtyMap[item.id] || 0}
                      onAdd={addToCart}
                      onQtyChange={updateQty}
                    />
                  ))}
                  {menuItems.length === 0 && (
                    <div className="empty-menu">
                      <p>No dishes available yet.</p>
                      <p className="muted">Ask the admin to add dishes from the Admin Panel.</p>
                    </div>
                  )}
                  {menuItems.length > 0 && filteredMenuItems.length === 0 && (
                    <div className="empty-menu">
                      <p>No dishes match your current filters.</p>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedCategory("All");
                          setDietaryFilter("all");
                        }}
                      >
                        Reset Filters
                      </button>
                    </div>
                  )}
                </div>
              </div>
              {cart.length > 0 && (
                <div className="cart-sticky-bar">
                  <span>{cartCount} {cartCount === 1 ? "item" : "items"} • {formatMoney(subtotal)}</span>
                  <button className="btn-open-cart" onClick={() => setShowCart(true)}>View Cart</button>
                </div>
              )}
            </main>
            <Footer config={storeConfig} />
          </>
        )}

        {!isAdminPath(routerLocation.pathname) && routerLocation.pathname === "/testimonials" && (
          <>
            <Testimonials />
            <Footer config={storeConfig} />
          </>
        )}

        {!isAdminPath(routerLocation.pathname) && routerLocation.pathname !== "/" && routerLocation.pathname !== "/menu" && routerLocation.pathname !== "/testimonials" && (
          <div className="container not-found">
            <h1>Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <Link className="btn-primary" to="/">Go Home</Link>
          </div>
        )}

        {!isAdminPath(routerLocation.pathname) && (
          <CartDialog
            isOpen={showCart}
            onClose={() => setShowCart(false)}
            cart={cart}
            subtotal={subtotal}
            discount={discount}
            total={total}
            coupons={coupons}
            appliedCoupon={appliedCoupon}
            couponInput={couponCode}
            setCouponInput={setCouponCode}
            orderType={orderType}
            onOrderTypeChange={setOrderType}
            tables={tables}
            selectedTable={selectedTable}
            onSelectTable={setSelectedTable}
            onQtyChange={updateQty}
            onRemove={removeFromCart}
            onNoteChange={updateNote}
            onApplyCoupon={applyCouponCode}
            onRemoveCoupon={removeCouponCode}
            onSubmitOrder={submitOrder}
            isSubmitting={isSubmitting}
          />
        )}

        {placedOrder && (
          <OrderTokenPass
            config={storeConfig}
            token={placedOrder.token}
            orderType={placedOrder.orderType}
            table={placedOrder.table?.number || ""}
            items={placedOrder.items}
            discount={placedOrder.discount}
            onReset={() => {
              setPlacedOrder(null);
              setTokenNumber(null);
              setSelectedTable(null);
              setShowCart(false);
            }}
          />
        )}

        {isAdminPath(routerLocation.pathname) && !adminToken && (
          <AdminLogin onLogin={setAdminToken} />
        )}

        {isAdminPath(routerLocation.pathname) && adminToken && (
          <AdminLayout
            restaurantName={storeConfig.restaurantName}
            onLogout={() => {
              localStorage.removeItem("admin_token");
              setAdminToken(null);
            }}
          >
            <Routes>
              <Route path="/admin" element={<AdminDashboard token={adminToken} config={storeConfig} tables={tables} />} />
              <Route path="/admin/dishes" element={<AdminDishes token={adminToken} />} />
              <Route path="/admin/orders" element={<AdminOrders token={adminToken} />} />
              <Route path="/admin/tables" element={<AdminTables tables={tables} setTables={setTables} />} />
              <Route path="/admin/coupons" element={<AdminCoupons coupons={coupons} setCoupons={setCoupons} />} />
              <Route path="/admin/settings" element={<AdminSettings token={adminToken} config={storeConfig} setConfig={setStoreConfig} />} />
            </Routes>
          </AdminLayout>
        )}
        </ErrorBoundary>
      </div>
    );
}

>>>>>>> Stashed changes
export default App;
