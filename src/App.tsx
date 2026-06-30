import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ChefHat, ShoppingBag, Calendar, MapPin, 
  Home, Shield, LogIn, Lock, RefreshCw, X, ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Customer Facing Pages
import CustomerHome from './components/CustomerHome';
import CustomerMenu from './components/CustomerMenu';
import CustomerCart from './components/CustomerCart';
import CustomerReserve from './components/CustomerReserve';
import CustomerContact from './components/CustomerContact';

// Staff Operations Page
import StaffOperations from './components/StaffOperations';

// Existing Administrative Tab Components
import DashboardTab from './components/DashboardTab';
import AIPredictorTab from './components/AIPredictorTab';
import POSTab from './components/POSTab';
import OrdersTab from './components/OrdersTab';
import KitchenTab from './components/KitchenTab';
import TablesTab from './components/TablesTab';
import InventoryTab from './components/InventoryTab';
import MenuTab from './components/MenuTab';
import EmployeesTab from './components/EmployeesTab';
import ReportsTab from './components/ReportsTab';
import SettingsTab from './components/SettingsTab';

import { User as UserType, MenuItem, Table, FeedbackReview, OrderItem } from './types';

export default function App() {
  // Cinematic intro overlay state
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3800);
    return () => clearTimeout(timer);
  }, []);

  // Current active customer tab
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'cart' | 'reserve' | 'contact' | 'operations'>('home');
  // Current active staff sub-tab
  const [currentSubTab, setCurrentSubTab] = useState<string>('dashboard');
  
  // Local state replicas synced from our mock API server
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [tables, setTables] = useState<Table[]>([]);
  const [reviews, setReviews] = useState<FeedbackReview[]>([]);
  
  // Shopping cart dictionary { [itemId]: quantity }
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Logged-in Staff User
  const [user, setUser] = useState<UserType | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Login form credentials
  const [loginUsername, setLoginUsername] = useState('admin');
  const [loginPassword, setLoginPassword] = useState('admin123');
  const [loginRole, setLoginRole] = useState<'Admin' | 'Manager' | 'Cashier' | 'Chef' | 'Waiter' | 'Customer'>('Admin');
  const [errorMsg, setErrorMsg] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Sync state helpers
  const loadAllData = async () => {
    try {
      const mRes = await fetch('/api/menu');
      const mData = await mRes.json();
      setMenuItems(mData || []);

      const tRes = await fetch('/api/tables');
      const tData = await tRes.json();
      setTables(tData || []);

      const rRes = await fetch('/api/feedback');
      const rData = await rRes.json();
      setReviews(rData || []);
    } catch (err) {
      console.error("Failed to load mock API collections: ", err);
    }
  };

  useEffect(() => {
    // Initial mount load
    loadAllData();

    // Check for saved staff session
    const savedUser = localStorage.getItem('restaurantos_user');
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        setUser(u);
        if (u.role === 'Chef') setCurrentSubTab('kitchen');
        else setCurrentSubTab('dashboard');
      } catch (e) {
        localStorage.removeItem('restaurantos_user');
      }
    }
  }, []);

  // Cart operations
  const handleAddToCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart(prev => {
      const current = prev[itemId] || 0;
      if (current <= 1) {
        const updated = { ...prev };
        delete updated[itemId];
        return updated;
      }
      return {
        ...prev,
        [itemId]: current - 1
      };
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const handlePlaceOrder = async (orderPayload: {
    type: 'Dine-In' | 'Takeaway';
    tableId: number | null;
    items: OrderItem[];
    notes: string;
    subtotal: number;
    tax: number;
    total: number;
    customerName: string;
  }) => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    const data = await res.json();
    loadAllData();
    return data;
  };

  const handleReserveTable = async (tableId: number, guestName: string) => {
    const res = await fetch(`/api/tables/${tableId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status: 'Reserved',
        currentCustomerName: guestName
      })
    });
    const data = await res.json();
    loadAllData();
    return data;
  };

  const handleSubmitFeedback = async (payload: { customerName: string; rating: number; comment: string }) => {
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    loadAllData();
    return data;
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword,
          role: loginRole
        })
      });

      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        localStorage.setItem('restaurantos_user', JSON.stringify(data.user));
        setShowLoginModal(false);
        
        // Logical default operations tab
        if (data.user.role === 'Chef') {
          setCurrentSubTab('kitchen');
        } else {
          setCurrentSubTab('dashboard');
        }
        setActiveTab('operations');
      } else {
        setErrorMsg(data.message || 'Invalid credentials or matching roles.');
      }
    } catch (err) {
      setErrorMsg('Cannot establish connection to server. Please ensure standard ports are open.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('restaurantos_user');
    setActiveTab('home');
  };

  // Helper for cart items badge count
  let cartBadgeCount = 0;
  for (const itemId in cart) {
    cartBadgeCount += cart[itemId] || 0;
  }

  // Render original subviews for administrative tasks inside StaffOperations
  const renderActiveSubView = () => {
    switch (currentSubTab) {
      case 'dashboard':
        return <DashboardTab />;
      case 'ai':
        return <AIPredictorTab />;
      case 'pos':
        return <POSTab />;
      case 'orders':
        return <OrdersTab />;
      case 'kitchen':
        return <KitchenTab />;
      case 'tables':
        return <TablesTab />;
      case 'inventory':
        return <InventoryTab />;
      case 'menu':
        return <MenuTab />;
      case 'employees':
        return <EmployeesTab />;
      case 'reports':
        return <ReportsTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <DashboardTab />;
    }
  };

  const renderActiveMainView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <CustomerHome
            onOrderNow={() => setActiveTab('menu')}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setActiveTab('menu');
            }}
            featuredItems={menuItems.filter(i => i.isFavorite)}
            reviews={reviews}
          />
        );
      case 'menu':
        return (
          <CustomerMenu
            menuItems={menuItems}
            cart={cart}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'cart':
        return (
          <CustomerCart
            cart={cart}
            menuItems={menuItems}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onPlaceOrder={handlePlaceOrder}
          />
        );
      case 'reserve':
        return (
          <CustomerReserve
            tables={tables}
            onReserveTable={handleReserveTable}
          />
        );
      case 'contact':
        return (
          <CustomerContact
            reviews={reviews}
            onSubmitFeedback={handleSubmitFeedback}
            onShowStaffLogin={() => {
              setErrorMsg('');
              setShowLoginModal(true);
            }}
            isLoggedIn={!!user}
            onLogout={handleLogout}
          />
        );
      case 'operations':
        if (!user) {
          return (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
              <Lock className="h-10 w-10 text-amber-500 animate-pulse" />
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-white">Staff Authentication Required</h3>
                <p className="text-xs text-slate-500 max-w-xs">Please access the staff secure gate via the Contact page or login using authorized credentials.</p>
              </div>
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-5 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs cursor-pointer hover:bg-amber-400"
              >
                Sign In Staff Session
              </button>
            </div>
          );
        }
        return (
          <StaffOperations
            user={user}
            onLogout={handleLogout}
            currentSubTab={currentSubTab}
            setCurrentSubTab={setCurrentSubTab}
            renderActiveView={renderActiveSubView}
          />
        );
      default:
        return <CustomerHome onOrderNow={() => setActiveTab('menu')} onSelectCategory={() => {}} featuredItems={[]} reviews={[]} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#07080C] text-slate-100 flex justify-center font-sans overflow-x-hidden antialiased selection:bg-amber-500 selection:text-slate-900">
      
      {/* PREMIUM CINEMATIC INTRO SCREEN */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 bg-[#050608] z-50 flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Dynamic Light Particles & Orbs */}
            <div className="absolute inset-0 pointer-events-none">
              <motion.div 
                animate={{
                  scale: [1, 1.25, 0.95, 1.15],
                  x: [0, 25, -20, 10],
                  y: [0, -30, 20, -10],
                  opacity: [0.3, 0.5, 0.25, 0.35],
                }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-amber-500/10 blur-[90px]"
              />
              <motion.div 
                animate={{
                  scale: [1.15, 0.9, 1.3, 1.05],
                  x: [0, -35, 15, -15],
                  y: [0, 25, -15, 20],
                  opacity: [0.2, 0.45, 0.25, 0.35],
                }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-amber-600/10 blur-[100px]"
              />
            </div>

            {/* Classic Gold Frame Accents */}
            <div className="absolute inset-6 border border-slate-900/40 rounded-3xl pointer-events-none flex items-center justify-center">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
            </div>

            {/* Core Cinematic Logo & Branding */}
            <div className="text-center z-10 px-8 space-y-6 flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -25 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-[0_0_60px_rgba(245,158,11,0.22)] relative"
              >
                <ChefHat className="h-9 w-9 text-slate-950 stroke-[2.2]" />
                <div className="absolute inset-0 rounded-2xl bg-white/10 blur-md scale-105 animate-pulse" />
              </motion.div>

              <div className="space-y-3.5">
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-3xl font-bold tracking-[0.22em] text-white uppercase ml-[0.22em]"
                >
                  GUSTO LAB
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1, duration: 1.4 }}
                  className="text-[10px] font-mono tracking-[0.38em] text-amber-400 uppercase ml-[0.38em]"
                >
                  Taste Beyond Expectations
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.4, scale: 1 }}
                transition={{ delay: 1.7, duration: 1.2 }}
                className="pt-4 flex flex-col items-center space-y-1.5"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[8px] font-mono tracking-widest text-slate-500">SINCE 2026</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Immersive Mobile Webpage Frame (Centers beautifully on Desktop, takes 100% space on Mobile) */}
      <div className="w-full max-w-[480px] min-h-screen bg-[#0A0B0F] flex flex-col relative shadow-2xl border-x border-slate-900/60 overflow-x-hidden pb-16">

        {/* 1. BRAND HEADER BAR (Only visible on customer facing views for clean brand presentation) */}
        {activeTab !== 'operations' && (
          <header className="sticky top-0 bg-[#0F1117]/85 backdrop-blur-md px-4 py-3 border-b border-slate-900 flex justify-between items-center z-30 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-amber-500 flex items-center justify-center font-black text-slate-950 text-xs">
                G
              </div>
              <div>
                <h1 className="font-extrabold text-white text-xs tracking-tight flex items-center gap-1.5">
                  Gusto Lab <span className="text-[7.5px] bg-amber-500/15 border border-amber-500/20 text-amber-400 font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider">Mobile</span>
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {user ? (
                <button
                  onClick={() => setActiveTab('operations')}
                  className="text-[9px] font-extrabold uppercase bg-blue-600/10 border border-blue-500/20 text-blue-400 px-2 py-1 rounded-xl flex items-center gap-1 cursor-pointer"
                >
                  <Shield className="h-3 w-3" /> Ops Center
                </button>
              ) : (
                <span className="text-[8.5px] font-mono text-slate-500 font-bold bg-slate-950 px-2 py-1 rounded-lg border border-slate-900">
                  Seat: Table #4
                </span>
              )}
            </div>
          </header>
        )}

        {/* 2. CORE VIEWPORT */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {renderActiveMainView()}
        </main>

        {/* 3. STICKY MATERIAL BOTTOM NAVIGATION BAR */}
        <nav className="fixed bottom-0 max-w-[480px] w-full bg-[#0F1117]/95 backdrop-blur-md border-t border-slate-900 h-16 flex justify-around items-center z-30 px-2 pb-1">
          {(() => {
            const navItems: { id: string; label: string; icon: any; badge?: number }[] = [
              { id: 'home', label: 'Home', icon: Home },
              { id: 'menu', label: 'Menu', icon: ChefHat },
              { id: 'cart', label: 'Basket', icon: ShoppingBag, badge: cartBadgeCount },
              { id: 'reserve', label: 'Reserve', icon: Calendar },
              { id: 'contact', label: 'Contact', icon: MapPin },
              ...(user ? [{ id: 'operations', label: 'Staff Desk', icon: Shield }] : [])
            ];
            return navItems.map(tab => {
              const Icon = tab.icon;
              const isSel = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex flex-col items-center justify-center flex-1 py-1 transition-all cursor-pointer relative ${
                    isSel ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <div className="relative">
                    <Icon className="h-[18px] w-[18px]" />
                    {!!tab.badge && tab.badge > 0 && (
                      <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white font-mono text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-bounce">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[8.5px] font-bold mt-1 tracking-tight">{tab.label}</span>
                  {isSel && (
                    <motion.div 
                      layoutId="activeTabIndicator" 
                      className="absolute bottom-0 w-8 h-0.5 bg-amber-400 rounded-full"
                    />
                  )}
                </button>
              );
            });
          })()}
        </nav>

        {/* 4. MODAL POPUP FOR STAFF AUTHENTICATION */}
        <AnimatePresence>
          {showLoginModal && (
            <div className="absolute inset-0 bg-black/90 z-50 flex items-center justify-center p-5">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-sm bg-[#111322] border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setShowLoginModal(false)}
                  className="absolute top-4 right-4 text-slate-500 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="text-center space-y-1.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white text-lg mx-auto shadow-xl shadow-blue-600/10">
                    R
                  </div>
                  <h3 className="text-sm font-extrabold text-white">Staff Operations Terminal</h3>
                  <p className="text-[10px] text-slate-500 uppercase font-mono tracking-widest">Sign-In Gateway</p>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] text-center font-bold rounded-xl leading-normal">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-4 text-[10px]">
                  <div>
                    <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Select Desk Role</label>
                    <select
                      value={loginRole}
                      onChange={(e) => {
                        const val = e.target.value as any;
                        setLoginRole(val);
                        if (val === 'Admin' || val === 'Manager') {
                          setLoginUsername('admin');
                          setLoginPassword('admin123');
                        } else if (val === 'Chef') {
                          setLoginUsername('chef');
                          setLoginPassword('chef123');
                        } else if (val === 'Customer') {
                          setLoginUsername('guest');
                          setLoginPassword('guest123');
                        } else {
                          setLoginUsername('cashier');
                          setLoginPassword('cashier123');
                        }
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="Admin">Administrator Desk (Full Access)</option>
                      <option value="Manager">Restaurant Manager</option>
                      <option value="Cashier">POS Cashier counter</option>
                      <option value="Chef">Kitchen Executive Chef</option>
                      <option value="Waiter">Floor Staff / Waiter</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Username</label>
                    <input
                      type="text"
                      required
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Password</label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-700 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isAuthenticating}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                  >
                    {isAuthenticating ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" /> Authorizing Session...
                      </>
                    ) : (
                      <>
                        <LogIn className="h-4 w-4" /> Initialize Desk Session
                      </>
                    )}
                  </button>
                </form>

                {/* Demonstration Footnote */}
                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/60 text-[8px] font-mono text-slate-500 text-center space-y-1">
                  <p className="text-blue-400 font-extrabold uppercase">Demo Credentials</p>
                  <p>Admin: admin / admin123 | Chef: chef / chef123</p>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
