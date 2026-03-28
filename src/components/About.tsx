import { useState, useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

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

const Dragon = ({ containerRef }: { containerRef: React.RefObject<HTMLDivElement> }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [facingLeft, setFacingLeft] = useState(false);
  const [isOverText, setIsOverText] = useState(false);
  const lastX = useRef(0);

  // Smooth spring follow
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Clamp within container
      const clampedX = Math.max(20, Math.min(rect.width - 60, x));
      const clampedY = Math.max(20, Math.min(rect.height - 60, y));

      mouseX.set(clampedX - 30);
      mouseY.set(clampedY - 25);

      setFacingLeft(x < lastX.current);
      lastX.current = x;

      // Check if cursor is over text area
      const target = e.target as HTMLElement;
      const overText = !!target.closest(".about-text-area");
      setIsOverText(overText);
    };

    container.addEventListener("mousemove", handleMove);
    return () => container.removeEventListener("mousemove", handleMove);
  }, [containerRef, mouseX, mouseY]);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        x: springX,
        y: springY,
        zIndex: isOverText ? 0 : 20,
      }}
    >
      <motion.svg
        width="60"
        height="50"
        viewBox="0 0 80 65"
        className={`transition-transform duration-200 ${facingLeft ? "scale-x-[-1]" : ""}`}
        animate={{ rotate: isOverText ? [0, -3, 3, 0] : 0 }}
        transition={{ duration: 2, repeat: isOverText ? Infinity : 0 }}
      >
        {/* Body */}
        <ellipse cx="40" cy="38" rx="18" ry="12" className="fill-primary" opacity="0.85" />
        {/* Belly */}
        <ellipse cx="40" cy="42" rx="12" ry="7" className="fill-gold" opacity="0.3" />
        {/* Neck */}
        <path d="M30 32 Q22 22 18 14" stroke="hsl(var(--primary))" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" />
        {/* Head */}
        <ellipse cx="16" cy="12" rx="8" ry="6" className="fill-primary" opacity="0.9" />
        {/* Snout */}
        <ellipse cx="10" cy="13" rx="4" ry="3" className="fill-primary" opacity="0.8" />
        {/* Eye */}
        <circle cx="14" cy="10" r="1.8" className="fill-gold" />
        <circle cx="14.5" cy="10" r="0.8" className="fill-foreground" />
        {/* Horns */}
        <path d="M18 7 L16 1" stroke="hsl(var(--gold))" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M21 8 L20 2" stroke="hsl(var(--gold))" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
        {/* Wings */}
        <motion.path
          d="M35 30 Q30 12 42 8 Q48 14 50 28"
          className="fill-primary"
          opacity="0.5"
          animate={{ d: [
            "M35 30 Q30 12 42 8 Q48 14 50 28",
            "M35 30 Q28 6 44 2 Q52 10 50 28",
            "M35 30 Q30 12 42 8 Q48 14 50 28",
          ]}}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M42 30 Q40 16 52 12 Q56 18 54 28"
          className="fill-primary"
          opacity="0.35"
          animate={{ d: [
            "M42 30 Q40 16 52 12 Q56 18 54 28",
            "M42 30 Q38 10 54 6 Q60 14 54 28",
            "M42 30 Q40 16 52 12 Q56 18 54 28",
          ]}}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
        />
        {/* Tail */}
        <motion.path
          d="M58 38 Q68 36 74 30 Q76 28 74 26"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          opacity="0.7"
          animate={{ d: [
            "M58 38 Q68 36 74 30 Q76 28 74 26",
            "M58 38 Q70 42 76 36 Q78 32 74 30",
            "M58 38 Q68 36 74 30 Q76 28 74 26",
          ]}}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Legs */}
        <path d="M32 48 L30 56 L34 56" className="fill-primary" opacity="0.7" />
        <path d="M48 48 L46 56 L50 56" className="fill-primary" opacity="0.7" />
        {/* Nostril smoke puff */}
        <motion.circle
          cx="7" cy="11" r="1.5"
          className="fill-muted-foreground"
          animate={{ opacity: [0, 0.4, 0], cx: [7, 3, 0], cy: [11, 9, 7], r: [1, 2, 3] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
      </motion.svg>
    </motion.div>
  );
};

const About = () => {
  const [hoveredParagraph, setHoveredParagraph] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-4 medieval-gradient" ref={sectionRef}>
      <div className="container max-w-4xl mx-auto">
        {/* Title */}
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
          ref={cardRef}
          className="relative bg-card border-4 border-primary p-8 md:p-12 shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Corner ornaments */}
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

          {/* Side borders */}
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

          {/* Dragon that follows cursor */}
          <Dragon containerRef={cardRef} />

          {/* Paragraphs */}
          <div className="prose prose-lg max-w-none relative about-text-area" style={{ zIndex: 10 }}>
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
                <motion.span
                  className="absolute left-0 top-0 w-0.5 bg-gold rounded-full"
                  animate={{
                    height: hoveredParagraph === idx ? "100%" : "0%",
                    opacity: hoveredParagraph === idx ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
                <span className="text-5xl font-medieval text-primary float-left mr-3 mt-1 leading-none select-none">
                  {para.dropcap}
                </span>
                {para.text}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
