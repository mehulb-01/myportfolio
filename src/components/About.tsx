const About = () => {
  return (
    <section id="about" className="py-20 px-4 medieval-gradient">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-medieval text-primary mb-4 text-shadow-gold">
            About the Artisan
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto" />
        </div>
        
        <div className="bg-card border-4 border-primary p-8 md:p-12 shadow-2xl animate-fade-in">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl leading-relaxed text-foreground first-letter:text-7xl first-letter:font-medieval first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-1">
              In the hallowed tradition of master craftsmen of old, I dedicate myself to the noble art of creation. 
              With skills honed through years of devoted practice, I forge works that blend timeless artistry with 
              modern enchantments.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/90 mt-6">
              Like the illuminated manuscripts of medieval scribes, each project is approached with meticulous care 
              and unwavering attention to detail. From the foundation stones to the highest turret, every element 
              serves the greater vision of excellence.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/90 mt-6">
              My quest is eternal: to create works of lasting beauty and function, worthy of standing alongside 
              the great achievements of both past and present masters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
