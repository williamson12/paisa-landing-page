import { motion } from "framer-motion";

export function ProblemSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight"
        >
          The month-end panic is real.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/50 text-lg max-w-2xl mx-auto font-medium mb-16"
        >
          Your salary hits on the 1st. By the 20th, you're wondering where it all went. 
          UPI made spending invisible.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-start text-left p-8 rounded-3xl bg-glass hover:bg-white/[0.04] transition-colors"
          >
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Death by small cuts</h3>
            <p className="text-white/40 text-[15px] font-medium leading-relaxed">
              "It's just ₹40 for chai." "It's just ₹260 for Swiggy." 
              Suddenly, ₹8,000 has vanished.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-start text-left p-8 rounded-3xl bg-glass hover:bg-white/[0.04] transition-colors"
          >
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Day 25 blues</h3>
            <p className="text-white/40 text-[15px] font-medium leading-relaxed">
              Checking your balance with one eye closed because you know you only have ₹600 left.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-start text-left p-8 rounded-3xl bg-glass hover:bg-white/[0.04] transition-colors"
          >
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Useless trackers</h3>
            <p className="text-white/40 text-[15px] font-medium leading-relaxed">
              Most apps just show you a pie chart of what you already spent. 
              How does that help now?
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
