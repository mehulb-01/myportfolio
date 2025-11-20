import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack marketplace with payment integration, real-time inventory management, and microservices architecture.",
    year: "2023",
  },
  {
    title: "Analytics Dashboard",
    description: "Data visualization platform with WebSocket connections, Redis caching, and GraphQL API.",
    year: "2023",
  },
  {
    title: "API Gateway Service",
    description: "Scalable REST API with JWT authentication, rate limiting, and comprehensive documentation.",
    year: "2022",
  },
  {
    title: "DevOps Pipeline",
    description: "CI/CD infrastructure with automated testing, containerization, and zero-downtime deployments.",
    year: "2022",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 medieval-gradient">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-medieval text-primary mb-4 text-shadow-gold">
            Featured Projects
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
