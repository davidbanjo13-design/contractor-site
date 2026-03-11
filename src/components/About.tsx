import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-32 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative z-10 aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000" 
                alt="Construction Site"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            {/* Decorative Elements */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -bottom-12 -right-12 w-64 h-64 bg-cta rounded-3xl -z-0 opacity-10"
            />
            <div className="absolute -top-10 -left-10 w-40 h-40 border border-cta/20 rounded-full" />
            
            {/* Stats Overlay */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 left-12 z-20 bg-primary/90 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl"
            >
              <div className="flex flex-col gap-6">
                <div>
                  <div className="text-4xl font-serif text-cta mb-1">25+</div>
                  <div className="text-[10px] uppercase tracking-widest text-bg/60">Years of Excellence</div>
                </div>
                <div className="w-full h-[1px] bg-white/10" />
                <div>
                  <div className="text-4xl font-serif text-cta mb-1">500+</div>
                  <div className="text-[10px] uppercase tracking-widest text-bg/60">Projects Completed</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col gap-10">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-cta font-accent italic text-lg mb-4 block"
              >
                Our Legacy
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-serif text-primary leading-tight mb-8"
              >
                Engineering with <br />
                <span className="italic text-accent">Integrity & Vision.</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-text/70 text-lg leading-relaxed mb-8 font-light"
              >
                Founded on the principles of uncompromising quality and innovative thinking, Apex Construction Group has evolved into a premier main contractor for high-stakes infrastructure and luxury developments.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-text/60 text-sm leading-relaxed mb-12"
              >
                Our approach is holistic—we don't just build structures; we cultivate environments that foster growth, community, and sustainability. Every brick laid and every beam raised is a testament to our dedication to the craft.
              </motion.p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <h4 className="font-serif text-xl text-primary italic">Innovation</h4>
                  <p className="text-xs text-accent leading-relaxed">Leveraging BIM and advanced materials for superior results.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-serif text-xl text-primary italic">Sustainability</h4>
                  <p className="text-xs text-accent leading-relaxed">Committed to carbon-neutral construction practices.</p>
                </div>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="self-start px-10 py-5 bg-primary text-bg rounded-full text-xs uppercase tracking-widest font-bold hover:bg-cta transition-colors"
            >
              Learn More About Us
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
