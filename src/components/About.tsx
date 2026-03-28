import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styled from "styled-components";
import ScrollDownButton from "@/components/ScrollDownButton";

const StyledWrapper = styled.div`
  display: inline;

  .tooltip-container {
    --background: #b8860b;
    position: relative;
    cursor: pointer;
    display: inline-flex;
    transition: all 0.2s;
    padding: 0 0.2em;
    border: 1px solid transparent;
  }

  .tooltip {
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    padding: 0.3em 0.6em;
    opacity: 0;
    pointer-events: none;
    transition: all 0.3s;
    color: #fff;
    background: var(--background);
    white-space: nowrap;
    font-size: 0.75rem;
    z-index: 50;
  }

  .tooltip::before {
    position: absolute;
    content: "";
    height: 0.6em;
    width: 0.6em;
    bottom: -0.2em;
    left: 50%;
    transform: translate(-50%) rotate(45deg);
    background: var(--background);
  }

  .tooltip-container:hover .tooltip {
    top: -170%;
    border-radius: 0.25em;
    opacity: 1;
    pointer-events: auto;
  }

  .text {
    color: #b8860b;
    font-weight: 400;
    height: fit-content;
    position: relative;
    display: inline-block;
  }

  .text::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--background);
    transition: width 0.3s ease;
  }

  .text:hover::after {
    width: 100%;
  }
`;

const Tip = ({ label, tip }: { label: string; tip: string }) => (
  <StyledWrapper>
    <div className="tooltip-container">
      <span className="tooltip">{tip}</span>
      <div className="text">{label}</div>
    </div>
  </StyledWrapper>
);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const paragraphs = [
    <>
      I'm a <Tip label="Python" tip="NumPy, Pandas, Flask, Django" /> engineer with a strong foundation in building clean, efficient software. From scripting and algorithm design to full-fledged web backends using <Tip label="Flask" tip="Lightweight Python web framework" /> and <Tip label="Django" tip="Full-stack Python web framework" />, I craft solutions that are both performant and maintainable.
    </>,
    <>
      My work in <Tip label="Data Science & Wrangling" tip="EDA, feature engineering, pipelines" /> spans the full pipeline — exploratory analysis, feature engineering, and rich visualizations using <Tip label="Matplotlib" tip="Python plotting library" /> and <Tip label="Seaborn" tip="Statistical data visualization" />. I turn raw, messy data into clear, actionable insight.
    </>,
    <>
      I work extensively with <Tip label="AI & ML" tip="TensorFlow, PyTorch, Scikit-learn" /> tooling — fine-tuning models, engineering prompts for <Tip label="LLMs" tip="Large Language Models" />, and building pipelines with <Tip label="TensorFlow" tip="Google's ML framework" />, <Tip label="PyTorch" tip="Meta's deep learning framework" />, and <Tip label="Scikit-learn" tip="Classical ML algorithms" />. I believe intelligent systems should be purposeful, not just powerful.
    </>,
    <>
      <Tip label="Automation" tip="Selenium, cron jobs, CI/CD scripting" /> is where I eliminate friction. Whether it's orchestrating workflows, building scrapers with <Tip label="Selenium" tip="Browser automation tool" />, or wiring up <Tip label="CI/CD" tip="Continuous Integration & Deployment" /> pipelines — I make repetitive things disappear so the important work can breathe.
    </>,
  ];

  return (
    <section id="about" className="min-h-screen flex items-center px-4 sm:px-6 section-light" ref={sectionRef}>
      <div className="container max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-[#0a0a0a] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            About Me
          </h2>
          <div className="elegant-divider" />
        </motion.div>

        <div className="space-y-4 sm:space-y-6">
          {paragraphs.map((text, idx) => (
            <motion.p
              key={idx}
              className="text-sm sm:text-base leading-7 sm:leading-8 text-[#555] font-light"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.15 }}
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
      
      <ScrollDownButton darkBackground={false} nextSectionId="skills" currentSectionId="about" />
    </section>
  );
};

export default About;
