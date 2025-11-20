import { Scroll, Hammer, Shield, Swords } from "lucide-react";

const skills = [
  {
    icon: Scroll,
    title: "Ancient Wisdom",
    description: "Knowledge passed down through generations of master craftsmen",
  },
  {
    icon: Hammer,
    title: "Master Craftsmanship",
    description: "Precision and artistry in every creation",
  },
  {
    icon: Shield,
    title: "Fortified Solutions",
    description: "Built to withstand the test of time",
  },
  {
    icon: Swords,
    title: "Strategic Vision",
    description: "Carefully planned campaigns for success",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 bg-background">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-medieval text-primary mb-4 text-shadow-gold">
            Skills & Expertise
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
