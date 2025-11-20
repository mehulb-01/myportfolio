import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-medieval text-primary mb-4 text-shadow-gold">
            Send a Missive
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="animate-fade-in">
            <h3 className="text-3xl font-medieval text-primary mb-6">
              Contact Information
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-gold mt-1" />
                <div>
                  <p className="font-medieval text-lg text-primary">By Raven Post</p>
                  <p className="text-foreground/80">artisan@medieval.realm</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-gold mt-1" />
                <div>
                  <p className="font-medieval text-lg text-primary">Location</p>
                  <p className="text-foreground/80">The Great Hall, Castle Keep</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-card border-2 border-primary">
              <p className="text-foreground/80 leading-relaxed italic">
                "Whether you seek to commission a new work or simply wish to exchange words, 
                I welcome all messengers to my hall."
              </p>
            </div>
          </div>
          
          <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
            <form className="space-y-6 bg-card border-4 border-primary p-8">
              <div>
                <label className="block text-sm font-medieval text-primary mb-2">
                  Your Name
                </label>
                <Input 
                  placeholder="Enter thy name" 
                  className="border-2 border-stone bg-background"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medieval text-primary mb-2">
                  Your Message
                </label>
                <Textarea 
                  placeholder="Pen thy message here..." 
                  rows={6}
                  className="border-2 border-stone bg-background resize-none"
                />
              </div>
              
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medieval text-lg border-2 border-gold"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
