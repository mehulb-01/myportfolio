import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const paragraphs = [
  "I'm a full-stack software engineer specializing in building scalable web applications and robust backend systems. With expertise spanning modern frameworks and cloud infrastructure, I develop solutions that combine clean architecture with optimal performance.",
  "My approach emphasizes test-driven development, maintainable code, and continuous integration. From database optimization to API design, I ensure every component is engineered for reliability and efficiency.",
  "I'm passionate about creating high-quality software that solves real-world problems while maintaining best practices in security, scalability, and user experience.",
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="min-h-screen flex items-center px-4 section-light" ref={sectionRef}>
      <div className="container max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-5xl md:text-6xl font-light text-[#0a0a0a] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            About Me
          </h2>
          <div className="elegant-divider" />
        </motion.div>

        <div className="space-y-6">
          {paragraphs.map((text, idx) => (
            <motion.p
              key={idx}
              className="text-base leading-8 text-[#555] font-light"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.15 }}
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
