import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Finally, an app that doesn't make me feel stupid for buying coffee. It just tells me how to balance it out.",
    author: "Riya M."
  },
  {
    quote: "I used to have ₹200 left on the 25th. This month I had ₹4,000. It literally paid for itself.",
    author: "Arjun K."
  },
  {
    quote: "The UI is so clean I actually want to open it. It feels like CRED but for people who aren't rich yet.",
    author: "Sneha P."
  }
];

export function Testimonials() {
  return (
    <section className="py-32 relative overflow-hidden bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-black text-white text-center mb-20 tracking-tight"
        >
          Don't just take our word for it.
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col p-8 rounded-3xl bg-glass hover:bg-white/[0.04] transition-colors"
            >
              <p className="text-white/60 text-[15px] leading-relaxed font-medium mb-6">"{t.quote}"</p>
              <p className="text-white font-bold text-sm mt-auto tracking-tight">— {t.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
