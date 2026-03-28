import { Code2, ChartScatter, BrainCircuit, Workflow } from "lucide-react";
import CyberPattern from "@/components/CyberPattern";
import ScrollDownButton from "@/components/ScrollDownButton";

const skills = [
  {
    icon: Code2,
    title: "Python",
    description: "NumPy, Pandas, Flask, Django, scripting, and algorithm design",
  },
  {
    icon: ChartScatter,
    title: "Data Science",
    description: "EDA, feature engineering, data pipelines, visualization with Matplotlib & Seaborn",
  },
  {
    icon: BrainCircuit,
    title: "AI & ML",
    description: "LLM prompt engineering, TensorFlow, PyTorch, Scikit-learn, and model fine-tuning",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Selenium, web scraping, cron jobs, workflow orchestration, and CI/CD scripting",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative min-h-screen flex items-center px-4 sm:px-6 section-dark">
      <CyberPattern />
      <div className="container relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-[#f5f5f5] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Technical Skills
          </h2>
          <div className="elegant-divider" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {skills.map((skill, index) => (
            <div key={index} className="p-6 sm:p-8">
              <skill.icon className="w-8 h-8 text-gold mb-6" strokeWidth={1.5} />
              <h3 className="text-lg sm:text-xl font-light text-[#f5f5f5] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {skill.title}
              </h3>
              <p className="text-sm text-[#a0a0a0] leading-relaxed font-light">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      <ScrollDownButton darkBackground={true} nextSectionId="projects" currentSectionId="skills" />
    </section>
  );
};

export default Skills;
