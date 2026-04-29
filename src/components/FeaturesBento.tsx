import { motion } from "framer-motion";
import dashboardImg from "@/assets/dashboard.png";
import addExpenseImg from "@/assets/add-expense.png";
import historyImg from "@/assets/history.png";
import analyticsImg from "@/assets/analytics.png";

const features = [
  {
    title: "Smart Dashboard.",
    desc: "Live balance, safe-to-spend limits, and a financial health score that actually makes sense.",
    img: dashboardImg,
    accent: "text-primary"
  },
  {
    title: "2-Tap Add.",
    desc: "Quick buttons for your most common sins. Done before you finish your chai.",
    img: addExpenseImg,
    accent: "text-white"
  },
  {
    title: "Searchable History.",
    desc: "Find that one UPI payment from 3 months ago instantly. Automatically categorized.",
    img: historyImg,
    accent: "text-white"
  },
  {
    title: "Your AI CA.",
    desc: "A 50-30-20 plan customized for your salary. Unbiased, unfiltered advice.",
    img: analyticsImg,
    accent: "text-primary"
  }
];

export function FeaturesBento() {
  return (
    <section id="features" className="py-24 md:py-32 relative bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-24 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight"
          >
            Not just data. Direction.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-lg font-medium"
          >
            Everything you need to master your money, packed into an interface that doesn't make you want to cry.
          </motion.p>
        </div>

        <div className="space-y-24 md:space-y-32">
          {features.map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}
            >
              <div className="flex-1 text-center md:text-left">
                <h3 className={`text-3xl md:text-4xl font-black mb-4 tracking-tight ${feat.accent}`}>
                  {feat.title}
                </h3>
                <p className="text-lg text-white/50 font-medium leading-relaxed max-w-md mx-auto md:mx-0">
                  {feat.desc}
                </p>
              </div>

              <motion.div 
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex-1 flex justify-center w-full"
              >
                <div className="relative w-full max-w-[260px] md:max-w-[300px] aspect-[9/19.5] rounded-[3rem] p-[6px] bg-[#0A0A0A] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] phone-frame cursor-pointer">
                  <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20 pt-3">
                    <div className="w-20 h-5 bg-[#050505] rounded-full shadow-[inset_0_0_2px_rgba(255,255,255,0.05)] border border-white/[0.02]" />
                  </div>
                  <div className="w-full h-full rounded-[2.6rem] overflow-hidden bg-black">
                    <img src={feat.img} alt={feat.title} className="w-full h-full object-cover" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
