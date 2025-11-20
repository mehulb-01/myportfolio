const About = () => {
  return (
    <section id="about" className="py-20 px-4 medieval-gradient">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-medieval text-primary mb-4 text-shadow-gold">
            About Me
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto" />
        </div>
        
        <div className="bg-card border-4 border-primary p-8 md:p-12 shadow-2xl animate-fade-in">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl leading-relaxed text-foreground first-letter:text-7xl first-letter:font-medieval first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-1">
              I'm a full-stack software engineer specializing in building scalable web applications and 
              robust backend systems. With expertise spanning modern frameworks and cloud infrastructure, 
              I develop solutions that combine clean architecture with optimal performance.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/90 mt-6">
              My approach emphasizes test-driven development, maintainable code, and continuous integration. 
              From database optimization to API design, I ensure every component is engineered for reliability 
              and efficiency.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/90 mt-6">
              I'm passionate about creating high-quality software that solves real-world problems while 
              maintaining best practices in security, scalability, and user experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
