import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, Phone, Mail, Clock, Send, Star, Lock,
  Heart, CheckCircle, Quote, Sparkles, MessageSquareHeart,
  MessageCircle, ExternalLink, ArrowRight, ShieldCheck
} from 'lucide-react';
import { FeedbackReview } from '../types';

interface CustomerContactProps {
  reviews: FeedbackReview[];
  onSubmitFeedback: (payload: { customerName: string; rating: number; comment: string }) => Promise<any>;
  onShowStaffLogin: () => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export default function CustomerContact({
  reviews,
  onSubmitFeedback,
  onShowStaffLogin,
  isLoggedIn,
  onLogout
}: CustomerContactProps) {
  const [name, setName] = useState('Alex Rivera');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment) return;
    setIsSubmitting(true);

    try {
      const res = await onSubmitFeedback({
        customerName: name || 'Anonymous Guest',
        rating,
        comment
      });
      if (res && res.success) {
        setSuccessBanner("Thank you for your valuable response! Your star rating and testimonial are added to our global review deck.");
        setComment('');
        setRating(5);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  // WhatsApp helper
  const handleWhatsAppChat = () => {
    const phoneNumber = "919137650934"; // verified contact from rules
    const text = encodeURIComponent("Hello Gusto Lab Concierge, I would like to inquire about booking a private luxury dining experience at Malad West, Mumbai.");
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-24 scrollbar-none">
      
      {/* 1. INTERACTIVE VENUE LOCATION & MAP */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">Gourmet Venue Location</h2>
          <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-mono font-bold">Malad West, Mumbai</span>
        </div>
        
        {/* Real Interactive Google Map Embed */}
        <div className="relative h-48 rounded-2xl overflow-hidden border border-slate-850/80 shadow-lg">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.1402377759495!2d72.825227!3d19.1891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b6bc7aaaaaaa%3A0xbbbbbbbbbbbbbbbb!2sMalad%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            className="w-full h-full border-0 filter brightness-[0.7] contrast-[1.1] invert-[0.9] hue-rotate-[180deg]" 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Gusto Lab Map Location"
          />
          <div className="absolute bottom-2 left-2 right-2 bg-slate-950/90 backdrop-blur-md p-2 rounded-xl border border-slate-850 flex justify-between items-center text-[10px]">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span className="font-bold">Malad West, Link Road, Mumbai, IN</span>
            </div>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noreferrer"
              className="text-[9px] text-amber-400 font-bold flex items-center gap-0.5 hover:underline"
            >
              Get Directions <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        </div>

        {/* PREMIUM WHATSAPP CONCIERGE INTEGRATION (Requirement 15 & 16) */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleWhatsAppChat}
          className="w-full py-3 bg-[#128C7E] hover:bg-[#075E54] text-white text-xs font-extrabold rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-colors"
        >
          <MessageCircle className="h-4.5 w-4.5 fill-current text-white stroke-[2.2]" />
          <span>Concierge Chat on WhatsApp</span>
          <ArrowRight className="h-3.5 w-3.5 ml-1" />
        </motion.button>

        {/* Contact details */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-1">
            <Phone className="h-4.5 w-4.5 text-amber-400" />
            <p className="text-[9px] font-mono text-slate-500 uppercase">Reservation Hotline</p>
            <p className="text-[10.5px] text-white font-black">+91 9137650934</p>
          </div>
          <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-2xl space-y-1">
            <Mail className="h-4.5 w-4.5 text-amber-400" />
            <p className="text-[9px] font-mono text-slate-500 uppercase">Concierge Mail</p>
            <p className="text-[10.5px] text-white font-black truncate">concierge@gustolab.in</p>
          </div>
        </div>

        {/* Opening Hours */}
        <div className="p-4 bg-slate-900/40 border border-slate-850 rounded-2xl flex items-center gap-3.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
            <Clock className="h-4.5 w-4.5" />
          </div>
          <div className="text-[11px] flex-1">
            <h4 className="font-bold text-white leading-tight">Operating Hours</h4>
            <div className="grid grid-cols-2 gap-x-4 text-slate-400 mt-1 leading-normal font-mono text-[10px]">
              <span>Mon - Friday:</span>
              <span className="text-right text-white">11:00 AM - 11:30 PM</span>
              <span>Sat - Sunday:</span>
              <span className="text-right text-white">11:00 AM - 01:00 AM</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FEEDBACK REVIEW FORM */}
      <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-850 rounded-3xl space-y-4">
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
            <MessageSquareHeart className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-[10px] font-extrabold tracking-widest text-slate-500 uppercase">Gourmet Experience</h4>
            <h3 className="text-xs font-bold text-white">Share Your Gastronomy Feedback</h3>
          </div>
        </div>

        {successBanner && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] rounded-xl flex gap-2"
          >
            <CheckCircle className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
            <div>
              <p className="font-bold">Feedback Registered!</p>
              <p className="text-slate-400 mt-0.5 leading-relaxed">{successBanner}</p>
              <button 
                onClick={() => setSuccessBanner(null)}
                className="text-[9px] underline text-emerald-300 font-bold mt-1 uppercase cursor-pointer"
              >
                Dismiss notification
              </button>
            </div>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-3.5 text-[10px]">
            <div>
              <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Diner Nickname</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white placeholder-slate-700 focus:outline-none focus:border-amber-500/60"
              />
            </div>

            <div>
              <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Rate Culinary Quality</label>
              <div className="flex gap-2 p-2 bg-slate-950 border border-slate-800 rounded-xl w-fit">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => {
                      setSuccessBanner(null);
                      setRating(star);
                    }}
                    className="p-1 cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star className={`h-6 w-6 ${star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1 font-mono">Testimonial Review</label>
              <textarea
                required
                rows={3}
                placeholder="What did you think of our Slow-Fermented Sourdough Base or Saffron Biryani? Write a sentence here..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-slate-700 focus:outline-none focus:border-amber-500/60"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !comment}
            className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-lg transition-colors"
          >
            <Send className="h-3.5 w-3.5" /> Submit Gourmet Review
          </button>
        </form>
      </div>

      {/* 3. STAFF SECURE DOOR */}
      <div className="p-4 bg-slate-900/30 border border-slate-850 rounded-2xl flex justify-between items-center text-[11px]">
        <div className="space-y-0.5">
          <p className="font-bold text-white flex items-center gap-1">
            <Lock className="h-3.5 w-3.5 text-amber-500" /> Operational System Gateway
          </p>
          <p className="text-[10px] text-slate-500">For authorized Chef, Waiter, and Admin Desk staff.</p>
        </div>
        {isLoggedIn ? (
          <button
            onClick={onLogout}
            className="px-3.5 py-2 bg-rose-950/20 text-rose-400 hover:bg-rose-950/40 font-bold rounded-xl cursor-pointer text-[10px]"
          >
            Sign out staff
          </button>
        ) : (
          <button
            onClick={onShowStaffLogin}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl cursor-pointer text-[10px]"
          >
            Access Desk
          </button>
        )}
      </div>

      {/* Footer */}
      <div className="text-center py-6 space-y-1">
        <div className="flex justify-center items-center gap-1.5 text-slate-600 text-xs">
          <Heart className="h-3 w-3 fill-rose-600 text-rose-600" />
          <span>Gusto Culinary Lab © 2026</span>
        </div>
        <p className="text-[8px] font-mono text-slate-700 uppercase tracking-widest font-bold">Designed strictly for responsive mobile screens</p>
      </div>

    </div>
  );
}
