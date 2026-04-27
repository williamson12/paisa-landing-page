import { motion } from "framer-motion";

export function ComparisonSection() {
  return (
    <section className="py-32 relative bg-[#050505]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight"
          >
            Trackers tell you the past.<br/>
            <span className="text-white/40">Paisa tells you what's next.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-[2rem] bg-white/[0.02] border border-white/[0.04]"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-white/30 mb-4 block">Every other app</span>
            <h3 className="text-2xl font-bold text-white/50 mb-12">"You spent ₹25,000 this month."</h3>
            <p className="text-sm text-white/30 font-medium">Result: You feel guilty, but change nothing.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-10 rounded-[2rem] bg-white/[0.04] border border-white/[0.08]"
          >
             <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4 block">Paisa</span>
            <h3 className="text-2xl font-bold text-white mb-12">"You have ₹400/day safe to spend."</h3>
            <p className="text-sm text-primary font-bold">Result: You feel in control.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
