import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const waxSealVariants = {
  idle: { rotate: 0, scale: 1 },
  pressed: { rotate: [0, -10, 10, -5, 5, 0], scale: [1, 0.9, 1.05, 1], transition: { duration: 0.6 } },
};

const paragraphs = [
  {
    dropcap: "I",
    text: "'m a full-stack software engineer specializing in building scalable web applications and robust backend systems. With expertise spanning modern frameworks and cloud infrastructure, I develop solutions that combine clean architecture with optimal performance.",
  },
  {
    dropcap: "M",
    text: "y approach emphasizes test-driven development, maintainable code, and continuous integration. From database optimization to API design, I ensure every component is engineered for reliability and efficiency.",
  },
  {
    dropcap: "I",
    text: "'m passionate about creating high-quality software that solves real-world problems while maintaining best practices in security, scalability, and user experience.",
  },
];

const About = () => {
  const [sealBroken, setSealBroken] = useState(false);
  const [hoveredParagraph, setHoveredParagraph] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-4 medieval-gradient" ref={sectionRef}>
      <div className="container max-w-4xl mx-auto">
        {/* Title with animated quill line */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-medieval text-primary mb-4 text-shadow-gold">
            About Me
          </h2>
          <motion.div
            className="h-1 bg-gold mx-auto"
            initial={{ width: 0 }}
            animate={isInView ? { width: 128 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          />
        </motion.div>

        {/* Manuscript card */}
        <motion.div
          className="relative bg-card border-4 border-primary p-8 md:p-12 shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Decorative corner ornaments */}
          {[
            "top-3 left-3",
            "top-3 right-3 scale-x-[-1]",
            "bottom-3 left-3 scale-y-[-1]",
            "bottom-3 right-3 scale-[-1]",
          ].map((pos, i) => (
            <motion.div
              key={i}
              className={`absolute ${pos} text-gold text-2xl pointer-events-none select-none`}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 0.6 } : {}}
              transition={{ delay: 0.8 + i * 0.15 }}
            >
              ❦
            </motion.div>
          ))}

          {/* Animated side border pattern */}
          <motion.div
            className="absolute left-0 top-0 w-1 bg-gradient-to-b from-gold via-primary to-gold"
            initial={{ height: 0 }}
            animate={isInView ? { height: "100%" } : {}}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
          <motion.div
            className="absolute right-0 top-0 w-1 bg-gradient-to-b from-gold via-primary to-gold"
            initial={{ height: 0 }}
            animate={isInView ? { height: "100%" } : {}}
            transition={{ duration: 1.5, delay: 0.5 }}
          />

          {/* Paragraphs with interactive hover */}
          <div className="prose prose-lg max-w-none relative z-10">
            {paragraphs.map((para, idx) => (
              <motion.p
                key={idx}
                className="text-lg leading-relaxed text-foreground/90 mt-6 first:mt-0 cursor-default transition-colors duration-300 relative pl-2"
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + idx * 0.2 }}
                onMouseEnter={() => setHoveredParagraph(idx)}
                onMouseLeave={() => setHoveredParagraph(null)}
                style={{
                  textShadow:
                    hoveredParagraph === idx
                      ? "0 0 20px hsl(var(--gold) / 0.15)"
                      : "none",
                }}
              >
                {/* Hover indicator bar */}
                <motion.span
                  className="absolute left-0 top-0 w-0.5 bg-gold rounded-full"
                  animate={{
                    height: hoveredParagraph === idx ? "100%" : "0%",
                    opacity: hoveredParagraph === idx ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
                {/* Illuminated drop cap */}
                <span className="text-5xl font-medieval text-primary float-left mr-3 mt-1 leading-none select-none">
                  {para.dropcap}
                </span>
                {para.text}
              </motion.p>
            ))}
          </div>

          {/* Interactive wax seal */}
          <div className="flex justify-center mt-10">
            <motion.button
              className="relative group focus:outline-none"
              variants={waxSealVariants}
              animate={sealBroken ? "pressed" : "idle"}
              onClick={() => setSealBroken(!sealBroken)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle seal"
            >
              {/* Seal circle */}
              <div className="w-20 h-20 rounded-full bg-primary border-4 border-gold/50 flex items-center justify-center shadow-lg relative overflow-hidden">
                {/* Wax texture overlay */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-primary to-destructive opacity-80" />
                {/* Seal letter */}
                <span className="relative z-10 text-3xl font-medieval text-gold select-none">
                  M
                </span>
                {/* Shine */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold/20 to-transparent"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
              </div>

              {/* Tooltip */}
              <AnimatePresence>
                {!sealBroken && (
                  <motion.span
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground whitespace-nowrap font-serif"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: [0.4, 0.8, 0.4], y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 2, repeat: Infinity }, y: { duration: 0.3 } }}
                  >
                    Click the seal
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Hidden content revealed by seal */}
          <AnimatePresence>
            {sealBroken && (
              <motion.div
                className="mt-8 text-center"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-block border-2 border-gold/30 px-8 py-4 bg-card">
                  <p className="text-muted-foreground font-serif text-sm italic">
                    "Code is the modern alchemy — transforming logic into experience."
                  </p>
                  <div className="w-16 h-0.5 bg-gold/40 mx-auto mt-3" />
                  <p className="text-xs text-muted-foreground/60 mt-2 font-serif">— Mehul</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
