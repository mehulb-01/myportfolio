import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import GhostEntry from "@/components/GhostEntry";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { viewTracker } from "@/utils/viewTracker";

const Index = () => {
  const navigate = useNavigate();

  // Track page view on mount
  useEffect(() => {
    viewTracker.trackView();
  }, []);

  const handleSecretSequence = () => {
    navigate('/admin');
  };

  return (
    <div className="min-h-screen">
      <GhostEntry onSecretSequence={handleSecretSequence} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <ChatBot />
    </div>
  );
};

export default Index;
