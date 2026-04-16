import { Mail, MapPin, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ElegantButton from "@/components/ElegantButton";
import CyberPattern from "@/components/CyberPattern";
import ScrollDownButton from "@/components/ScrollDownButton";
import { useState, FormEvent } from "react";
import { messageStorage } from "@/utils/messageStorage";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.message.trim()) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Store the message
      messageStorage.addMessage(formData.name, formData.message);
      
      // Reset form
      setFormData({ name: '', message: '' });
      setSubmitStatus('success');
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: 'name' | 'message', value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSubmitStatus('idle');
  };
  return (
    <section id="contact" className="relative min-h-screen flex items-center px-4 sm:px-6 section-dark">
      <CyberPattern />
      <div className="container relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4 font-light">Reach Out</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-[#f5f5f5] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Get In Touch
          </h2>
          <div className="elegant-divider" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          <div>
            <p className="text-sm text-[#a0a0a0] leading-7 sm:leading-8 font-light mb-8 sm:mb-10">
              Open to discussing new projects, collaborations, and opportunities.
              Let's build something great together.
            </p>

            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs tracking-widest uppercase text-[#666] mb-1 font-light">Email</p>
                  <p className="text-sm text-[#f5f5f5] font-light break-all">9xhackedx9@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <p className="text-xs tracking-widest uppercase text-[#666] mb-1 font-light">Location</p>
                  <p className="text-sm text-[#f5f5f5] font-light">Kolkata — Available for Remote Work</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2 font-light">
                Name
              </label>
              <Input
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Your name"
                className="border-0 border-b border-[#333] rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-gold transition-colors font-light text-sm text-[#f5f5f5] placeholder:text-[#555]"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2 font-light">
                Message
              </label>
              <Textarea
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Your message..."
                rows={5}
                className="border-0 border-b border-[#333] rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-gold transition-colors resize-none font-light text-sm text-[#f5f5f5] placeholder:text-[#555]"
                disabled={isSubmitting}
              />
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="text-sm text-green-400 font-light">
                Message sent successfully! I'll get back to you soon.
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="text-sm text-red-400 font-light">
                Please fill in all fields before sending.
              </div>
            )}

            <ElegantButton type="submit" variant="dark" disabled={isSubmitting}>
              <span className="flex items-center justify-center gap-2">
                <Send className="w-3 h-3" strokeWidth={1.5} />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </span>
            </ElegantButton>
          </form>
        </div>
      </div>
      
      <ScrollDownButton darkBackground={true} nextSectionId="footer" currentSectionId="contact" />
    </section>
  );
};

export default Contact;
