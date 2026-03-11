import { Instagram, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2">
            <a href="/" className="flex flex-col mb-8">
              <span className="text-4xl font-serif font-bold tracking-tighter text-bg">APEX</span>
              <span className="text-xs uppercase tracking-[0.4em] text-cta -mt-1 font-bold">Construction Group</span>
            </a>
            <p className="text-bg/50 max-w-md text-sm leading-relaxed mb-10">
              A premier main contractor dedicated to engineering excellence and architectural innovation. We build the foundations of the future with precision and integrity.
            </p>
            <div className="flex gap-6">
              {[Instagram, Linkedin, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-bg/40 hover:text-cta hover:border-cta transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-bg font-serif text-xl mb-8 italic">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              {["Services", "Projects", "About", "Contact", "Careers"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-bg/40 text-xs uppercase tracking-widest hover:text-cta transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-bg font-serif text-xl mb-8 italic">Legal</h4>
            <ul className="flex flex-col gap-4">
              {["Privacy Policy", "Terms of Service", "Cookie Policy", "Safety Standards"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-bg/40 text-xs uppercase tracking-widest hover:text-cta transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <p className="text-bg/20 text-[10px] uppercase tracking-widest">
            © 2026 Apex Construction Group. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <span className="text-bg/20 text-[10px] uppercase tracking-widest">ISO 9001 Certified</span>
            <span className="text-bg/20 text-[10px] uppercase tracking-widest">BREEAM Accredited</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
