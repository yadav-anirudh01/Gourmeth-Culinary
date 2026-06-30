import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layers, Sparkles, ClipboardList, HeartPulse, Smartphone, 
  Download, Menu, Settings, Laptop, LogOut, ChevronDown, 
  Bell, HelpCircle, Shield, ArrowLeft, ChartBar
} from 'lucide-react';
import { User } from '../types';

interface StaffOperationsProps {
  user: User;
  onLogout: () => void;
  currentSubTab: string;
  setCurrentSubTab: (tab: string) => void;
  renderActiveView: () => React.ReactNode;
}

export default function StaffOperations({
  user,
  onLogout,
  currentSubTab,
  setCurrentSubTab,
  renderActiveView
}: StaffOperationsProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  // Filter allowed administrative tabs based on employee role permissions
  const allSubTabs = [
    { id: 'dashboard', label: 'Analytics', icon: ChartBar, roles: ['Admin', 'Manager', 'Cashier'] },
    { id: 'ai', label: 'AI Predictor', icon: Sparkles, roles: ['Admin', 'Manager'] },
    { id: 'orders', label: 'Active Orders', icon: ClipboardList, roles: ['Admin', 'Manager', 'Cashier'] },
    { id: 'kitchen', label: 'Kitchen KDS', icon: HeartPulse, roles: ['Admin', 'Chef'] },
    { id: 'tables', label: 'Tables Deck', icon: Smartphone, roles: ['Admin', 'Manager', 'Waiter'] },
    { id: 'inventory', label: 'Stock Manager', icon: Download, roles: ['Admin', 'Manager'] },
    { id: 'menu', label: 'Menu Editor', icon: Menu, roles: ['Admin', 'Manager'] },
    { id: 'employees', label: 'Staff Shifts', icon: ClipboardList, roles: ['Admin', 'Manager'] },
    { id: 'reports', label: 'Exports', icon: ClipboardList, roles: ['Admin', 'Manager'] },
    { id: 'settings', label: 'System Backup', icon: Settings, roles: ['Admin', 'Manager'] }
  ].filter(it => it.roles.includes(user.role));

  const activeTabDetails = allSubTabs.find(t => t.id === currentSubTab) || allSubTabs[0];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-950">
      
      {/* 1. STICKY ROLE HEADER */}
      <div className="bg-[#0F1117] border-b border-slate-800 p-4 shrink-0 flex justify-between items-center z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white text-base">
            R
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-mono text-blue-400 font-extrabold uppercase tracking-wider bg-blue-600/10 px-1.5 py-0.5 rounded border border-blue-500/15">
                {user.role} Desk
              </span>
            </div>
            <h2 className="text-xs font-bold text-white truncate max-w-[140px]">{user.name}</h2>
          </div>
        </div>

        <div className="flex items-center gap-2 relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="p-2 bg-slate-900 hover:bg-slate-800 rounded-xl text-slate-300 flex items-center gap-1.5 text-[10px] font-bold border border-slate-800 cursor-pointer"
          >
            Switch Segment <ChevronDown className="h-3 w-3" />
          </button>

          <button
            onClick={onLogout}
            className="p-2 bg-rose-950/15 hover:bg-rose-950/30 text-rose-400 border border-rose-500/20 rounded-xl cursor-pointer"
            title="Log Out Staff Portal"
          >
            <LogOut className="h-4 w-4" />
          </button>

          {/* Tab Selection Dropdown */}
          <AnimatePresence>
            {showDropdown && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setShowDropdown(false)}></div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 top-11 w-56 bg-[#11131E] border border-slate-800 rounded-2xl p-2 z-40 shadow-2xl space-y-1"
                >
                  <p className="text-[9px] font-extrabold text-slate-500 uppercase tracking-widest px-2.5 py-1">Authorized Segments</p>
                  {allSubTabs.map(tab => {
                    const Icon = tab.icon;
                    const isSel = currentSubTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setCurrentSubTab(tab.id);
                          setShowDropdown(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-bold cursor-pointer transition-all ${
                          isSel 
                            ? 'bg-blue-600 text-white shadow-md' 
                            : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {tab.label}
                      </button>
                    );
                  })}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 2. SUB-BAR NAVIGATION GRID FOR TAB LABELS */}
      <div className="bg-[#121422] border-b border-slate-900 p-2 shrink-0 flex gap-2 overflow-x-auto scrollbar-none">
        {allSubTabs.map(tab => {
          const Icon = tab.icon;
          const isSel = currentSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentSubTab(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[10px] font-bold whitespace-nowrap border cursor-pointer transition-all ${
                isSel 
                  ? 'bg-slate-900 border-blue-500/40 text-blue-400 shadow-sm' 
                  : 'bg-transparent border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. ACTIVE SUB-VIEWPORT AREA */}
      <div className="flex-1 overflow-hidden flex flex-col relative">
        <div className="flex-1 overflow-y-auto">
          {renderActiveView()}
        </div>
      </div>

    </div>
  );
}
