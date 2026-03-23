import { motion } from "framer-motion";
import heroImage from "@/assets/hero-castle.jpg";

const MedievalButton = ({ 
  href, 
  children, 
  variant = "outline" 
}: { 
  href: string; 
  children: React.ReactNode; 
  variant?: "filled" | "outline"; 
}) => {
  const isFilled = variant === "filled";

  return (
    <motion.a
      href={href}
      className="relative group cursor-pointer block"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      {/* SVG shield/banner shape */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* Main shape - pointed banner ends */}
        <motion.path
          d={`M10 0 H190 L200 30 L190 60 H10 L0 30 Z`}
          className={isFilled 
            ? "fill-primary stroke-gold" 
            : "fill-transparent stroke-primary"}
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        {/* Inner decorative border */}
        <motion.path
          d={`M16 5 H184 L193 30 L184 55 H16 L7 30 Z`}
          className={isFilled
            ? "fill-none stroke-gold/40"
            : "fill-none stroke-primary/30"}
          strokeWidth="1"
          strokeDasharray="4 3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />
        {/* Corner ornaments */}
        {[[20, 8], [180, 8], [20, 52], [180, 52]].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="2"
            className="fill-gold"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + i * 0.15 }}
          />
        ))}
      </svg>

      {/* Hover glow effect */}
      <motion.div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
          isFilled ? "bg-gold/10" : "bg-primary/5"
        }`}
        style={{ clipPath: "polygon(5% 0%, 95% 0%, 100% 50%, 95% 100%, 5% 100%, 0% 50%)" }}
      />

      {/* Shimmer sweep on hover */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: "polygon(5% 0%, 95% 0%, 100% 50%, 95% 100%, 5% 100%, 0% 50%)" }}
      >
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      </div>

      {/* Text */}
      <span className={`relative z-10 block px-10 py-3.5 font-medieval text-lg tracking-wider ${
        isFilled ? "text-primary-foreground" : "text-primary"
      }`}>
        {/* Left fleuron */}
        <span className="inline-block mr-2 opacity-60 group-hover:opacity-100 transition-opacity text-gold text-sm">❧</span>
        {children}
        {/* Right fleuron (mirrored) */}
        <span className="inline-block ml-2 opacity-60 group-hover:opacity-100 transition-opacity text-gold text-sm scale-x-[-1]">❧</span>
      </span>
    </motion.a>
  );
};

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
        
        <div className="flex gap-6 justify-center flex-wrap items-center">
          <MedievalButton href="#about">Check Portfolio</MedievalButton>
          <MedievalButton href="#projects" variant="filled">View Projects</MedievalButton>
          <MedievalButton href="#contact">Contact Me</MedievalButton>
        </div>
        
        <div className="inline-block mt-12">
          <div className="w-24 h-1 bg-gold mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
