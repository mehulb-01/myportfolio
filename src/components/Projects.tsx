import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const projects = [
  {
    title: "The Great Cathedral",
    description: "A magnificent structure of soaring ambition, crafted with devotion and precision over many seasons.",
    year: "MMXXIII",
  },
  {
    title: "Royal Tapestry",
    description: "Intricate patterns woven with golden threads, telling stories of valor and wisdom.",
    year: "MMXXIII",
  },
  {
    title: "Illuminated Codex",
    description: "Ancient knowledge preserved in gilded pages, each letter a work of art unto itself.",
    year: "MMXXII",
  },
  {
    title: "Castle Fortifications",
    description: "Impenetrable walls and towers designed to stand strong against any siege.",
    year: "MMXXII",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 medieval-gradient">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-medieval text-primary mb-4 text-shadow-gold">
            Works of Renown
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="border-4 border-primary hover:border-gold transition-all duration-300 hover:shadow-2xl animate-fade-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-3xl font-medieval text-primary">
                    {project.title}
                  </CardTitle>
                  <span className="text-sm font-medieval text-gold">
                    {project.year}
                  </span>
                </div>
                <div className="w-16 h-0.5 bg-gold" />
              </CardHeader>
              <CardContent>
                <CardDescription className="text-lg text-foreground/80 leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
