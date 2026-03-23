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

      {/* Medieval Scroll Container */}
      <div className="relative z-10 mx-4 max-w-3xl w-full animate-fade-in">
        {/* Scroll SVG frame */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 600 400" preserveAspectRatio="none" fill="none">
          {/* Parchment background */}
          <rect x="20" y="30" width="560" height="340" rx="4" className="fill-parchment/85" />
          
          {/* Outer ornate border */}
          <motion.rect
            x="15" y="25" width="570" height="350" rx="6"
            className="stroke-gold"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          {/* Inner decorative border */}
          <motion.rect
            x="30" y="40" width="540" height="320" rx="3"
            className="stroke-primary/30"
            strokeWidth="1"
            strokeDasharray="8 4 2 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, delay: 0.5 }}
          />

          {/* Top center crown/crest ornament */}
          <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
            <rect x="260" y="16" width="80" height="20" rx="2" className="fill-parchment" />
            <text x="300" y="32" textAnchor="middle" className="fill-gold font-medieval" fontSize="14">⚜ ✦ ⚜</text>
          </motion.g>

          {/* Corner flourishes - ornate L-shapes with circles */}
          {[
            { x: 25, y: 35, rotate: 0 },
            { x: 575, y: 35, rotate: 90 },
            { x: 575, y: 365, rotate: 180 },
            { x: 25, y: 365, rotate: 270 },
          ].map((corner, i) => (
            <motion.g
              key={i}
              transform={`translate(${corner.x}, ${corner.y}) rotate(${corner.rotate})`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.2 }}
            >
              <circle r="4" className="fill-gold" />
              <line x1="6" y1="0" x2="30" y2="0" className="stroke-gold" strokeWidth="1.5" />
              <line x1="0" y1="6" x2="0" y2="30" className="stroke-gold" strokeWidth="1.5" />
              <circle cx="30" cy="0" r="2" className="fill-primary/50" />
              <circle cx="0" cy="30" r="2" className="fill-primary/50" />
            </motion.g>
          ))}

          {/* Side chain/link decorations */}
          {[...Array(5)].map((_, i) => (
            <motion.g key={`chain-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ delay: 1.2 + i * 0.1 }}>
              <circle cx="22" cy={80 + i * 55} r="3" className="stroke-gold fill-none" strokeWidth="1" />
              <circle cx="578" cy={80 + i * 55} r="3" className="stroke-gold fill-none" strokeWidth="1" />
            </motion.g>
          ))}

          {/* Bottom center ornament */}
          <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
            <rect x="240" y="360" width="120" height="16" rx="2" className="fill-parchment" />
            <text x="300" y="373" textAnchor="middle" className="fill-gold/70" fontSize="11">— ✦ ❖ ✦ —</text>
          </motion.g>
        </svg>

        {/* Content inside the scroll */}
        <div className="relative text-center px-12 md:px-20 py-16">
          {/* Illuminated initial letter drop cap effect */}
          <motion.div
            className="mb-4"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="text-gold text-2xl tracking-[0.5em] font-serif uppercase text-xs">
              ✧ Portfolio ✧
            </span>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl font-medieval text-primary mb-4 text-shadow-gold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Mehul.
          </motion.h1>

          {/* Decorative divider */}
          <motion.div
            className="flex items-center justify-center gap-3 mb-5"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold text-lg">⚜</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
          </motion.div>
          
          <motion.p
            className="text-lg md:text-xl text-foreground/80 max-w-xl mx-auto mb-10 font-serif italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Full-Stack Developer & Software Engineer
          </motion.p>
          
          <motion.div
            className="flex gap-6 justify-center flex-wrap items-center"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <MedievalButton href="#about">Check Portfolio</MedievalButton>
            <MedievalButton href="#projects" variant="filled">View Projects</MedievalButton>
            <MedievalButton href="#contact">Contact Me</MedievalButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
