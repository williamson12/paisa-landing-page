import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowUpRight, TrendingDown, Coffee, Home, Zap, CreditCard, ChevronRight, ShieldAlert } from "lucide-react";

const Transaction = ({ icon: Icon, name, time, amount, color, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.4 }}
    className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5"
  >
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color} bg-opacity-20`}>
        <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
      </div>
      <div>
        <p className="text-sm font-semibold text-white">{name}</p>
        <p className="text-xs text-white/50">{time}</p>
      </div>
    </div>
    <p className="text-sm font-semibold text-white tnum">-₹{amount}</p>
  </motion.div>
);

export function PhoneMockup() {
  const [balance, setBalance] = useState(0);
  const targetBalance = 24500;

  useEffect(() => {
    let current = 0;
    const increment = targetBalance / 60; // 60 frames
    const interval = setInterval(() => {
      current += increment;
      if (current >= targetBalance) {
        setBalance(targetBalance);
        clearInterval(interval);
      } else {
        setBalance(current);
      }
    }, 16);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-[320px] h-[650px] mx-auto perspective-1000">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
      <div className="absolute inset-0 bg-secondary/10 blur-[80px] rounded-full translate-x-10 translate-y-20" />

      {/* Phone Body */}
      <motion.div
        initial={{ rotateY: 15, rotateX: 5, y: 20, opacity: 0 }}
        animate={{ rotateY: 0, rotateX: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
        className="relative w-full h-full bg-[#0A0A0F] rounded-[3rem] border-[6px] border-[#2A2A35] shadow-2xl shadow-black overflow-hidden flex flex-col"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Dynamic Island / Notch area */}
        <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-50 pt-2">
          <div className="w-24 h-6 bg-black rounded-full" />
        </div>

        {/* Top Status Bar (fake) */}
        <div className="h-12 w-full flex justify-between items-center px-6 pt-2 z-40 text-white/80 text-[10px] font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <Zap className="w-3 h-3" />
            <span>100%</span>
          </div>
        </div>

        {/* App Content */}
        <div className="flex-1 overflow-y-auto px-5 pb-8 no-scrollbar relative z-10">
          
          {/* Header */}
          <div className="flex justify-between items-center mt-2 mb-6">
            <div>
              <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">SAFE TO SPEND</p>
              <h2 className="text-3xl font-black text-white tnum tracking-tight flex items-baseline gap-1">
                <span className="text-lg text-primary">₹</span>
                {Math.floor(balance).toLocaleString('en-IN')}
              </h2>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
              <span className="text-lg">👩🏽‍💻</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-primary text-black p-3 rounded-2xl flex flex-col gap-2 relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-white/20 rounded-full blur-xl" />
              <div className="bg-black/10 w-fit p-1.5 rounded-lg">
                <TrendingDown className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold opacity-80">Track</p>
                <p className="text-sm font-black">- Expense</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 text-white p-3 rounded-2xl flex flex-col gap-2">
              <div className="bg-white/10 w-fit p-1.5 rounded-lg">
                <ArrowUpRight className="w-4 h-4 text-teal" />
              </div>
              <div>
                <p className="text-xs font-bold text-white/50">Add</p>
                <p className="text-sm font-bold text-teal">+ Income</p>
              </div>
            </div>
          </div>

          {/* Alerts / AI Insight */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="mb-6 bg-secondary/10 border border-secondary/20 p-4 rounded-2xl relative overflow-hidden"
          >
            <div className="flex items-start gap-3">
              <div className="bg-secondary/20 p-2 rounded-full">
                <ShieldAlert className="w-4 h-4 text-secondary" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-secondary mb-1">Slow down, chief.</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  You've spent ₹2,800 on Swiggy this week. You only have ₹1,200 left in your "Fun" budget for the next 12 days.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Recent */}
          <div>
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-sm font-bold text-white">Recent Moves</h3>
              <span className="text-xs text-primary font-semibold flex items-center">View all <ChevronRight className="w-3 h-3" /></span>
            </div>
            
            <div className="space-y-2">
              <Transaction icon={Coffee} name="Third Wave Coffee" time="Today, 9:20 AM" amount="260" color="bg-orange-500" delay={1.2} />
              <Transaction icon={Home} name="Rent Transfer" time="Yesterday" amount="11,000" color="bg-blue-500" delay={1.4} />
              <Transaction icon={CreditCard} name="Phone EMI" time="Mar 2" amount="1,800" color="bg-purple-500" delay={1.6} />
            </div>
          </div>

        </div>

        {/* Bottom Nav */}
        <div className="absolute bottom-0 inset-x-0 h-20 bg-black/60 backdrop-blur-xl border-t border-white/10 z-40 flex justify-around items-center px-6 pb-4">
          <div className="p-2 text-primary flex flex-col items-center gap-1">
            <Home className="w-5 h-5" />
            <div className="w-1 h-1 rounded-full bg-primary" />
          </div>
          <div className="p-2 text-white/40 hover:text-white/80 transition-colors">
            <TrendingDown className="w-5 h-5" />
          </div>
          <div className="p-2 text-white/40 hover:text-white/80 transition-colors">
            <div className="w-10 h-10 -mt-6 bg-primary text-black rounded-full flex items-center justify-center shadow-lg shadow-primary/20">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <div className="p-2 text-white/40 hover:text-white/80 transition-colors">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="p-2 text-white/40 hover:text-white/80 transition-colors">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-teal to-blue-500 border border-white/20" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
