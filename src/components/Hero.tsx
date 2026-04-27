import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import dashboardImg from "@/assets/dashboard.png";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[100dvh] flex items-center justify-center">
      <div className="absolute inset-0 bg-background -z-20" />
      <div className="hero-glow" />
      
      <div className="max-w-6xl mx-auto px-6 w-full flex flex-col md:flex-row items-center gap-16 md:gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 text-center md:text-left flex flex-col items-center md:items-start z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.04] text-[11px] font-medium text-white/60 mb-8 uppercase tracking-widest">
            Pre-launch Beta
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter text-white leading-[1.1] mb-6">
            The financial brain<br className="hidden md:block" /> you never had.
          </h1>
          
          <p className="text-lg md:text-xl text-white/50 leading-relaxed mb-10 max-w-md font-medium">
            Paisa turns chaotic UPI spends and end-of-month panic into clear, actionable guidance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <motion.a 
              href="https://paisa-app.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98, opacity: 0.9 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-14 flex items-center justify-center px-8 rounded-full bg-primary text-black font-bold text-[15px] hover:bg-primary/90 transition-colors w-full sm:w-auto"
            >
              Get Early Access
            </motion.a>
            <motion.button 
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98, opacity: 0.9 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-14 flex items-center justify-center gap-2 px-8 rounded-full bg-white/[0.03] text-white font-medium hover:bg-white/[0.06] transition-colors border border-white/[0.04] w-full sm:w-auto text-[15px]"
            >
              See how it works
              <ChevronRight className="w-4 h-4 text-white/40" />
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex-1 flex justify-center md:justify-end w-full"
        >
          <div className="relative w-full max-w-[280px] sm:max-w-[300px] md:max-w-[320px] aspect-[9/19.5] rounded-[3rem] p-[6px] bg-[#1a1a1a] shadow-2xl phone-frame">
            <div className="absolute inset-0 bg-primary/10 blur-[80px] -z-10 rounded-full translate-y-10" />
            <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20 pt-3">
               {/* Minimal dynamic island pill */}
              <div className="w-20 h-5 bg-black rounded-full shadow-[inset_0_0_2px_rgba(255,255,255,0.1)]" />
            </div>
            <div className="w-full h-full rounded-[2.6rem] overflow-hidden bg-black relative isolation-auto">
              <img src={dashboardImg} alt="Paisa Dashboard" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
