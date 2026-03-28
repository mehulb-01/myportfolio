import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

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
  const [hoveredParagraph, setHoveredParagraph] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-4 medieval-gradient" ref={sectionRef}>
      <div className="container max-w-4xl mx-auto">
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

        <motion.div
          className="relative bg-card border-4 border-primary p-8 md:p-12 shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {["top-3 left-3", "top-3 right-3 scale-x-[-1]", "bottom-3 left-3 scale-y-[-1]", "bottom-3 right-3 scale-[-1]"].map((pos, i) => (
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
                  textShadow: hoveredParagraph === idx ? "0 0 20px hsl(var(--gold) / 0.15)" : "none",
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
