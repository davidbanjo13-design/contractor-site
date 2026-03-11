import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowRight, Play, Globe, ShieldCheck, Award, Zap } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const frameCount = 120;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [1, frameCount]);

  // Transform values for UI elements based on scroll
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  
  const card1X = useTransform(scrollYProgress, [0.1, 0.3, 0.5], [-100, 0, -100]);
  const card1Opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.5], [0, 1, 0]);
  
  const card2X = useTransform(scrollYProgress, [0.2, 0.4, 0.6], [100, 0, 100]);
  const card2Opacity = useTransform(scrollYProgress, [0.2, 0.4, 0.6], [0, 1, 0]);

  const footerOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", updateSize);
    updateSize();

    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    const preloadImages = () => {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        /**
         * USER ACTION REQUIRED:
         * Replace the placeholder URL below with your actual frame sequence.
         * Example: img.src = `/frames/frame_${i.toString().padStart(3, '0')}.jpg`;
         */
        img.src = `https://picsum.photos/seed/const-${i}/1920/1080`;
        img.onload = () => {
          loadedCount++;
          if (loadedCount === 1) renderFrame(1);
        };
        images.push(img);
      }
    };

    const renderFrame = (index: number) => {
      const idx = Math.floor(index) - 1;
      const img = images[idx];
      if (img && img.complete) {
        const canvasAspect = canvas.width / canvas.height;
        const imgAspect = img.width / img.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasAspect > imgAspect) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgAspect;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgAspect;
          drawHeight = canvas.height;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        context.fillStyle = "rgba(28, 25, 23, 0.5)";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    preloadImages();

    const unsubscribe = frameIndex.on("change", (latest) => {
      renderFrame(latest);
    });

    return () => {
      window.removeEventListener("resize", updateSize);
      unsubscribe();
    };
  }, [frameIndex]);

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-primary">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Main Content Layout Inspired by Reference */}
        <div className="absolute inset-0 p-8 md:p-16 flex flex-col justify-between pointer-events-none">
          
          {/* Top Row */}
          <div className="flex justify-between items-start">
            {/* Trust Indicator */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col gap-4 pointer-events-auto"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden bg-accent">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div>
                <div className="text-3xl font-serif text-bg font-bold">150K<span className="text-cta">+</span></div>
                <div className="text-[10px] uppercase tracking-widest text-bg/50">Trusted by <br />Industry Leaders</div>
              </div>
            </motion.div>

            {/* Main Title */}
            <motion.div 
              style={{ opacity: titleOpacity, y: titleY }}
              className="text-right max-w-2xl"
            >
              <h1 className="text-6xl md:text-[120px] font-serif font-bold text-bg leading-[0.85] tracking-tighter uppercase">
                Build Your <br />
                <span className="text-cta italic">Legacy</span>
              </h1>
            </motion.div>
          </div>

          {/* Middle Row - Floating Cards */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            {/* Left Card */}
            <motion.div 
              style={{ x: card1X, opacity: card1Opacity }}
              className="bg-bg/10 backdrop-blur-xl p-6 rounded-3xl border border-white/10 w-full max-w-xs pointer-events-auto"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cta flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-bg font-serif text-xl italic">Smart Tech</h3>
              </div>
              <p className="text-bg/60 text-xs leading-relaxed mb-4">
                Integrating cutting-edge automation and sustainable energy systems into every foundation.
              </p>
              <button className="text-cta text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 group">
                Learn More <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Center Explore Button */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1 }}
              className="pointer-events-auto"
            >
              <button className="group relative px-12 py-6 bg-cta/20 backdrop-blur-md border border-cta/30 rounded-2xl overflow-hidden transition-all hover:bg-cta hover:shadow-[0_0_40px_rgba(202,138,4,0.4)]">
                <span className="relative z-10 text-cta group-hover:text-primary uppercase tracking-[0.3em] text-xs font-bold transition-colors">Explore Projects</span>
                <div className="absolute inset-0 bg-cta translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>
            </motion.div>

            {/* Right Card */}
            <motion.div 
              style={{ x: card2X, opacity: card2Opacity }}
              className="bg-primary/40 backdrop-blur-xl p-6 rounded-3xl border border-white/10 w-full max-w-xs pointer-events-auto"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
                <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400" alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 flex items-center justify-center bg-primary/20">
                  <div className="w-10 h-10 rounded-full bg-bg/20 backdrop-blur-md flex items-center justify-center">
                    <Play className="w-4 h-4 text-bg fill-current" />
                  </div>
                </div>
              </div>
              <h3 className="text-bg font-serif text-lg mb-2">Step into Quality</h3>
              <p className="text-bg/40 text-[10px] leading-relaxed">
                Experience the precision of our architectural process through our latest showreel.
              </p>
            </motion.div>
          </div>

          {/* Bottom Row */}
          <motion.div 
            style={{ opacity: footerOpacity }}
            className="flex flex-col md:flex-row justify-between items-end gap-8"
          >
            {/* Sponsors */}
            <div className="flex flex-col gap-4">
              <span className="text-[10px] uppercase tracking-widest text-bg/30 font-bold">Strategic Partners</span>
              <div className="flex items-center gap-8 text-bg/20">
                <Award className="w-6 h-6" />
                <ShieldCheck className="w-6 h-6" />
                <Globe className="w-6 h-6" />
                <div className="text-lg font-serif italic font-bold">RIBA</div>
              </div>
            </div>

            {/* Secondary Info */}
            <div className="text-right max-w-xs">
              <p className="text-bg/40 text-[10px] leading-relaxed uppercase tracking-widest">
                Crafting sustainable infrastructure <br />
                for the next generation of <br />
                global landmarks.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Scroll Progress Indicator */}
        <div className="absolute bottom-0 left-0 h-1 bg-cta/20 w-full">
          <motion.div 
            style={{ scaleX: scrollYProgress }}
            className="h-full bg-cta origin-left"
          />
        </div>
      </div>
    </section>
  );
}
