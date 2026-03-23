import { motion } from "framer-motion";
import heroImage from "@/assets/hero-castle.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: `url(${heroImage})` }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-burgundy/20 via-transparent to-background/80" />
      
      {/* Animated floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-gold/40"
          style={{
            left: `${10 + (i * 7) % 80}%`,
            top: `${15 + (i * 11) % 70}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Flying birds */}
      {[...Array(5)].map((_, i) => (
        <motion.svg
          key={`bird-${i}`}
          className="absolute z-[5] text-foreground/30"
          width={18 + (i % 3) * 6}
          height={12 + (i % 3) * 4}
          viewBox="0 0 24 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            top: `${8 + i * 8}%`,
          }}
          initial={{ x: "-10vw" }}
          animate={{
            x: "110vw",
            y: [0, -20 - i * 5, 10, -15, 0],
          }}
          transition={{
            x: { duration: 14 + i * 4, repeat: Infinity, delay: i * 3, ease: "linear" },
            y: { duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          {/* Bird shape: two wing arcs */}
          <motion.path
            d="M2 10 Q7 2 12 8 Q17 2 22 10"
            animate={{ d: ["M2 10 Q7 2 12 8 Q17 2 22 10", "M2 8 Q7 6 12 8 Q17 6 22 8", "M2 10 Q7 2 12 8 Q17 2 22 10"] }}
            transition={{ duration: 0.6 + i * 0.1, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.svg>
      ))}
      
      <div className="container relative z-10 text-center px-4 animate-fade-in">
        <div className="inline-block mb-6">
          <div className="w-24 h-1 bg-gold mx-auto mb-8" />
        </div>
        
        <h1 className="text-6xl md:text-8xl font-medieval text-primary mb-6 text-shadow-gold">
          Mehul.
        </h1>
        
        <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto mb-8 font-serif">
          Full-Stack Developer & Software Engineer
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <a 
            href="#about" 
            className="px-8 py-3 bg-transparent text-primary font-medieval text-lg hover:bg-primary/10 transition-colors border-2 border-primary"
          >
            Check Portfolio
          </a>
          <a 
            href="#projects" 
            className="px-8 py-3 bg-primary text-primary-foreground font-medieval text-lg hover:bg-primary/90 transition-colors border-2 border-gold"
          >
            View Projects
          </a>
          <a 
            href="#contact" 
            className="px-8 py-3 bg-transparent text-primary font-medieval text-lg hover:bg-primary/10 transition-colors border-2 border-primary"
          >
            Contact Me
          </a>
        </div>
        
        <div className="inline-block mt-12">
          <div className="w-24 h-1 bg-gold mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
