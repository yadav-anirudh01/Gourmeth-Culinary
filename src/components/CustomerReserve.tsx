import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, Users, Calendar, Clock, Sparkles, CheckCircle2, 
  MapPin, RefreshCw, Star, Armchair, ShieldAlert, Heart, ClipboardCheck
} from 'lucide-react';
import { Table } from '../types';

interface CustomerReserveProps {
  tables: Table[];
  onReserveTable: (tableId: number, name: string) => Promise<any>;
}

export default function CustomerReserve({
  tables,
  onReserveTable
}: CustomerReserveProps) {
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [guestName, setGuestName] = useState('Alex Rivera');
  const [guestCount, setGuestCount] = useState(2);
  const [bookingTime, setBookingTime] = useState('19:30');
  const [bookingDate, setBookingDate] = useState('2026-06-30');
  const [specialRequests, setSpecialRequests] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successReservation, setSuccessReservation] = useState<any | null>(null);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTable) return;
    setIsSubmitting(true);

    try {
      const res = await onReserveTable(selectedTable.id, guestName);
      if (res && res.success) {
        setSuccessReservation({
          tableId: selectedTable.id,
          tableName: selectedTable.name,
          guestName,
          guestCount,
          date: bookingDate,
          time: bookingTime,
          requests: specialRequests
        });
        setSelectedTable(null);
        setSpecialRequests('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-24 scrollbar-none relative">
      
      {/* 1. SUCCESS BOOKING CELEBRATION OVERLAY */}
      <AnimatePresence>
        {successReservation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#050608]/95 z-40 flex flex-col items-center justify-center p-6 text-center space-y-6"
          >
            {/* Animated Gold Crest */}
            <motion.div
              initial={{ scale: 0.4, rotate: -35, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', damping: 14 }}
              className="w-18 h-18 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-[0_0_40px_rgba(245,158,11,0.3)]"
            >
              <ClipboardCheck className="h-9 w-9 stroke-[2]" />
            </motion.div>

            <div className="space-y-2">
              <span className="text-[9px] font-mono tracking-[0.3em] text-amber-400 uppercase font-bold">Gusto Lab Reserve</span>
              <h2 className="text-xl font-black text-white">Seat Secured!</h2>
              <p className="text-[11px] text-slate-400 leading-relaxed max-w-[280px] mx-auto">
                Table reserved under <b className="text-white">{successReservation.guestName}</b>. A complimentary chef tasting plate is assigned to your session.
              </p>
            </div>

            {/* Premium Reservation Ticket Card */}
            <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4.5 space-y-3 relative text-left">
              <div className="absolute top-1/2 left-[-10px] w-5 h-5 bg-[#050608] rounded-full border-r border-slate-800" />
              <div className="absolute top-1/2 right-[-10px] w-5 h-5 bg-[#050608] rounded-full border-l border-slate-800" />

              <div className="flex justify-between items-center text-[10px] border-b border-slate-800 pb-2">
                <span className="font-extrabold tracking-widest text-slate-500 uppercase font-mono">Diner Pass</span>
                <span className="text-amber-400 font-bold font-mono">Table #{successReservation.tableId}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-300">
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase font-mono">Diner</span>
                  <span className="font-bold text-white">{successReservation.guestName}</span>
                </div>
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase font-mono">Guests</span>
                  <span className="font-bold text-white">{successReservation.guestCount} Headcount</span>
                </div>
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase font-mono">Reserved Date</span>
                  <span className="font-bold text-white">{successReservation.date}</span>
                </div>
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase font-mono">Reserved Time</span>
                  <span className="font-bold text-amber-400">{successReservation.time} PM</span>
                </div>
              </div>

              {successReservation.requests && (
                <div className="pt-2 border-t border-slate-800/40 text-[9.5px]">
                  <span className="block text-[8px] text-slate-500 uppercase font-mono mb-0.5">Special Instruction notes</span>
                  <span className="italic text-slate-300">"{successReservation.requests}"</span>
                </div>
              )}
            </div>

            <button
              onClick={() => setSuccessReservation(null)}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl cursor-pointer shadow-lg"
            >
              Great, Thank You
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual Header */}
      <div className="space-y-1.5 text-center">
        <h2 className="text-sm font-extrabold tracking-widest text-slate-400 uppercase">Interactive Room Planner</h2>
        <h1 className="text-xl font-black text-white leading-tight">Book Your <span className="text-amber-400">Gourmet Seat</span></h1>
        <p className="text-[10px] text-slate-500 max-w-xs mx-auto">Tap on any available (green) dining table on our visual deck to request an reservation instantly.</p>
      </div>

      {/* Seating Indicator Legend */}
      <div className="flex justify-center items-center gap-6 p-2 bg-slate-900/40 border border-slate-800/40 rounded-xl text-[9px] font-semibold text-slate-400">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
          <span>Reserved</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
          <span>Occupied</span>
        </div>
      </div>

      {/* Visual Interactive Map Grid */}
      <div className="grid grid-cols-2 gap-3">
        {tables.map(table => {
          const isSelected = selectedTable?.id === table.id;
          const statusColors = {
            Available: 'border-emerald-500/30 hover:border-emerald-500 bg-emerald-500/5 text-emerald-400',
            Reserved: 'border-amber-500/30 bg-amber-500/5 text-amber-400 cursor-not-allowed',
            Occupied: 'border-slate-800 bg-slate-900/40 text-slate-500 cursor-not-allowed'
          };

          return (
            <motion.button
              key={table.id}
              whileTap={table.status === 'Available' ? { scale: 0.96 } : {}}
              onClick={() => {
                if (table.status === 'Available') {
                  setSelectedTable(table);
                }
              }}
              disabled={table.status !== 'Available'}
              className={`p-4 border-2 rounded-2xl flex flex-col justify-between h-32 text-left relative transition-all ${
                isSelected 
                  ? 'border-amber-500 bg-amber-500/10 text-amber-300 scale-102 ring-2 ring-amber-500/20 shadow-lg' 
                  : statusColors[table.status]
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <div>
                  <h3 className="text-xs font-black">{table.name}</h3>
                  <p className="text-[9px] font-mono opacity-80">Cap: {table.capacity} guests</p>
                </div>
                <Armchair className={`h-4.5 w-4.5 ${isSelected ? 'text-amber-400' : ''}`} />
              </div>

              <div>
                <p className="text-[9px] font-mono tracking-widest uppercase font-extrabold">
                  {table.status}
                </p>
                {table.currentCustomerName && (
                  <p className="text-[8px] truncate max-w-full font-semibold opacity-70 mt-0.5">
                    Diner: {table.currentCustomerName}
                  </p>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Booking Form (Slide-in or card below) */}
      <AnimatePresence>
        {selectedTable && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="p-5 bg-slate-900 border border-slate-800 rounded-3xl space-y-4 shadow-xl"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
              <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">
                Reservation: {selectedTable.name}
              </h3>
              <button 
                onClick={() => setSelectedTable(null)}
                className="text-slate-500 hover:text-white text-xs font-bold font-mono"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-3 text-[10px]">
                <div>
                  <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Diner Booking Name</label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Guest Headcount</label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(parseInt(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  >
                    {Array.from({ length: selectedTable.capacity }).map((_, i) => (
                      <option key={i} value={i + 1}>{i + 1} {i === 0 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[10px]">
                <div>
                  <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Date Select</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Target Time Slot</label>
                  <select
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="12:00">12:00 PM (Lunch)</option>
                    <option value="13:30">01:30 PM</option>
                    <option value="18:00">06:00 PM (Dinner)</option>
                    <option value="19:30">07:30 PM (Peak)</option>
                    <option value="21:00">09:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Special Requests Field */}
              <div>
                <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Special request notes / celebrations</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Birthday setup, wheelchair access, romantic candle lighting..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 text-xs"
                />
              </div>

              <div className="flex items-center gap-2 p-2.5 bg-blue-950/20 border border-blue-500/10 rounded-xl text-[8px] text-slate-400">
                <ShieldAlert className="h-4.5 w-4.5 text-blue-400 shrink-0" />
                <span>By confirming, you agree to our 15-minute table holding rule. Please call us if arriving late.</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" /> Securing Seat...
                  </>
                ) : (
                  <>
                    <Calendar className="h-4 w-4" /> Secure Table #{selectedTable.id} Reservation
                  </>
                )}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
