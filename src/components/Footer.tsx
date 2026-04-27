import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.04] bg-background pt-16 pb-8">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[13px] text-white/40 font-medium">
          <Link href="/" className="text-lg font-black tracking-tighter text-white">
            Paisa.
          </Link>
          
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
          
          <p>© 2026 Paisa. Crafted by WILLSON.</p>
        </div>
      </div>
    </footer>
  );
}
