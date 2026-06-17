import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Search, Instagram, ChevronDown, Heart, Share2, 
  Check, Info, MessageSquare, ShieldCheck, RefreshCw, Send, ArrowRight,
  HeartHandshake
} from 'lucide-react';

import { mockProducts, mockInstagramPosts, mockTestimonials } from './mockData';
import type { CartItem, Product, NailFinish } from './types';

// Component Imports
import { CaseHero } from './components/CaseHero';
import { CustomOrderBuilder } from './components/CustomOrderBuilder';
import { CartDrawer } from './components/CartDrawer';
import { SizingModal } from './components/SizingModal';

export const App: React.FC = () => {
  // Navigation & Drawer States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [sizingOpen, setSizingOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Shop Controls
  const [filterCategory, setFilterCategory] = useState<'all' | 'everyday-soft' | 'bold-glam'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc'>('popular');
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  // Custom interactive state
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // App configurations
  const WHATSAPP_NUMBER = '918591587199';

  // Trigger scroll detector for sticky header background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Quick Toast Helper
  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // Add Item to Cart
  const handleAddToCart = (product: Product, size: 'S' | 'M' | 'L', finish: NailFinish) => {
    const itemId = `${product.id}-${size}-${finish}`;
    
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === itemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prevCart, { id: itemId, product, size, finish, quantity: 1 }];
    });

    showToast(`Added ${product.name} (Size ${size}) to your case!`);
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    showToast('Item removed from case');
  };

  // Wishlist toggler
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => 
      prev.includes(productId) 
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
    const item = mockProducts.find(p => p.id === productId);
    if (item) {
      const isAdded = !wishlist.includes(productId);
      showToast(isAdded ? `Saved ${item.name} to wishlist!` : `Removed ${item.name}`);
    }
  };

  // Share link helper
  const handleShareProduct = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    const shareText = `Check out these handmade press-on nails: "${product.name}" (${product.style}) from Pretty Pressed! ✨`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      navigator.share({
        title: 'Pretty Pressed Nails',
        text: shareText,
        url: shareUrl
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      showToast('Link copied to clipboard! Share it on WhatsApp/Instagram.');
    }
  };

  // Scroll to anchor sections helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter & Sort Products
  const filteredProducts = mockProducts.filter((p) => {
    const matchesCategory = filterCategory === 'all' || p.category === filterCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.style.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0; // Default/Popularity (stays as in mockData)
  });

  // Render static SVG previews for products
  const renderProductSVG = (productId: string, _name: string) => {
    const isAlmond = productId === 'crimson-royale' || productId === 'gilded-petals' || productId === 'glazed-shell';
    const bgColors: Record<string, string> = {
      'crimson-royale': '#7A1F3D',
      'blush-whisper': '#FBF1EC',
      'gilded-petals': '#E8C4C4',
      'barely-blush': '#E8C4C4',
      'midnight-velvet': '#4A1226',
      'glazed-shell': 'url(#glazed-grad)'
    };
    const color = bgColors[productId] || '#7A1F3D';

    return (
      <div className="w-full aspect-[4/3] bg-aubergine-black flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
        {/* Background micro grid or shadow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(232,196,196,0.06)_0%,rgba(0,0,0,0)_60%)]" />
        
        {/* Small box flatlay simulation */}
        <div className="w-[85%] h-[80%] border border-white/5 bg-white/5 backdrop-blur-sm relative flex items-center justify-center p-3">
          <div className="absolute inset-1 bg-[#160c0f] border border-white/5 rounded" />
          
          {/* Nails fanning */}
          <div className="relative flex items-center justify-center w-full h-full mt-4">
            {[-20, -10, 0, 10, 20].map((rotate, idx) => (
              <div
                key={idx}
                className="absolute origin-bottom"
                style={{
                  bottom: '20%',
                  transform: `rotate(${rotate}deg) translate(${rotate * 1.5}px, ${Math.abs(rotate) * 0.3}px)`,
                }}
              >
                <svg viewBox="0 0 100 200" className="w-8 h-16 filter drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d={isAlmond 
                      ? "M20 70 C 20 20, 80 20, 80 70 L 76 170 C 74 190, 26 190, 24 170 Z"
                      : "M22 80 L 32 30 C 34 25, 66 25, 68 30 L 78 80 L 72 170 C 70 190, 30 190, 28 170 Z"
                    }
                    fill={color.startsWith('url') ? undefined : color}
                    style={{ fill: color.startsWith('url') ? color : undefined }}
                    stroke="#E8C4C4"
                    strokeWidth="1.5"
                  />
                  {/* Foil detail */}
                  {productId === 'crimson-royale' && (
                    <path d="M 30 20 Q 50 15 70 20 Q 60 40 30 35 Z" fill="#C9A227" />
                  )}
                  {/* Glitter cuffs */}
                  {productId === 'midnight-velvet' && (
                    <path d="M 24 165 C 24 165, 50 185, 76 165 C 74 185, 26 185, 24 165 Z" fill="#C9A227" />
                  )}
                  {/* Glazed linear gradient */}
                  {productId === 'glazed-shell' && (
                    <defs>
                      <linearGradient id="glazed-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FBF1EC" />
                        <stop offset="50%" stopColor="#E8C4C4" />
                        <stop offset="100%" stopColor="#C9A227" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>
                  )}
                  {/* Vines on Gilded Petals */}
                  {productId === 'gilded-petals' && (
                    <path d="M 50 150 Q 40 100 50 50 Q 55 80 45 120" stroke="#C9A227" strokeWidth="2" fill="none" />
                  )}
                  {/* Shininess glare overlay */}
                  <path
                    d="M25 70 C 25 35, 40 35, 40 70 L 37 160"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.5"
                    className="opacity-20"
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* Gloss glass reflection over the mock case */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
      </div>
    );
  };

  // FAQ Accordion content
  const faqs = [
    {
      q: "How long do Pretty Pressed nails last?",
      a: "With our included nail glue, sets last 2 to 3 weeks! For shorter wear (1-3 days) or weekend events, you can use adhesive tabs (available upon request via WhatsApp), which also makes them super easy to peel off and store immediately."
    },
    {
      q: "Are the nail sets reusable?",
      a: "Yes, 100%! Because they are handcrafted with premium, salon-grade gel polishes (not printed plastic), they are sturdy and rigid. Just gently buff away any dried glue residue from the back of the nail, place them back in their clear case, and they are ready for your next wear."
    },
    {
      q: "How do I choose the correct size?",
      a: "We offer pre-set sizing in S, M, and L. You can measure your nails using tape and a standard millimeter ruler at home. Check our size guide popup (click 'Need help sizing?' on product screens) for instructions. If your sizes are unique, just select 'Custom' in the builder and we'll paint to your exact mm widths."
    },
    {
      q: "How long does custom order handcrafting take?",
      a: "Since each set is individually hand-painted by one maker, turnaround time is usually 3-5 business days from payment confirmation. We'll send shipping updates directly to your WhatsApp or DM once tracking is ready."
    },
    {
      q: "What is your return policy?",
      a: "Due to the sanitary nature and custom sizing of press-ons, all sales are final. However, if a nail fits incorrectly or is damaged in transit, contact us on Instagram/WhatsApp and we'll gladly paint a single-finger replacement for a nominal fee."
    },
    {
      q: "How are shipping charges calculated?",
      a: "Shipping is calculated based on your delivery state and pin code. In order to keep listed prices low and transparent, we do not inflate nail set costs. Average shipping is ₹60-₹100 across India and is added when we confirm your cart on WhatsApp."
    }
  ];

  return (
    <div className="min-h-screen bg-cream flex flex-col font-sans">
      
      {/* 1. Sticky Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-cream/95 backdrop-blur-md shadow-md border-b border-rose/30 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          
          {/* Logo wordmark Display Serif */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-1.5 focus:outline-none"
          >
            <span className="font-serif text-2xl font-bold tracking-tight text-burgundy-deep">
              Pretty Pressed
            </span>
            <span className="text-gold text-xs">✦</span>
          </button>

          {/* Navigation links */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('shop-section')} 
              className="font-sans text-xs font-bold uppercase tracking-wider text-ink hover:text-burgundy transition-colors"
            >
              Shop
            </button>
            <button 
              onClick={() => scrollToSection('custom-section')} 
              className="font-sans text-xs font-bold uppercase tracking-wider text-ink hover:text-burgundy transition-colors"
            >
              Custom Orders
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')} 
              className="font-sans text-xs font-bold uppercase tracking-wider text-ink hover:text-burgundy transition-colors"
            >
              How It Works
            </button>
            <button 
              onClick={() => scrollToSection('about-section')} 
              className="font-sans text-xs font-bold uppercase tracking-wider text-ink hover:text-burgundy transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('faq-section')} 
              className="font-sans text-xs font-bold uppercase tracking-wider text-ink hover:text-burgundy transition-colors"
            >
              FAQ
            </button>
          </nav>

          {/* Action icons */}
          <div className="flex items-center gap-4">
            
            {/* Search Box Trigger */}
            <div className="relative">
              <AnimatePresence>
                {searchOpen && (
                  <input
                    type="text"
                    placeholder="Search sets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="absolute right-8 top-1/2 -translate-y-1/2 bg-cream border border-rose/40 px-3 py-1.5 text-xs text-ink focus:outline-none w-40 md:w-52"
                    autoFocus
                  />
                )}
              </AnimatePresence>
              <button 
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  if (searchOpen) setSearchQuery('');
                }}
                className="p-1.5 text-ink hover:text-burgundy rounded focus:outline-none"
                aria-label="Toggle search"
              >
                <Search className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Simulated Live Instagram Link */}
            <a 
              href="https://instagram.com/prettypressed.in" 
              target="_blank" 
              rel="noreferrer"
              className="p-1.5 text-ink hover:text-burgundy rounded hidden sm:inline-block focus:outline-none"
              aria-label="Instagram Link"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>

            {/* Cart Trigger */}
            <button 
              onClick={() => setCartOpen(true)}
              className="relative p-1.5 text-ink hover:text-burgundy rounded focus:outline-none flex items-center gap-1.5"
              aria-label="Open shopping cart drawer"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              <span className="bg-burgundy text-cream font-mono text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {cart.reduce((acc, curr) => acc + curr.quantity, 0)}
              </span>
            </button>

          </div>
        </div>
      </header>

      {/* Spacer for sticky header */}
      <div className="h-16" />

      {/* 2. Case Hero Section */}
      <CaseHero 
        onShopClick={() => scrollToSection('shop-section')}
        onCustomClick={() => scrollToSection('custom-section')}
      />

      {/* 3. Trust/Stat Strip */}
      <section className="bg-rose/25 border-y border-rose/30 py-4 text-burgundy-deep">
        <div className="container mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
            <HeartHandshake className="w-4 h-4 text-gold shrink-0" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest">100% Handmade</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 border-l border-rose/30 lg:border-l-2">
            <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Fully Customizable</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 border-l border-rose/30 lg:border-l-2">
            <RefreshCw className="w-4 h-4 text-gold shrink-0" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Reusable Wear</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 border-l border-rose/30 lg:border-l-2">
            <Send className="w-4 h-4 text-gold shrink-0" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest">Ships Across India</span>
          </div>
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section id="how-it-works" className="py-16 bg-cream border-b border-rose/25">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <span className="font-sans text-[10px] font-bold tracking-widest text-burgundy uppercase bg-rose/40 px-3 py-1">
              Easy Application
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-burgundy-deep mt-3">
              Salon Nails in 3 Easy Steps
            </h2>
            <p className="font-sans text-sm text-gray-500 mt-2 max-w-md mx-auto">
              Skip the long appointments. Achieve beautiful extensions in your own space, whenever you need them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            
            {/* Step 1 */}
            <div className="bg-white/40 border border-rose/20 p-6 md:p-8 flex flex-col items-center text-center space-y-4">
              <span className="font-mono text-3xl font-bold text-rose">01</span>
              <h3 className="font-serif text-lg text-burgundy-deep font-bold">Choose Your Set</h3>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                Select from our curated designs, choose size S/M/L (or send custom measurements), or use our custom builder to design a bespoke style.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/40 border border-rose/20 p-6 md:p-8 flex flex-col items-center text-center space-y-4">
              <span className="font-mono text-3xl font-bold text-rose">02</span>
              <h3 className="font-serif text-lg text-burgundy-deep font-bold">We Handcraft & Ship</h3>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                Every nail is carefully hand-painted, layered with gel builder, and cured. Your customized set is boxed with a full prep kit and shipped.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white/40 border border-rose/20 p-6 md:p-8 flex flex-col items-center text-center space-y-4">
              <span className="font-mono text-3xl font-bold text-rose">03</span>
              <h3 className="font-serif text-lg text-burgundy-deep font-bold">Press On & Play</h3>
              <p className="font-sans text-xs text-gray-600 leading-relaxed">
                Prep your cuticles, buff your natural nails, apply the professional nail glue, and press down for 20 seconds. Peel-proof glam ready instantly.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Shop by Collection Section */}
      <section id="shop-section" className="py-16 bg-cream">
        <div className="container mx-auto px-4 max-w-7xl">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-rose/30 pb-6 mb-8 gap-4">
            <div>
              <span className="font-sans text-[10px] font-bold tracking-widest text-burgundy uppercase bg-rose/40 px-3 py-1">
                The Shop
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-burgundy-deep mt-3">
                Shop Our Curated Sets
              </h2>
            </div>
            
            {/* Filter and Sort Panels */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Category tabs */}
              <div className="flex bg-rose/20 p-1 border border-rose/30">
                {(['all', 'everyday-soft', 'bold-glam'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors focus:outline-none ${
                      filterCategory === cat 
                        ? 'bg-burgundy text-cream' 
                        : 'text-ink hover:text-burgundy'
                    }`}
                  >
                    {cat.replace('-', ' & ')}
                  </button>
                ))}
              </div>

              {/* Sort selector */}
              <div className="relative border border-rose/30 bg-white px-3 py-1.5 flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-ink">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent focus:outline-none cursor-pointer pr-4 appearance-none"
                >
                  <option value="popular">Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-rose pointer-events-none absolute right-2" />
              </div>
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {sortedProducts.map((product) => {
              // Individual product controls states
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onShare={handleShareProduct}
                  onWishlistToggle={toggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                  onSizingHelpClick={() => setSizingOpen(true)}
                  renderImage={renderProductSVG}
                />
              );
            })}

            {/* Core Differentiator CTA Card (Custom Order Handoff) */}
            <div className="border border-gold/40 bg-burgundy-deep text-cream p-8 flex flex-col justify-between h-full relative overflow-hidden group shadow-lg">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_center,rgba(201,162,39,0.2)_0%,rgba(0,0,0,0)_60%)] pointer-events-none" />
              
              <div>
                <span className="font-sans text-[9px] font-bold tracking-widest text-gold uppercase border border-gold/30 px-2 py-0.5 bg-gold/5 inline-block">
                  Bespoke Creation
                </span>
                <h3 className="font-serif text-2xl text-cream mt-4 font-bold leading-snug">
                  Have a specific design in mind?
                </h3>
                <p className="font-sans text-xs text-rose/80 mt-3 leading-relaxed">
                  Send us an inspiration photo, request a customized shape/length variation, or mix colors. Our nail artist will paint your dream set.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="border-t border-rose/20 pt-4 font-mono text-[10px] text-gold uppercase tracking-wider space-y-1">
                  <div>✦ Custom widths welcome</div>
                  <div>✦ Reusable applicator prep kit included</div>
                </div>

                <button
                  onClick={() => scrollToSection('custom-section')}
                  className="w-full bg-gold hover:bg-gold/90 text-burgundy-deep py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors focus:outline-none focus:ring-2 focus:ring-cream"
                >
                  Create Custom Design
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Featured Carousel (Horizontal Slider) */}
      <section className="py-16 bg-rose/10 border-y border-rose/30">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-10">
            <span className="font-sans text-[10px] font-bold tracking-widest text-burgundy uppercase bg-rose/40 px-3 py-1">
              Top Picks
            </span>
            <h2 className="font-serif text-3xl text-burgundy-deep mt-3">
              Bestsellers & New Drops
            </h2>
          </div>

          {/* Carousel elements wrapper */}
          <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin snap-x snap-mandatory">
            {mockProducts.filter(p => p.bestseller || p.isNew).map((product) => (
              <div 
                key={`carousel-${product.id}`}
                className="w-[280px] md:w-[320px] shrink-0 bg-cream border border-rose/25 p-4 snap-center relative flex flex-col justify-between"
              >
                {/* Image display */}
                {renderProductSVG(product.id, product.name)}

                {/* Badge tags */}
                <div className="absolute top-6 left-6 flex gap-1.5">
                  {product.bestseller && (
                    <span className="bg-gold text-burgundy-deep font-sans text-[9px] font-bold uppercase tracking-widest px-2 py-0.5">
                      Bestseller
                    </span>
                  )}
                  {product.isNew && (
                    <span className="bg-burgundy text-cream font-sans text-[9px] font-bold uppercase tracking-widest px-2 py-0.5">
                      New Drop
                    </span>
                  )}
                </div>

                <div className="mt-4 text-center">
                  <h3 className="font-serif text-base text-burgundy-deep font-bold">{product.name}</h3>
                  <span className="font-sans text-xs text-burgundy font-bold mt-1 block">₹{product.price}</span>
                  <button
                    onClick={() => scrollToSection('shop-section')}
                    className="mt-3 text-[10px] font-sans font-bold uppercase tracking-wider text-burgundy hover:text-gold transition-colors inline-flex items-center gap-1 focus:outline-none"
                  >
                    View Set Details
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Custom Order Builder Section */}
      <section id="custom-section" className="py-16 bg-cream border-b border-rose/30">
        <div className="container mx-auto px-4">
          <CustomOrderBuilder whatsappNumber={WHATSAPP_NUMBER} />
        </div>
      </section>

      {/* 8. Social Proof (Instagram Grid & Testimonials) */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 max-w-6xl">
          
          <div className="text-center mb-12">
            <span className="font-sans text-[10px] font-bold tracking-widest text-burgundy uppercase bg-rose/40 px-3 py-1">
              Social Proof
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-burgundy-deep mt-3">
              Loved by Our Community
            </h2>
            <p className="font-sans text-sm text-gray-500 mt-2 max-w-sm mx-auto">
              See what our customers are saying and explore real styles on Instagram.
            </p>
          </div>

          {/* Simulated Instagram Feed (6 columns) */}
          <div className="mb-16">
            <div className="flex justify-between items-center mb-6">
              <span className="font-sans text-xs font-bold text-burgundy uppercase tracking-wider flex items-center gap-1.5">
                <Instagram className="w-4 h-4 text-gold" />
                @prettypressed.in
              </span>
              <a 
                href="https://instagram.com/prettypressed.in"
                target="_blank"
                rel="noreferrer"
                className="font-sans text-xs font-bold text-burgundy hover:text-gold uppercase tracking-widest border-b border-burgundy focus:outline-none"
              >
                Follow on Instagram
              </a>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
              {mockInstagramPosts.map((post) => (
                <a
                  href="https://instagram.com/prettypressed.in"
                  target="_blank"
                  rel="noreferrer"
                  key={post.id}
                  className="group relative aspect-square bg-aubergine-black overflow-hidden border border-rose/20 block focus:outline-none focus:ring-2 focus:ring-burgundy"
                >
                  {/* Visual simulated square */}
                  <div className="absolute inset-0 flex items-center justify-center p-2 text-center">
                    <div className="w-full h-full border border-white/10 flex flex-col justify-between p-3 bg-gradient-to-b from-burgundy-deep/40 to-black/80">
                      <span className="font-serif text-xs text-cream tracking-widest uppercase opacity-75">
                        {post.imageType.replace('-', ' ')}
                      </span>
                      <span className="text-[9px] font-sans text-gold tracking-widest block font-bold">
                        ✦ Click to view
                      </span>
                    </div>
                  </div>

                  {/* Overlays details */}
                  <div className="absolute inset-0 bg-black/85 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-3 flex flex-col justify-between text-left">
                    <p className="font-sans text-[10px] text-cream leading-relaxed line-clamp-4">
                      {post.caption}
                    </p>
                    <div className="flex items-center justify-between text-[9px] font-mono text-gold uppercase tracking-wider">
                      <span>❤️ {post.likes} likes</span>
                      <span>prettypressed.in</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Client Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
            {mockTestimonials.map((t) => (
              <div 
                key={t.id} 
                className="bg-white p-6 border border-rose/30 shadow-md relative flex flex-col justify-between"
              >
                {/* Ribbon accents or pins to look like polaroid */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-gold/15 border border-gold/30 -rotate-2" />
                
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex text-gold gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="font-serif italic text-sm text-ink leading-relaxed">
                    "{t.text}"
                  </p>
                </div>

                <div className="border-t border-rose/20 pt-4 mt-6 flex justify-between items-end">
                  <div>
                    <span className="font-serif text-sm font-bold text-burgundy-deep block">
                      {t.name}
                    </span>
                    <span className="font-sans text-[10px] text-gray-500 block">
                      {t.handle}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[9px] text-gold uppercase tracking-widest block font-bold">
                      {t.setPurchased}
                    </span>
                    <span className="font-sans text-[9px] text-gray-400 block mt-0.5">
                      {t.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. About Story Section */}
      <section id="about-section" className="py-16 bg-rose/10 border-t border-rose/25">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6">
          <span className="font-sans text-[10px] font-bold tracking-widest text-burgundy uppercase bg-rose/40 px-3 py-1">
            Behind The Brush
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-burgundy-deep font-bold">
            Handmade to Order by One Nail Artist
          </h2>
          
          <div className="max-w-2xl mx-auto space-y-4 font-sans text-sm md:text-base text-gray-600 leading-relaxed">
            <p>
              Hi, I'm the hands behind Pretty Pressed. What started as an obsession with custom nail art on Instagram turned into a mission to bring premium, damage-free, and affordable salon-quality nail sets to doors across India.
            </p>
            <p>
              Unlike factory printed plastic press-ons that break or pop off in hours, every single nail set here is meticulously buffed, structured with professional builder gel, and hand-painted with high-end salon polishes. It's jewelry for your fingers, built to last and be reused again and again.
            </p>
          </div>

          <div className="pt-4 flex justify-center items-center gap-6">
            <div className="text-center">
              <span className="font-serif text-2xl font-bold text-burgundy block">100%</span>
              <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-gray-500">Hand-Painted</span>
            </div>
            <div className="h-8 w-px bg-rose/30" />
            <div className="text-center">
              <span className="font-serif text-2xl font-bold text-burgundy block">25+</span>
              <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-gray-500">Wear Cycles</span>
            </div>
            <div className="h-8 w-px bg-rose/30" />
            <div className="text-center">
              <span className="font-serif text-2xl font-bold text-burgundy block">15 min</span>
              <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-gray-500">Easy Apply Time</span>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ Accordion Section */}
      <section id="faq-section" className="py-16 bg-cream border-t border-rose/35">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <span className="font-sans text-[10px] font-bold tracking-widest text-burgundy uppercase bg-rose/40 px-3 py-1">
              Common Questions
            </span>
            <h2 className="font-serif text-3xl text-burgundy-deep mt-3">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = faqOpen === index;
              return (
                <div 
                  key={index}
                  className="border border-rose/30 bg-white/40"
                >
                  <button
                    onClick={() => setFaqOpen(isOpen ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left font-serif text-base font-bold text-burgundy hover:text-gold transition-colors focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <span className="font-mono text-xl">{isOpen ? '−' : '+'}</span>
                  </button>

                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-60 border-t border-rose/20' : 'max-h-0'
                    }`}
                  >
                    <p className="px-6 py-4 font-sans text-xs text-gray-600 leading-relaxed bg-cream/40">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Newsletter / WhatsApp Capture */}
      <section className="py-16 bg-burgundy-deep text-cream">
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-6">
          <h2 className="font-serif text-3xl text-cream">
            Be the First to Know About Restocks
          </h2>
          <p className="font-sans text-xs md:text-sm text-rose/80 max-w-md mx-auto leading-relaxed">
            Get instant drops, restock warnings, and exclusive coupon codes. Or join our community channel on WhatsApp directly!
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-white/10 border border-rose/30 text-cream px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold flex-1"
            />
            <button
              onClick={() => showToast('Subscribed to drop alerts!')}
              className="bg-gold hover:bg-gold/90 text-burgundy-deep px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors focus:outline-none"
            >
              Sign Up
            </button>
          </div>

          <div className="pt-4">
            <span className="font-sans text-[10px] font-bold tracking-widest text-gold uppercase block mb-3">
              Or join where we chat
            </span>
            <a
              href="https://www.whatsapp.com/channel/0029Vb7lx2qBfxo6MvxIVN1r"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 rounded-none transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              Join the WhatsApp Channel
            </a>
          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="bg-aubergine-black text-rose/70 border-t border-rose/20 py-12">
        <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-2xl font-bold text-cream block">Pretty Pressed</span>
            <p className="font-sans text-xs leading-relaxed max-w-sm">
              Premium handmade customizable press-on nails. Salon quality shapes, gel overlay structure, built to be worn and reused. Instant glow-ups, crafted just for you.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://instagram.com/prettypressed.in" target="_blank" rel="noreferrer" className="hover:text-gold text-cream" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.whatsapp.com/channel/0029Vb7lx2qBfxo6MvxIVN1r" target="_blank" rel="noopener noreferrer" className="hover:text-gold text-cream" aria-label="WhatsApp Channel">
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gold block">
              Quick Links
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs font-sans">
              <button onClick={() => scrollToSection('shop-section')} className="hover:text-cream text-left">Shop Sets</button>
              <button onClick={() => scrollToSection('custom-section')} className="hover:text-cream text-left">Custom Builder</button>
              <button onClick={() => scrollToSection('how-it-works')} className="hover:text-cream text-left">How Application Works</button>
              <button onClick={() => scrollToSection('about-section')} className="hover:text-cream text-left">Our Brand Story</button>
              <button onClick={() => scrollToSection('faq-section')} className="hover:text-cream text-left">FAQs & Fit Guide</button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gold block">
              Disclosures & Policies
            </span>
            <p className="text-[10px] leading-relaxed">
              * **Pricing and Fees**: Listed shop pricing covers the handmade set only. Shipping fees vary and are added during the final WhatsApp chat check.
            </p>
            <div className="flex gap-4 text-[9px] uppercase font-mono tracking-widest pt-2">
              <a href="#" className="hover:underline">Shipping policy</a>
              <a href="#" className="hover:underline">Privacy</a>
            </div>
          </div>

        </div>

        <div className="container mx-auto px-4 max-w-6xl border-t border-rose/15 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono tracking-wide">
          <span>&copy; {new Date().getFullYear()} Pretty Pressed. All rights reserved.</span>
          <span className="text-gold mt-2 sm:mt-0">Handcrafted in India • Instagram @prettypressed.in</span>
        </div>
      </footer>

      {/* Global Modals & Drawers */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        whatsappNumber={WHATSAPP_NUMBER}
      />

      <SizingModal
        isOpen={sizingOpen}
        onClose={() => setSizingOpen(false)}
      />

      {/* Global micro-toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-6 z-50 bg-burgundy-deep text-cream text-xs uppercase tracking-wider font-bold py-3 px-5 border border-gold shadow-2xl flex items-center gap-2"
          >
            <Check className="w-3.5 h-3.5 text-gold" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

/* --- SUB-COMPONENT: PRODUCT CARD --- */
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: 'S' | 'M' | 'L', finish: NailFinish) => void;
  onShare: (e: React.MouseEvent, product: Product) => void;
  onWishlistToggle: (id: string) => void;
  isWishlisted: boolean;
  onSizingHelpClick: () => void;
  renderImage: (id: string, name: string) => React.ReactNode;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onShare,
  onWishlistToggle,
  isWishlisted,
  onSizingHelpClick,
  renderImage
}) => {
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L'>('M');
  const [selectedFinish, setSelectedFinish] = useState<NailFinish>('glossy');

  return (
    <div className="border border-rose/30 bg-white hover:border-burgundy/30 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:-translate-y-1">
      {/* Product Image Section */}
      <div className="relative overflow-hidden aspect-[4/3] bg-aubergine-black">
        {renderImage(product.id, product.name)}

        {/* Floating Quick Action icons */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {/* Wishlist toggle */}
          <button
            onClick={() => onWishlistToggle(product.id)}
            className={`p-2 rounded-full border shadow-sm transition-colors focus:outline-none ${
              isWishlisted 
                ? 'bg-burgundy border-burgundy text-cream' 
                : 'bg-white/90 border-rose/30 text-rose hover:text-burgundy'
            }`}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          
          {/* Share button */}
          <button
            onClick={(e) => onShare(e, product)}
            className="p-2 rounded-full bg-white/90 border border-rose/30 text-rose hover:text-burgundy shadow-sm transition-colors focus:outline-none"
            aria-label="Share product details"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Labels badges */}
        <div className="absolute top-4 left-4 flex gap-1.5">
          {product.bestseller && (
            <span className="bg-gold text-burgundy-deep font-sans text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 shadow-sm">
              Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="bg-burgundy text-cream font-sans text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 shadow-sm">
              New
            </span>
          )}
        </div>

        {/* Urgency Trigger */}
        {product.stockLimit && (
          <div className="absolute bottom-0 left-0 right-0 bg-burgundy/90 text-cream text-[9px] uppercase tracking-widest text-center py-1.5 font-mono">
            ⚠️ Limited Batch: Only {product.stockLimit} left in stock!
          </div>
        )}
      </div>

      {/* Product Information Section */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div>
          <div className="flex justify-between items-start">
            <h3 className="font-serif text-lg text-burgundy-deep font-bold leading-tight">
              {product.name}
            </h3>
            <span className="font-sans text-sm font-bold text-burgundy bg-rose/20 px-2 py-0.5 rounded-none shrink-0 ml-2">
              ₹{product.price}
            </span>
          </div>
          <span className="font-sans text-[10px] text-gray-500 block mt-1">
            {product.style}
          </span>
          <p className="font-sans text-xs text-gray-600 mt-2.5 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Configurable Choices (size, finish) */}
        <div className="space-y-3 pt-2 border-t border-rose/15">
          
          {/* Size choices */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-sans text-[9px] font-bold uppercase tracking-wider text-burgundy">
                Size
              </span>
              <button
                onClick={onSizingHelpClick}
                className="font-sans text-[9px] font-bold text-rose hover:text-burgundy flex items-center gap-1 focus:outline-none hover:underline"
              >
                <Info className="w-3 h-3 text-gold" />
                Need help sizing?
              </button>
            </div>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-8 h-8 font-mono text-xs font-bold transition-all focus:outline-none ${
                    selectedSize === size
                      ? 'bg-burgundy text-cream border border-gold'
                      : 'bg-rose/10 border border-rose/30 text-ink hover:border-burgundy/40'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Finish Choices */}
          <div>
            <span className="block font-sans text-[9px] font-bold uppercase tracking-wider text-burgundy mb-1.5">
              Finish
            </span>
            <div className="flex gap-2">
              {product.finishes.map((fin) => (
                <button
                  key={fin}
                  onClick={() => setSelectedFinish(fin)}
                  className={`px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-wider capitalize transition-all focus:outline-none ${
                    selectedFinish === fin
                      ? 'bg-burgundy text-cream border border-gold'
                      : 'bg-rose/10 border border-rose/30 text-ink hover:border-burgundy/40'
                  }`}
                >
                  {fin}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Add to case Button */}
        <div className="pt-2">
          <p className="text-[8px] font-mono text-gray-500 uppercase tracking-widest text-center mb-2">
            * Set Price. Shipping calculated at WhatsApp Handoff
          </p>
          <button
            onClick={() => onAddToCart(product, selectedSize, selectedFinish)}
            className="w-full bg-burgundy hover:bg-burgundy-deep text-cream py-3 text-xs font-bold uppercase tracking-wider transition-colors duration-250 border border-burgundy focus:outline-none focus:ring-2 focus:ring-gold"
          >
            Add to Case
          </button>
        </div>

      </div>
    </div>
  );
};

export default App;
