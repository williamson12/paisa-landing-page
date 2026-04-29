import { motion } from "framer-motion";
import { Link } from "wouter";
import { ShieldCheck } from "lucide-react";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/[0.04]"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-black tracking-tighter text-white flex items-center gap-2">
          <img src="/favicon.jpg" alt="Paisa Logo" className="w-6 h-6 rounded-md" />
          Paisa.
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-1.5 text-[13px] font-medium text-white/50 mr-2">
            <ShieldCheck className="w-4 h-4 text-white/40" />
            Secure
          </div>
          <motion.a 
            href="https://paisa-app.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="h-10 flex items-center justify-center px-5 rounded-full bg-primary text-black font-semibold text-[13px] hover:shadow-[0_0_15px_rgba(214,255,62,0.3)] transition-all"
          >
            Get Access
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
