import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Contact Info */}
          <div className="lg:w-1/3 p-12 lg:p-20 bg-cta flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl font-serif text-primary mb-8">Let's Build <br /><span className="italic">Together.</span></h2>
              <p className="text-primary/70 text-sm leading-relaxed mb-12">
                Ready to start your next landmark project? Our team of experts is here to guide you through every step of the journey.
              </p>
              
              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-bg transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-primary/50 font-bold mb-1">Call Us</div>
                    <div className="text-primary font-bold">+44 (0) 20 7946 0123</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-bg transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-primary/50 font-bold mb-1">Email Us</div>
                    <div className="text-primary font-bold">projects@apex-group.com</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-bg transition-all">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-primary/50 font-bold mb-1">Visit Us</div>
                    <div className="text-primary font-bold">124 Canary Wharf, London</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Circle */}
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/5 rounded-full" />
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3 p-12 lg:p-20 bg-primary">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-bg/40 font-bold">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="bg-transparent border-b border-white/10 py-4 text-bg focus:border-cta outline-none transition-colors font-light"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-bg/40 font-bold">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="bg-transparent border-b border-white/10 py-4 text-bg focus:border-cta outline-none transition-colors font-light"
                />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-bg/40 font-bold">Project Type</label>
                <select className="bg-transparent border-b border-white/10 py-4 text-bg focus:border-cta outline-none transition-colors font-light appearance-none">
                  <option className="bg-primary">Commercial Development</option>
                  <option className="bg-primary">Residential Complex</option>
                  <option className="bg-primary">Industrial Infrastructure</option>
                  <option className="bg-primary">Other</option>
                </select>
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-bg/40 font-bold">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your project vision..."
                  className="bg-transparent border-b border-white/10 py-4 text-bg focus:border-cta outline-none transition-colors font-light resize-none"
                />
              </div>
              
              <div className="md:col-span-2 pt-8">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full md:w-auto px-12 py-6 bg-cta text-primary rounded-full text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-4 hover:shadow-[0_0_30px_rgba(202,138,4,0.3)] transition-all"
                >
                  Send Inquiry
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
