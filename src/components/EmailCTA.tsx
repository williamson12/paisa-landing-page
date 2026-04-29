import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";

const formSchema = z.object({
  feedback: z.string().min(1, { message: "Feedback cannot be empty" }),
});

export function EmailCTA() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { feedback: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
  setStatus("loading");

  try {
    const message = `New Feedback:%0A${values.feedback}`;
    const phoneNumber = "919951135018"; 

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

    window.open(whatsappURL, "_blank");

    setStatus("success");

    setTimeout(() => {
      form.reset();
      setStatus("idle");
    }, 3000);
  } catch (error) {
    setStatus("error");
  }
}

  return (
    <section id="waitlist" className="py-32 relative bg-[#050505]">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
            Stop guessing.<br />Start growing.
          </h2>
          <p className="text-lg text-white/40 font-medium mb-12">
            Send us feedback and we'll get back to you with updates.
          </p>

          <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-md mx-auto relative">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                {...form.register("feedback")}
                placeholder="Enter your issue here..."
                className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-full px-6 py-4 text-[15px] text-white outline-none placeholder:text-white/30 focus:border-white/20 transition-colors"
                disabled={status === "loading" || status === "success"}
              />
              
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                disabled={status === "loading" || status === "success"}
                className="bg-primary text-black px-8 py-4 rounded-full font-semibold text-[15px] transition-all hover:shadow-[0_0_20px_rgba(214,255,62,0.3)] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {status === "loading" ? "Wait..." : status === "success" ? "You're in" : "Send"}
              </motion.button>
            </div>
            
            {form.formState.errors.feedback && (
              <p className="absolute -bottom-8 left-6 text-white/50 text-[13px] font-medium">
                {form.formState.errors.feedback.message}
              </p>
            )}
            
            {status === "success" && (
              <p className="absolute -bottom-8 left-0 right-0 text-primary text-[13px] font-medium text-center">
                Thank you from Willson.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
