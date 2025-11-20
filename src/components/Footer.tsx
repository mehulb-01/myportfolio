const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8 border-t-4 border-gold">
      <div className="container max-w-6xl mx-auto px-4 text-center">
        <div className="mb-4">
          <div className="w-24 h-1 bg-gold mx-auto mb-4" />
          <p className="font-medieval text-2xl mb-2">Medieval Artisan</p>
          <p className="text-sm opacity-80">
            Crafted with devotion in the year of our code MMXXIV
          </p>
        </div>
        
        <div className="flex justify-center gap-6 mt-6">
          <a href="#about" className="hover:text-gold transition-colors">About</a>
          <a href="#skills" className="hover:text-gold transition-colors">Skills</a>
          <a href="#projects" className="hover:text-gold transition-colors">Works</a>
          <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
