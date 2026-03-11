import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "The Meridian Tower",
    category: "Commercial",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
  },
  {
    title: "Azure Residential Complex",
    category: "Residential",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200"
  },
  {
    title: "Stellar Tech Campus",
    category: "Industrial",
    location: "California, USA",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
  },
  {
    title: "The Grand Plaza",
    category: "Hospitality",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-primary text-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-cta font-accent italic text-lg mb-4 block"
            >
              Selected Works
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-7xl font-serif leading-tight"
            >
              Building the <br />
              <span className="italic">Future Heritage.</span>
            </motion.h2>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex flex-col gap-4"
          >
            <p className="text-bg/50 max-w-xs text-sm leading-relaxed">
              Explore our portfolio of iconic structures that push the boundaries of engineering and design.
            </p>
            <a href="#" className="text-cta uppercase tracking-widest text-xs font-bold flex items-center gap-2 group">
              View All Projects
              <div className="w-8 h-[1px] bg-cta group-hover:w-12 transition-all" />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-8">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Floating Badge */}
                <div className="absolute top-8 right-8 w-14 h-14 rounded-full bg-bg/10 backdrop-blur-xl border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <ArrowUpRight className="w-6 h-6 text-bg" />
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-10 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-cta font-bold">{project.category}</span>
                    <div className="w-8 h-[1px] bg-cta/30" />
                    <span className="text-[10px] uppercase tracking-[0.3em] text-bg/60">{project.location}</span>
                  </div>
                  <h3 className="text-3xl font-serif text-bg">{project.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
