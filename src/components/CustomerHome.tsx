import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, ChefHat, Star, Clock, MapPin, 
  ChevronRight, Phone, ArrowRight, ThumbsUp, 
  Calendar, ShoppingBag, Mail, Instagram, Twitter, 
  Facebook, Flame, ArrowLeftRight, Heart, Award
} from 'lucide-react';
import { MenuItem, FeedbackReview } from '../types';

interface CustomerHomeProps {
  onOrderNow: () => void;
  onSelectCategory: (category: string) => void;
  featuredItems: MenuItem[];
  reviews: FeedbackReview[];
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80',
    tag: 'Gourmet Culinary Lab',
    title: 'Savor Every Digital Byte',
    desc: 'Artisanal sourdough pizzas, aged double wagyu, and hand-crafted master-class desserts delivered instantly.',
    cta: 'Explore Menu'
  },
  {
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80',
    tag: 'Limited Edition',
    title: 'Slow-Smoked Masterpieces',
    desc: 'Hickory-smoked BBQ ribs slathered in organic wild forest honey and aged soy glazes.',
    cta: 'Reserve Table'
  },
  {
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop&q=80',
    tag: 'Grand-Cru Desserts',
    title: 'Sweet Golden Symphony',
    desc: 'Deconstructed tiramisu whipped with sweet mascarpone and dusted with grand-cru cocoa.',
    cta: 'Order Now'
  }
];

export default function CustomerHome({
  onOrderNow,
  onSelectCategory,
  featuredItems,
  reviews
}: CustomerHomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [wishlisted, setWishlisted] = useState<Record<string, boolean>>({});
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Auto sliding carousel timer
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(slideTimer);
  }, []);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlisted(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSubscribed(false), 4000);
    }
  };

  // Quick category items
  const quickCategories = [
    { id: 'Pizza', name: 'Pizza', emoji: '🍕', color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    { id: 'Burger', name: 'Burger', emoji: '🍔', color: 'bg-rose-500/10 text-rose-400 border-rose-500/20' },
    { id: 'Pasta', name: 'Pasta', emoji: '🍝', color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    { id: 'Indian', name: 'Indian', emoji: '🍛', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  ];

  return (
    <div className="flex-1 overflow-y-auto space-y-7 pb-24 scrollbar-none scroll-smooth">
      
      {/* 1. HERO SECTION WITH IMAGE CAROUSEL & AUTO-SLIDE */}
      <div className="relative h-72 rounded-3xl overflow-hidden mx-4 mt-4 shadow-2xl group border border-slate-900/60">
        
        {/* Floating food mini-illustrations (Requirement 2) */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ y: [0, -10, 0], x: [0, 5, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-4 left-6 text-xl filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] opacity-75"
          >
            🍃
          </motion.div>
          <motion.div 
            animate={{ y: [0, 12, 0], x: [0, -6, 0], rotate: [0, -15, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-1/3 right-8 text-2xl filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] opacity-65"
          >
            🍄
          </motion.div>
          <motion.div 
            animate={{ y: [0, -8, 0], x: [0, -4, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute bottom-16 left-12 text-lg filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] opacity-60"
          >
            🌶️
          </motion.div>
        </div>

        {/* Carousel Slide Render */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85 }}
            className="absolute inset-0"
          >
            <img 
              src={HERO_SLIDES[currentSlide].image} 
              alt={HERO_SLIDES[currentSlide].title}
              className="w-full h-full object-cover brightness-[0.35]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent flex flex-col justify-end p-5">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full w-fit tracking-wider">
                  <Sparkles className="h-3 w-3 animate-spin text-amber-400" /> {HERO_SLIDES[currentSlide].tag}
                </div>
                <h2 className="text-2xl font-black text-white leading-tight tracking-tight max-w-[280px]">
                  {HERO_SLIDES[currentSlide].title.split(' ')[0]}{' '}
                  <span className="text-amber-400">{HERO_SLIDES[currentSlide].title.split(' ').slice(1).join(' ')}</span>
                </h2>
                <p className="text-[11px] text-slate-300 leading-relaxed max-w-[340px]">
                  {HERO_SLIDES[currentSlide].desc}
                </p>
                
                {/* Multi-CTA buttons under Hero (Requirement 2) */}
                <div className="flex items-center gap-2 pt-2">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={onOrderNow}
                    className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl text-[10px] flex items-center gap-1 cursor-pointer shadow-lg shadow-amber-500/25 transition-all"
                  >
                    Order Now <ArrowRight className="h-3 w-3" />
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      // Navigate to reserve
                      const clickEvent = new CustomEvent('nav-change', { detail: 'reserve' });
                      window.dispatchEvent(clickEvent);
                    }}
                    className="px-4 py-2.5 bg-slate-900/90 hover:bg-slate-850 text-white font-extrabold rounded-xl text-[10px] border border-slate-800 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Calendar className="h-3 w-3 text-amber-400" /> Book Table
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Slider Dot Indicators */}
        <div className="absolute top-4 right-4 flex gap-1.5 z-20 bg-slate-950/40 px-2 py-1 rounded-full backdrop-blur-sm">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-4 bg-amber-400' : 'w-1.5 bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. DYNAMIC QUICK CATEGORIES SELECTOR (Requirement 5) */}
      <div className="space-y-3 px-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">
            Gourmet Collections
          </h3>
          <span className="text-[9px] font-mono text-slate-600">Swipe to view</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {quickCategories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl border ${cat.color} cursor-pointer transition-all hover:bg-slate-900/40`}
            >
              <span className="text-2xl mb-1 filter drop-shadow-sm">{cat.emoji}</span>
              <span className="text-[10px] font-bold tracking-tight text-white">
                {cat.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 3. CHEF'S SPECIAL HIGH-END STORY BLOCK (Requirement 12) */}
      <div className="mx-4 p-5 bg-gradient-to-br from-slate-900 via-[#0D0F16] to-slate-950 border border-slate-800/80 rounded-3xl space-y-4 relative overflow-hidden">
        <div className="absolute top-[-30px] right-[-30px] w-36 h-36 bg-amber-500/5 rounded-full filter blur-2xl"></div>
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
            <Award className="h-4.5 w-4.5 text-amber-400" />
          </div>
          <div>
            <h4 className="text-[9px] font-extrabold tracking-widest text-amber-400 uppercase">Chef's Signature Selection</h4>
            <h3 className="text-sm font-bold text-white">The Epic of Sea Bass</h3>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          {/* Chef Photo Mockup */}
          <div className="relative w-20 h-24 rounded-2xl overflow-hidden shrink-0 border border-slate-850">
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop&q=80" 
              alt="Chef Rossi" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 py-0.5 text-center text-[7px] font-bold text-amber-400 font-mono tracking-tight">
              Chef Rossi
            </div>
          </div>

          <div className="space-y-1.5 flex-1">
            <p className="text-[11px] text-slate-300 leading-relaxed italic">
              "We sear our Sea Bass skin with high thermal precision, creating a golden crust that traps delicate savory oils, offset by fresh hand-infused lemongrass."
            </p>
            <div className="flex gap-2 items-center text-[9px] text-slate-400">
              <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-[8px] font-mono">
                🕒 18 Mins
              </span>
              <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-[8px] font-mono">
                🔥 420 Kcal
              </span>
            </div>
          </div>
        </div>

        {/* Story Ingredients */}
        <div className="pt-2 border-t border-slate-800/40">
          <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Master Ingredients</p>
          <div className="flex flex-wrap gap-1">
            {['Sea Bass', 'Lemongrass dashi', 'Ginger', 'Cashew cream', 'Edamame pod'].map((ing, i) => (
              <span key={i} className="text-[8px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/10 px-2 py-0.5 rounded-full">
                ✓ {ing}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4. PREMIUM UPGRADED SLIDER FOR FEATURED ITEMS (Requirement 4) */}
      <div className="space-y-3 pl-4">
        <div className="flex justify-between items-center pr-4">
          <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">
            Signature Chef Specials
          </h3>
          <button 
            onClick={onOrderNow}
            className="text-[10px] text-amber-400 font-bold flex items-center gap-0.5 cursor-pointer hover:underline"
          >
            See Menu <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-2 pr-4 scrollbar-none snap-x snap-mandatory">
          {featuredItems.map((item) => {
            const isFav = !!wishlisted[item.id];
            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="w-56 shrink-0 bg-slate-900/80 border border-slate-850 rounded-3xl overflow-hidden shadow-lg flex flex-col snap-start relative group"
              >
                {/* Heart Button Overlay */}
                <button
                  onClick={(e) => toggleWishlist(item.id, e)}
                  className="absolute top-3 left-3 z-20 w-8 h-8 rounded-full bg-slate-950/70 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                >
                  <Heart className={`h-4.5 w-4.5 transition-all ${isFav ? 'text-rose-500 fill-rose-500 scale-110' : 'text-slate-300'}`} />
                </button>

                {/* Badges container */}
                <div className="absolute top-3 right-3 z-20 flex flex-col gap-1 items-end">
                  {item.isBestseller && (
                    <span className="text-[7.5px] font-black uppercase bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full shadow-md">
                      Bestseller
                    </span>
                  )}
                  {item.isChefSpecial && (
                    <span className="text-[7.5px] font-black uppercase bg-blue-500 text-white px-2 py-0.5 rounded-full shadow-md">
                      Chef Choice
                    </span>
                  )}
                </div>

                {/* Dish image with slight zoom on hover */}
                <div className="relative h-32 w-full overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-slate-300 font-mono text-[8px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                    <span>⏱ {item.cookingTime || 12}m</span>
                    <span>•</span>
                    <span>🔥 {item.calories || 450} kcal</span>
                  </div>
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <div className="flex justify-between items-center gap-1">
                      <span className={`text-[7.5px] font-black uppercase px-2 py-0.5 rounded-md border ${
                        item.vegType === 'Veg' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        {item.vegType === 'Veg' ? '🟢 Veg' : '🔴 Non-Veg'}
                      </span>
                      <div className="flex items-center gap-0.5 text-amber-400 font-bold font-mono text-[9px]">
                        <Star className="h-2.5 w-2.5 fill-current" /> {item.rating || 4.9}
                      </div>
                    </div>

                    <h4 className="text-xs font-bold text-white line-clamp-1 mt-1.5 group-hover:text-amber-400 transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed mt-0.5">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-slate-800/40">
                    <div className="flex flex-col">
                      <span className="text-[8px] text-slate-500 uppercase font-mono tracking-tight">Price</span>
                      <span className="text-xs font-black text-amber-400">${item.price.toFixed(2)}</span>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={onOrderNow}
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-[9px] font-extrabold rounded-lg cursor-pointer transition-colors shadow-sm"
                    >
                      Configure
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 5. GUEST TESTIMONIALS SLIDER (Requirement 11) */}
      <div className="space-y-3 px-4">
        <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">
          Client Reviews
        </h3>
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory">
          {reviews.map((rev, idx) => (
            <div
              key={rev.id || idx}
              className="w-72 shrink-0 p-4 bg-slate-900/50 border border-slate-850 rounded-2xl space-y-2 snap-start shrink-0"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-bold text-amber-400 text-xs uppercase shrink-0">
                    {rev.customerName.slice(0, 2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-[10.5px] font-bold text-white">{rev.customerName}</h4>
                      <span className="text-[7.5px] bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 font-extrabold px-1.5 py-0.2 rounded-full uppercase">Verified</span>
                    </div>
                    <span className="text-[8px] text-slate-500 font-mono">Dined recently</span>
                  </div>
                </div>
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-2.5 w-2.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-[10.5px] text-slate-300 leading-relaxed italic">
                "{rev.comment}"
              </p>
              <div className="flex justify-between items-center text-[8px] text-slate-500 font-mono pt-1 border-t border-slate-850/40">
                <span>{new Date(rev.timestamp).toLocaleDateString()}</span>
                <span className="text-amber-500/80 flex items-center gap-0.5 font-bold">
                  <ThumbsUp className="h-2 w-2" /> +{rev.loyaltyPoints} points
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. LUXURY PREMIUM FOOTER (Requirement 13) */}
      <footer className="mx-4 p-5 bg-[#08090D] border border-slate-900 rounded-3xl space-y-6 text-slate-400 text-[11px] leading-relaxed">
        
        {/* Brand & Newsletter */}
        <div className="space-y-3.5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-amber-500 flex items-center justify-center font-black text-slate-950 text-xs">
              G
            </div>
            <h4 className="font-extrabold text-white text-xs tracking-wider">GUSTO LAB</h4>
          </div>
          <p className="text-[10.5px] text-slate-400">
            Connecting gourmands with curated scientific culinary delights. Designed to elevate daily dining with pure excellence.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="space-y-2">
            <label className="text-[9.5px] font-bold uppercase text-slate-500 tracking-wider">Join The Connoisseur Club</label>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Connoisseur email address..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-500"
              />
              <button 
                type="submit"
                className="px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs cursor-pointer"
              >
                Join
              </button>
            </div>
            {newsletterSubscribed && (
              <p className="text-[9.5px] text-emerald-400 font-bold">✓ Welcome to the elite tier! Exclusive invitations sent shortly.</p>
            )}
          </form>
        </div>

        {/* Dynamic Opening Hours */}
        <div className="space-y-2 border-t border-slate-900 pt-4">
          <h5 className="text-[9.5px] font-black uppercase text-slate-500 tracking-wider">Opening Hours</h5>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div>
              <p className="font-bold text-white">Monday - Friday</p>
              <p>11:00 AM - 11:30 PM</p>
            </div>
            <div>
              <p className="font-bold text-white">Saturday - Sunday</p>
              <p>11:00 AM - 01:00 AM</p>
            </div>
          </div>
        </div>

        {/* Quick Contacts & Map Link */}
        <div className="space-y-2 border-t border-slate-900 pt-4">
          <h5 className="text-[9.5px] font-black uppercase text-slate-500 tracking-wider">Location & Contact</h5>
          <p className="text-white font-bold">Malad West, Mumbai, India</p>
          <div className="flex items-center gap-1 text-slate-300">
            <span>📞</span> <span>+91 9137650934</span>
          </div>
          <div className="flex items-center gap-1 text-slate-300">
            <span>✉️</span> <span>concierge@gustolab.in</span>
          </div>
        </div>

        {/* Social Icons & Bottom copyright */}
        <div className="pt-4 border-t border-slate-900 flex justify-between items-center text-[9px] font-mono">
          <span>© 2026 Gusto Lab. All rights reserved.</span>
          <div className="flex gap-2.5">
            <a href="#" className="hover:text-amber-400 transition-colors" aria-label="Instagram"><Instagram className="h-3.5 w-3.5" /></a>
            <a href="#" className="hover:text-amber-400 transition-colors" aria-label="Twitter"><Twitter className="h-3.5 w-3.5" /></a>
            <a href="#" className="hover:text-amber-400 transition-colors" aria-label="Facebook"><Facebook className="h-3.5 w-3.5" /></a>
          </div>
        </div>

      </footer>

    </div>
  );
}
