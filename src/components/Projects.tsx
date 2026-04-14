const projects = [
  {
    title: "OsteoGuard-AI",
    description: "An intelligent clinical support system for bone health diagnostics using ResNet50 deep learning model to classify radiographic images into Normal, Osteopenia, and Osteoporosis categories.",
    year: "2026",
    githubUrl: "https://github.com/mehulb-01/finyp",
    status: "available"
  },
  {
    title: "Coming Soon",
    description: "",
    year: "",
    githubUrl: "",
    status: "coming-soon"
  },
  {
    title: "Coming Soon",
    description: "",
    year: "",
    githubUrl: "",
    status: "coming-soon"
  },
  {
    title: "Coming Soon",
    description: "",
    year: "",
    githubUrl: "",
    status: "coming-soon"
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
              className={`bg-[#f5f5f5] p-6 sm:p-8 lg:p-10 transition-colors duration-300 ${
                project.status === 'available' 
                  ? 'group hover:bg-white cursor-pointer' 
                  : 'cursor-not-allowed opacity-75'
              }`}
              onClick={() => {
                if (project.status === 'available' && project.githubUrl) {
                  window.open(project.githubUrl, '_blank');
                }
              }}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs tracking-widest text-gold font-light">{project.year}</span>
                {project.status === 'coming-soon' && (
                  <span className="text-xs tracking-widest text-[#888] font-light">Coming Soon</span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-light text-[#0a0a0a] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {project.title}
              </h3>
              <div className={`w-8 h-px mb-4 transition-all duration-300 ${
                project.status === 'available' ? 'bg-gold group-hover:w-16' : 'bg-[#999]'
              }`} />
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
