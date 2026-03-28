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

import ScrollDownButton from "@/components/ScrollDownButton";

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen flex items-center px-4 sm:px-6 section-light">
      <div className="container max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4 font-light">Work</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-[#0a0a0a] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Featured Projects
          </h2>
          <div className="elegant-divider" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#ddd]">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#f5f5f5] p-6 sm:p-8 lg:p-10 group hover:bg-white transition-colors duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs tracking-widest text-gold font-light">{project.year}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-light text-[#0a0a0a] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {project.title}
              </h3>
              <div className="w-8 h-px bg-gold mb-4 group-hover:w-16 transition-all duration-300" />
              <p className="text-sm text-[#555] leading-relaxed font-light">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      <ScrollDownButton darkBackground={false} nextSectionId="contact" currentSectionId="projects" />
    </section>
  );
};

export default Projects;
