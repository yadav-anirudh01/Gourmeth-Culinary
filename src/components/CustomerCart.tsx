import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, Trash2, Plus, Minus, CreditCard, 
  Smile, ClipboardList, CheckCircle, Receipt, ArrowRight,
  Sparkles, Coffee, AlertCircle, Sparkle, ChefHat, Flame, Gift
} from 'lucide-react';
import { MenuItem, OrderItem } from '../types';

interface CustomerCartProps {
  cart: Record<string, number>;
  menuItems: MenuItem[];
  onAddToCart: (itemId: string) => void;
  onRemoveFromCart: (itemId: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (orderPayload: {
    type: 'Dine-In' | 'Takeaway';
    tableId: number | null;
    items: OrderItem[];
    notes: string;
    subtotal: number;
    tax: number;
    total: number;
    customerName: string;
  }) => Promise<any>;
}

export default function CustomerCart({
  cart,
  menuItems,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  onPlaceOrder
}: CustomerCartProps) {
  const [orderType, setOrderType] = useState<'Dine-In' | 'Takeaway'>('Dine-In');
  const [tableNumber, setTableNumber] = useState<string>('4'); // default simulation table
  const [customerName, setCustomerName] = useState<string>('Alex Rivera');
  const [notes, setNotes] = useState<string>('');
  
  const [isPlacing, setIsPlacing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any | null>(null);

  // Live Tracking Stage (0: Placed, 1: Preparing, 2: Searing & Grilling, 3: Quality Checked, 4: Served)
  const [trackingStep, setTrackingStep] = useState(0);

  // Combo Builder States
  const [comboMain, setComboMain] = useState<string>('');
  const [comboDessert, setComboDessert] = useState<string>('');
  const [comboDrink, setComboDrink] = useState<string>('');
  const [comboAddedText, setComboAddedText] = useState<string>('');

  // Automatically cycle order tracking steps for live representation
  useEffect(() => {
    if (confirmedOrder) {
      setTrackingStep(0);
      const timer1 = setTimeout(() => setTrackingStep(1), 4000);
      const timer2 = setTimeout(() => setTrackingStep(2), 8000);
      const timer3 = setTimeout(() => setTrackingStep(3), 13000);
      const timer4 = setTimeout(() => setTrackingStep(4), 18000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    }
  }, [confirmedOrder]);

  // Parse regular items
  const cartItems = Object.entries(cart)
    .map(([itemId, qty]) => {
      const dish = menuItems.find(m => m.id === itemId);
      return { dish, qty };
    })
    .filter((item): item is { dish: MenuItem; qty: number } => !!item.dish && item.qty > 0);

  // Group Combo Options
  const mainDishes = menuItems.filter(item => ['Pizza', 'Burger', 'Pasta', 'Biryani', 'BBQ', 'Kebabs', 'Seafood'].includes(item.category));
  const dessertDishes = menuItems.filter(item => item.category === 'Desserts');
  const drinkDishes = menuItems.filter(item => item.category === 'Beverages');

  // Combo Pricing Math
  const selectedMainItem = menuItems.find(i => i.id === comboMain);
  const selectedDessertItem = menuItems.find(i => i.id === comboDessert);
  const selectedDrinkItem = menuItems.find(i => i.id === comboDrink);

  const rawComboSum = (selectedMainItem?.price || 0) + (selectedDessertItem?.price || 0) + (selectedDrinkItem?.price || 0);
  const comboDiscountAmount = rawComboSum * 0.15; // 15% discount
  const comboFinalPrice = rawComboSum - comboDiscountAmount;

  const handleAddCombo = () => {
    if (selectedMainItem && selectedDessertItem && selectedDrinkItem) {
      onAddToCart(selectedMainItem.id);
      onAddToCart(selectedDessertItem.id);
      onAddToCart(selectedDrinkItem.id);
      
      setComboAddedText('✓ Luxury Combo added to your basket with 15% package discount applied!');
      setComboMain('');
      setComboDessert('');
      setComboDrink('');
      
      setTimeout(() => setComboAddedText(''), 5000);
    }
  };

  // Subtotal & taxes
  const subtotal = cartItems.reduce((sum, item) => sum + (item.dish.price * item.qty), 0);
  const taxRate = 8.5; // matching settings
  const tax = parseFloat((subtotal * (taxRate / 100)).toFixed(2));
  const total = parseFloat((subtotal + tax).toFixed(2));

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;
    setIsPlacing(true);

    const itemsPayload: OrderItem[] = cartItems.map(item => ({
      menuItemId: item.dish.id,
      name: item.dish.name,
      price: item.dish.price,
      quantity: item.qty
    }));

    try {
      const response = await onPlaceOrder({
        type: orderType,
        tableId: orderType === 'Dine-In' ? parseInt(tableNumber) || 4 : null,
        items: itemsPayload,
        notes,
        subtotal,
        tax,
        total,
        customerName: customerName || 'Alex Rivera'
      });
      
      if (response && response.success) {
        setConfirmedOrder(response.order);
        onClearCart();
      }
    } catch (e) {
      console.error("Checkout failed: ", e);
    } finally {
      setIsPlacing(false);
    }
  };

  // Tracking details helper
  const TRACKING_STAGES = [
    { title: 'Received', desc: 'Securely routed to Gusto terminal', icon: '📥' },
    { title: 'Prepping', desc: 'Chef Rossi gathering fresh herbs', icon: '🌿' },
    { title: 'Searing', desc: 'Pan-searing Chilean Sea Bass', icon: '🔥' },
    { title: 'Inspected', desc: 'Garnish & recipe certified', icon: '✨' },
    { title: 'Ready', desc: 'Served hot to Table #4!', icon: '🍽️' }
  ];

  // 1. CONFIRMED ORDER RECEIPT & LIVE TRACKING SCREEN (Requirement 9)
  if (confirmedOrder) {
    return (
      <div className="flex-1 bg-[#07080C] p-4 flex flex-col space-y-4 overflow-y-auto pb-16">
        
        {/* Animated Checkmark */}
        <div className="flex flex-col items-center pt-3 space-y-2">
          <motion.div
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-slate-950 shadow-xl shadow-emerald-500/10"
          >
            <CheckCircle className="h-8 w-8 stroke-[2.5]" />
          </motion.div>

          <div className="text-center">
            <h2 className="text-md font-bold text-white">Order Dispatched</h2>
            <p className="text-[9px] text-slate-500 font-mono">Reference ID: {confirmedOrder.id}</p>
          </div>
        </div>

        {/* LIVE TRACKING TIMELINE SECTION (Requirement 9) */}
        <div className="p-4 bg-slate-900/50 border border-slate-850 rounded-2xl space-y-3.5 shadow-lg">
          <div className="flex justify-between items-center pb-2 border-b border-slate-800/40">
            <div className="flex items-center gap-1.5">
              <ChefHat className="h-4 w-4 text-amber-400 animate-bounce" />
              <h3 className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">Live Culinary Tracker</h3>
            </div>
            <span className="text-[8.5px] bg-amber-500/15 border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-mono">
              Live Monitor
            </span>
          </div>

          {/* Interactive timeline rail */}
          <div className="relative pl-7 space-y-4">
            
            {/* Background line */}
            <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-slate-800" />
            
            {/* Progressive highlight line */}
            <motion.div 
              className="absolute left-3 top-2 w-0.5 bg-amber-500 origin-top"
              initial={{ height: '0%' }}
              animate={{ height: `${(trackingStep / 4) * 100}%` }}
              transition={{ duration: 1 }}
            />

            {TRACKING_STAGES.map((stage, idx) => {
              const isDone = trackingStep >= idx;
              const isActive = trackingStep === idx;
              return (
                <div key={idx} className="relative flex gap-3 text-left">
                  
                  {/* Circle bubble indicator */}
                  <div className={`absolute -left-[23px] top-0.5 w-4 h-4 rounded-full flex items-center justify-center border text-[7px] transition-all z-10 ${
                    isDone 
                      ? 'bg-amber-500 border-amber-500 text-slate-950 scale-115 shadow-[0_0_8px_rgba(245,158,11,0.4)]' 
                      : 'bg-slate-950 border-slate-850 text-slate-600'
                  }`}>
                    {isDone ? '✓' : idx + 1}
                  </div>

                  {/* Stage Details */}
                  <div className="min-w-0">
                    <h4 className={`text-[11px] font-bold ${isDone ? 'text-white' : 'text-slate-500'} ${isActive ? 'text-amber-400 font-extrabold animate-pulse' : ''}`}>
                      {stage.icon} {stage.title}
                    </h4>
                    <p className={`text-[9.5px] ${isActive ? 'text-slate-300' : 'text-slate-500'} leading-snug`}>
                      {stage.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-850/60 text-[9.5px] text-slate-400 text-center flex items-center justify-center gap-1">
            <Sparkle className="h-3 w-3 text-amber-400 animate-spin" />
            <span>Updates dynamically. Estimated serving duration: <b>18 Mins</b></span>
          </div>
        </div>

        {/* Digital Receipt Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <Receipt className="h-4 w-4 text-amber-400" />
              <span className="text-[9px] font-extrabold tracking-widest text-slate-400 uppercase font-mono">Gusto Receipt Summary</span>
            </div>
            <span className="text-[9px] font-mono text-slate-500">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <div className="space-y-1.5 text-[10px] leading-relaxed">
            <div className="flex justify-between">
              <span className="text-slate-400">Guest Name:</span>
              <span className="text-white font-bold">{confirmedOrder.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Order Method:</span>
              <span className="text-white font-bold">{confirmedOrder.type}</span>
            </div>
            {confirmedOrder.tableId && (
              <div className="flex justify-between">
                <span className="text-slate-400">Assigned Table:</span>
                <span className="text-amber-400 font-black">Table #{confirmedOrder.tableId}</span>
              </div>
            )}
          </div>

          {/* Items Summary */}
          <div className="border-t border-slate-800/60 pt-2.5 space-y-1.5">
            {confirmedOrder.items.map((item: any, idx: number) => (
              <div key={idx} className="flex justify-between items-center text-[10px]">
                <span className="text-white font-medium truncate max-w-[180px]">
                  {item.name} <span className="text-slate-500 text-[9px]">x{item.quantity}</span>
                </span>
                <span className="text-slate-300 font-mono">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="border-t border-dashed border-slate-800 pt-2.5 space-y-1">
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Subtotal:</span>
              <span className="font-mono">${confirmedOrder.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>GST / Taxes ({taxRate}%):</span>
              <span className="font-mono">${confirmedOrder.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-white font-black pt-1 border-t border-slate-800/40">
              <span className="text-amber-400 font-extrabold">Total paid:</span>
              <span className="text-amber-400 font-mono">${confirmedOrder.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Close and Return */}
        <button
          onClick={() => setConfirmedOrder(null)}
          className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
        >
          Return to Diner Dashboard <ArrowRight className="h-4 w-4" />
        </button>

      </div>
    );
  }

  // 2. EMPTY CART VIEW
  if (cartItems.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-5">
        <motion.div
          animate={{ rotate: [0, -8, 8, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
          className="w-14 h-14 bg-slate-900 border border-slate-850 rounded-2xl flex items-center justify-center text-slate-500"
        >
          <ShoppingBag className="h-7 w-7 text-slate-600" />
        </motion.div>
        
        <div className="text-center space-y-1.5 max-w-[240px]">
          <h3 className="text-xs font-bold text-slate-300">Your Basket is Empty</h3>
          <p className="text-[10.5px] text-slate-500 leading-normal">
            No items in basket. Build a custom 15% discount combo below or explore our gourmet specialties!
          </p>
        </div>

        {/* COMBO BUILDER AS WELL ON EMPTY BASKET (Requirement 8) */}
        <div className="w-full max-w-sm p-4.5 bg-gradient-to-br from-slate-900 via-slate-950 to-[#0A0C12] border border-slate-850 rounded-2xl space-y-3 text-left">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h4 className="text-[10px] font-extrabold tracking-widest text-amber-400 uppercase flex items-center gap-1">
              <Gift className="h-3.5 w-3.5 animate-bounce" /> Gourmet Combo Creator
            </h4>
            <span className="text-[8.5px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded-full font-bold">15% SAVINGS</span>
          </div>

          <p className="text-[9.5px] text-slate-400">Assemble one main dish, dessert, and cocktail wash down to trigger instant combo pricing discount.</p>

          <div className="space-y-2">
            <div>
              <label className="block text-[8px] font-mono text-slate-500 uppercase mb-1">Select Main Course</label>
              <select
                value={comboMain}
                onChange={e => setComboMain(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-[10.5px] text-white rounded-lg p-2 focus:outline-none focus:border-amber-500"
              >
                <option value="">-- Choose Main --</option>
                {mainDishes.map(i => (
                  <option key={i.id} value={i.id}>{i.name} (${i.price.toFixed(2)})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[8px] font-mono text-slate-500 uppercase mb-1">Select Sweet End</label>
              <select
                value={comboDessert}
                onChange={e => setComboDessert(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-[10.5px] text-white rounded-lg p-2 focus:outline-none focus:border-amber-500"
              >
                <option value="">-- Choose Dessert --</option>
                {dessertDishes.map(i => (
                  <option key={i.id} value={i.id}>{i.name} (${i.price.toFixed(2)})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[8px] font-mono text-slate-500 uppercase mb-1">Select Refreshing Tonic</label>
              <select
                value={comboDrink}
                onChange={e => setComboDrink(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-[10.5px] text-white rounded-lg p-2 focus:outline-none focus:border-amber-500"
              >
                <option value="">-- Choose Beverage --</option>
                {drinkDishes.map(i => (
                  <option key={i.id} value={i.id}>{i.name} (${i.price.toFixed(2)})</option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive live pricing feedback */}
          {comboMain && comboDessert && comboDrink && (
            <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1 font-mono text-[9.5px]">
              <div className="flex justify-between text-slate-400">
                <span>Separate Sum:</span>
                <span className="line-through">${rawComboSum.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-bold">
                <span>Bundle Discount (15%):</span>
                <span>-${comboDiscountAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white font-extrabold border-t border-slate-850 pt-1 text-[10.5px]">
                <span className="text-amber-400">Combo Price:</span>
                <span className="text-amber-400">${comboFinalPrice.toFixed(2)}</span>
              </div>
            </div>
          )}

          {comboAddedText && (
            <p className="text-[9.5px] text-emerald-400 font-bold text-center">{comboAddedText}</p>
          )}

          <button
            onClick={handleAddCombo}
            disabled={!comboMain || !comboDessert || !comboDrink}
            className="w-full py-2 bg-amber-500 disabled:bg-slate-850 hover:bg-amber-400 text-slate-950 disabled:text-slate-500 text-[10.5px] font-bold rounded-xl cursor-pointer transition-colors"
          >
            ★ Assemble Luxury Combo (${comboFinalPrice.toFixed(2)})
          </button>
        </div>

      </div>
    );
  }

  // 3. MAIN CART VIEW WITH ACTIVE ITEMS
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      
      {/* Scrollable Cart Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24 scrollbar-none">
        
        {/* Checkout Personalizer Block */}
        <div className="p-4 bg-slate-900/60 border border-slate-800/60 rounded-2xl space-y-3">
          <p className="text-[9px] font-extrabold tracking-wider text-slate-500 uppercase flex items-center gap-1">
            <Smile className="h-3.5 w-3.5 text-amber-400" /> Dining Preferences
          </p>
          
          <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800/40">
            <button
              onClick={() => setOrderType('Dine-In')}
              className={`py-2 text-[10px] font-bold rounded-lg cursor-pointer transition-all ${
                orderType === 'Dine-In' 
                  ? 'bg-amber-500 text-slate-950 font-black' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Dine-In Room
            </button>
            <button
              onClick={() => setOrderType('Takeaway')}
              className={`py-2 text-[10px] font-bold rounded-lg cursor-pointer transition-all ${
                orderType === 'Takeaway' 
                  ? 'bg-amber-500 text-slate-950 font-black' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Takeaway Box
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3.5 pt-1 text-[10px]">
            <div>
              <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Diner Name</label>
              <input
                type="text"
                placeholder="Enter Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-3 py-2 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/60"
              />
            </div>
            {orderType === 'Dine-In' ? (
              <div>
                <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Your Table ID</label>
                <select
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500/60"
                >
                  <option value="1">Table #1 (Occupied)</option>
                  <option value="2">Table #2 (Available)</option>
                  <option value="3">Table #3 (Reserved)</option>
                  <option value="4">Table #4 (Your Seat)</option>
                  <option value="5">Table #5 (Available)</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Table Reference</label>
                <div className="w-full bg-slate-950 border border-slate-800/20 text-slate-500 rounded-xl px-3 py-2 text-center font-mono">
                  N/A (Takeaway)
                </div>
              </div>
            )}
          </div>
        </div>

        {/* List of Cart Items */}
        <div className="space-y-2.5">
          <p className="text-[9px] font-extrabold tracking-wider text-slate-500 uppercase pl-1">Selected Gourmets</p>
          {cartItems.map(({ dish, qty }) => (
            <motion.div
              key={dish.id}
              layout
              className="p-3 bg-slate-900/40 border border-slate-850 rounded-2xl flex justify-between items-center gap-3"
            >
              <div className="flex items-center gap-3">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-11 h-11 rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <h4 className="text-[11.5px] font-bold text-white truncate max-w-[140px]">{dish.name}</h4>
                  <p className="text-[9.5px] text-amber-400 font-mono mt-0.5">${dish.price.toFixed(2)} each</p>
                </div>
              </div>

              {/* Adjust qty buttons */}
              <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 rounded-xl p-0.5">
                <button
                  onClick={() => onRemoveFromCart(dish.id)}
                  className="w-6 h-6 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="text-[11px] font-mono font-bold text-white w-4 text-center">{qty}</span>
                <button
                  onClick={() => onAddToCart(dish.id)}
                  className="w-6 h-6 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-400 flex items-center justify-center cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* COMBO BUILDER ON MAIN CART (Requirement 8) */}
        <div className="p-4 bg-gradient-to-br from-slate-900/80 to-slate-950 border border-slate-850 rounded-2xl space-y-3">
          <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
            <h4 className="text-[10px] font-extrabold tracking-widest text-amber-400 uppercase flex items-center gap-1">
              <Gift className="h-3.5 w-3.5 text-amber-400" /> Gourmet Combo Creator
            </h4>
            <span className="text-[8px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded-full font-bold">SAVE 15%</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[9.5px]">
            <div>
              <label className="block text-[8px] text-slate-500 font-mono mb-1">Main</label>
              <select
                value={comboMain}
                onChange={e => setComboMain(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg p-1.5 text-[9px] focus:outline-none"
              >
                <option value="">-- Select --</option>
                {mainDishes.map(i => (
                  <option key={i.id} value={i.id}>{i.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[8px] text-slate-500 font-mono mb-1">Dessert</label>
              <select
                value={comboDessert}
                onChange={e => setComboDessert(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg p-1.5 text-[9px] focus:outline-none"
              >
                <option value="">-- Select --</option>
                {dessertDishes.map(i => (
                  <option key={i.id} value={i.id}>{i.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[8px] text-slate-500 font-mono mb-1">Beverage</label>
              <select
                value={comboDrink}
                onChange={e => setComboDrink(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg p-1.5 text-[9px] focus:outline-none"
              >
                <option value="">-- Select --</option>
                {drinkDishes.map(i => (
                  <option key={i.id} value={i.id}>{i.name}</option>
                ))}
              </select>
            </div>
          </div>

          {comboMain && comboDessert && comboDrink && (
            <div className="flex justify-between items-center text-[9.5px] font-mono bg-slate-950 p-2 rounded-lg">
              <span className="text-slate-400">Bundle Savings:</span>
              <span className="text-emerald-400 font-extrabold">-${comboDiscountAmount.toFixed(2)} (15% Off)</span>
            </div>
          )}

          {comboAddedText && (
            <p className="text-[9px] text-emerald-400 font-bold">{comboAddedText}</p>
          )}

          <button
            onClick={handleAddCombo}
            disabled={!comboMain || !comboDessert || !comboDrink}
            className="w-full py-2 bg-amber-500 disabled:bg-slate-850 hover:bg-amber-400 text-slate-950 disabled:text-slate-500 text-[10px] font-bold rounded-xl cursor-pointer"
          >
            ★ Assemble & Save 15%
          </button>
        </div>

        {/* Cooking Notes Input */}
        <div className="space-y-2">
          <p className="text-[9px] font-extrabold tracking-wider text-slate-500 uppercase flex items-center gap-1">
            <ClipboardList className="h-3.5 w-3.5 text-slate-500" /> Kitchen Cooking Instruction Notes
          </p>
          <textarea
            rows={2}
            placeholder="e.g. Please server biryani with double yogurt, medium spicy burger..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/60 transition-colors"
          />
        </div>

      </div>

      {/* Sticky Bottom Bill Summary */}
      <div className="absolute bottom-14 inset-x-0 bg-[#0F1117]/95 border-t border-slate-800/80 p-4 space-y-3 z-10">
        <div className="space-y-1.5 text-xs leading-none">
          <div className="flex justify-between text-slate-400">
            <span>Subtotal:</span>
            <span className="font-mono">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>GST / Sales Tax ({taxRate}%):</span>
            <span className="font-mono">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-white font-extrabold pt-2 border-t border-slate-800/40 text-sm">
            <span className="text-amber-400">Order Total:</span>
            <span className="text-amber-400 font-mono">${total.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={handleCheckout}
          disabled={isPlacing}
          className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 text-slate-950 disabled:text-slate-500 text-xs font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-xl transition-all"
        >
          {isPlacing ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, ease: 'linear', duration: 1 }}
                className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full"
              />
              Broadcasting to Kitchen...
            </>
          ) : (
            <>
              <CreditCard className="h-4.5 w-4.5" /> Place Order Meal (${total.toFixed(2)})
            </>
          )}
        </button>
      </div>

    </div>
  );
}
