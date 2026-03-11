import { motion } from "motion/react";
import { HardHat, Ruler, Building2, ShieldCheck, Truck, PencilRuler } from "lucide-react";
import { cn } from "@/src/lib/utils";

const services = [
  {
    title: "General Contracting",
    description: "Full-scale management of construction projects from inception to completion, ensuring quality and safety at every stage.",
    icon: HardHat,
    size: "large",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Design-Build",
    description: "Integrated design and construction services for a streamlined project delivery and cohesive vision.",
    icon: PencilRuler,
    size: "small",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Project Management",
    description: "Expert oversight of timelines, budgets, and subcontractors to deliver projects on schedule and within scope.",
    icon: Building2,
    size: "small",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Pre-Construction",
    description: "Comprehensive planning, feasibility studies, and cost estimation to set your project up for success.",
    icon: Ruler,
    size: "medium",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Safety Consulting",
    description: "Rigorous safety protocols and risk management to protect our workforce and your investment.",
    icon: ShieldCheck,
    size: "medium",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 bg-bg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-cta font-accent italic text-lg mb-4 block"
            >
              Our Expertise
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-serif text-primary leading-tight"
            >
              Comprehensive Solutions for <br />
              <span className="italic">Complex Challenges.</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent max-w-sm text-sm leading-relaxed"
          >
            We combine traditional craftsmanship with modern technology to deliver infrastructure that defines the skyline.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-3xl bg-primary min-h-[400px] flex flex-col justify-end p-8 transition-all duration-700",
                service.size === "large" ? "md:col-span-2 md:row-span-2" : "",
                service.size === "medium" ? "md:col-span-1 md:row-span-1" : ""
              )}
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-cta/20 backdrop-blur-md flex items-center justify-center mb-6 border border-cta/30 group-hover:bg-cta group-hover:text-primary transition-all duration-500">
                  <service.icon className="w-6 h-6 text-cta group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-2xl font-serif text-bg mb-4 group-hover:text-cta transition-colors">
                  {service.title}
                </h3>
                <p className="text-bg/60 text-sm leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  {service.description}
                </p>
              </div>

              {/* Border Beam Effect */}
              <div className="absolute inset-0 border border-white/5 rounded-3xl group-hover:border-cta/50 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
