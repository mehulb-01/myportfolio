import { Code2, ChartScatter, BrainCircuit, Workflow } from "lucide-react";

const skills = [
  {
    icon: Code2,
    title: "Python",
    description: "NumPy, Pandas, Flask, Django, scripting, and algorithm design",
  },
  {
    icon: ChartScatter,
    title: "Data Science & Wrangling",
    description: "EDA, feature engineering, data pipelines, visualization with Matplotlib & Seaborn",
  },
  {
    icon: BrainCircuit,
    title: "AI Tools Expertise",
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
    <section id="skills" className="py-20 px-4 bg-background">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-medieval text-primary mb-4 text-shadow-gold">
            Technical Skills
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-card border-2 border-primary p-6 hover:border-gold transition-all duration-300 hover:shadow-xl animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex justify-center mb-4">
                <skill.icon className="w-16 h-16 text-primary group-hover:text-gold transition-colors" />
              </div>
              <h3 className="text-2xl font-medieval text-primary mb-3 text-center">
                {skill.title}
              </h3>
              <p className="text-foreground/80 text-center leading-relaxed">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
