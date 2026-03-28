import { motion } from "framer-motion";
import ElegantButton from "@/components/ElegantButton";
import CyberPattern from "@/components/CyberPattern";
import ScrollDownButton from "@/components/ScrollDownButton";
import logo from "@/assets/logo.png";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden section-dark">
      <CyberPattern />

      {/* Logo — top left, aligned with music button */}
      <img
        src={logo}
        alt="logo"
        className="absolute top-4 left-4 z-10"
        style={{ height: "48px", width: "auto" }}
      />

      <div className="container relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light text-[#f5f5f5] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Mehul.
          </h1>

          <div className="elegant-divider mb-6" />
          <br></br>
          <p className="text-sm sm:text-base md:text-lg text-[#a0a0a0] max-w-md mx-auto mb-12 font-light tracking-wide">
            CS Engineer
          </p>

          <div className="flex gap-3 sm:gap-4 justify-center flex-wrap items-center">
            <ElegantButton href="#about" variant="dark">About</ElegantButton>
            <ElegantButton href="#projects" variant="dark">Projects</ElegantButton>
            <ElegantButton href="#contact" variant="dark">Contact</ElegantButton>
          </div>
        </motion.div>
      </div>
      
      <ScrollDownButton darkBackground={true} nextSectionId="about" currentSectionId="hero" />
    </section>
  );
};

export default Hero;
