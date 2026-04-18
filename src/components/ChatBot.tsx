import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styled from "styled-components";
import logo from "@/assets/logo.png";
import { messageStorage } from "@/utils/messageStorage";

const AnimatedSendButton = styled.div`
  .Btn {
    width: 35px;
    height: 35px;
    border: none;
    border-radius: 50%;
    background: linear-gradient(to right,#77530a,#ffd277,#77530a,#77530a,#ffd277,#77530a);
    background-size: 250%;
    background-position: left;
    color: #ffd277;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition-duration: 1s;
    overflow: hidden;
  }

  .Btn::before {
    position: absolute;
    content: "";
    display: flex;
    align-items: center;
    justify-content: center;
    width: 95%;
    height: 95%;
    border-radius: 50%;
    transition-duration: 1s;
    background-color: rgba(0, 0, 0, 0.842);
    background-size: 200%;
  }

  .Btn:hover {
    background-position: right;
    transition-duration: 1s;
  }

  .Btn:hover::before {
    background-position: right;
    transition-duration: 1s;
  }

  .Btn:active {
    transform: scale(0.95);
  }

  .Btn svg {
    position: relative;
    z-index: 1;
    width: 14px;
    height: 14px;
    fill: #ffd277;
    stroke: #ffd277;
  }

  .Btn.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .Btn.disabled:hover {
    background-position: left;
  }

  .Btn.disabled:hover::before {
    background-position: left;
  }

  .Btn.disabled:active {
    transform: none;
  }
`;

const SectionLink = styled.span`
  color: hsl(var(--gold));
  cursor: pointer;
  text-decoration: underline;
  text-decoration-color: hsl(var(--gold));
  text-underline-offset: 2px;
  transition: all 0.3s ease;
  font-weight: 500;

  &:hover {
    color: #ffd277;
    text-shadow: 0 0 8px hsl(var(--gold) / 0.5);
  }
`;

const AnimatedOptionButton = styled.div<{ optionText: string }>`
  .button {
    margin: 0;
    height: auto;
    background: transparent;
    padding: 0;
    border: none;
    cursor: pointer;
    font-size: 0.875em;
    font-family: "Inter", sans-serif;
    position: relative;
    color: rgba(255, 255, 255, 0.6);
    letter-spacing: 1px;
    text-decoration: none;
    transition: color 0.3s ease;
  }

  .button:hover {
    color: hsl(var(--gold));
  }

  .hover-text {
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 100%;
    overflow: hidden;
    transition: width 0.5s ease;
    white-space: nowrap;
    color: hsl(var(--gold));
    box-sizing: border-box;
  }

  .hover-text::after {
    content: "";
    position: absolute;
    right: -6px;
    top: 0;
    width: 4px;
    height: 100%;
    background: hsl(var(--gold));
  }

  .button:hover .hover-text {
    width: 100%;
    filter: drop-shadow(0 0 8px hsl(var(--gold)));
  }

  .hover-text::before {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
`;

const StyledChatBtn = styled.button`
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid hsl(var(--gold) / 0.5);
  background: #0a0a0a;
  cursor: pointer;
  position: relative;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
  transition: all 0.2s ease-out;
  color: hsl(var(--gold));
  will-change: transform, box-shadow;

  &:hover {
    border-color: hsl(var(--gold));
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.6), 0 0 12px hsl(var(--gold) / 0.3);
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const Card = styled(motion.div)`
  position: relative;
  width: 340px;
  max-width: calc(100vw - 2rem);
  height: 460px;
  border-radius: 1rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: #fff;
  background: radial-gradient(circle at 50% 0%, #2a2a2a 0%, #131313 70%);
  box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.7);
`;

type Message = { from: "user" | "bot"; text: string; isOption?: boolean; email?: string };

const RESPONSES: { keywords: string[]; reply: string }[] = [
  {
    keywords: ["hello", "hi", "greetings", "hey"],
    reply: "Hello! I'm here to help you learn more about Mehul's skills, projects, and how to get in touch.",
  },
  {
    keywords: ["skill", "skills", "tech", "stack", "language", "know", "expertise"],
    reply: "Mehul specializes in Python, Data Science, AI tools (LLMs, PyTorch), and Automation. His tech stack includes NumPy, Pandas, Flask, and more.",
  },
  {
    keywords: ["project", "projects", "work", "built", "portfolio"],
    reply: "You can find Mehul's projects in the Projects section below. He has worked on several interesting applications and tools.",
  },
  {
    keywords: ["contact", "reach", "hire", "email", "message"],
    reply: "The best way to reach Mehul is through the Contact section below. He'll get back to you as soon as possible.",
  },
  {
    keywords: ["about", "who", "mehul", "engineer", "developer"],
    reply: "Mehul is a software developer focused on Python, data science, and AI. He builds intelligent applications and automation tools.",
  },
  {
    keywords: ["experience", "years", "background"],
    reply: "Mehul has extensive experience in Python development, data analysis, and creating AI-powered solutions for various applications.",
  },
];

const DEFAULT_REPLY =
  "I'm not sure I understand your question. Try asking about Mehul's skills, projects, or how to contact him.";

function getBotReply(input: string): string {
  const lower = input.toLowerCase();
  for (const { keywords, reply } of RESPONSES) {
    if (keywords.some((k) => lower.includes(k))) return reply;
  }
  return DEFAULT_REPLY;
}

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      from: "bot", 
      text: "Hello! How can I help you today?",
      isOption: true
    },
  ]);
  const [input, setInput] = useState("");
  const [email, setEmail] = useState("");
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [currentQuery, setCurrentQuery] = useState("");
  const [hasSelectedFirstOption, setHasSelectedFirstOption] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      // Close chatbot after scrolling to section
      setOpen(false);
    }
  };

  const createSectionLink = (text: string, sectionId: string) => {
    return (
      <SectionLink onClick={() => scrollToSection(sectionId)}>
        {text}
      </SectionLink>
    );
  };

  const renderMessageWithLinks = (text: string) => {
    // Replace section references with clickable links
    if (text.includes("Projects section below")) {
      return (
        <>
          You can find Mehul's projects in the {createSectionLink("Projects section below", "projects")}. He has worked on several interesting applications and tools.
        </>
      );
    }
    if (text.includes("Contact section below")) {
      return (
        <>
          The best way to reach Mehul is through {createSectionLink("Contact section below", "contact")}. He'll get back to you as soon as possible.
        </>
      );
    }
    return text;
  };

  const handleOptionClick = (option: string) => {
    const userMsg: Message = { from: "user", text: option };
    setMessages((prev) => [...prev, userMsg]);
    
    // Mark that user has selected first option
    setHasSelectedFirstOption(true);
    
    if (option === "Other assistance") {
      setShowEmailInput(true);
      setCurrentQuery(option);
      const botMsg: Message = { 
        from: "bot", 
        text: "Please provide your email address and describe how I can help you:",
        isOption: true
      };
      setMessages((prev) => [...prev, botMsg]);
    } else {
      let botResponse = "";
      switch (option) {
        case "About Mehul's skills":
          botResponse = "Mehul specializes in Python, Data Science, AI tools (LLMs, PyTorch), and Automation. His tech stack includes NumPy, Pandas, Flask, and more.";
          break;
        case "View projects":
          botResponse = "You can find Mehul's projects in the Projects section below. He has worked on several interesting applications and tools.";
          break;
        case "Contact information":
          botResponse = "The best way to reach Mehul is through Contact section below. He'll get back to you as soon as possible.";
          break;
        default:
          botResponse = "I'm here to help. Please choose one of the options or describe what you need.";
      }
      
      const botMsg: Message = { from: "bot", text: botResponse };
      setMessages((prev) => [...prev, botMsg]);
    }
  };

  const sendEmailQuery = () => {
    const trimmedEmail = email.trim();
    const trimmedQuery = currentQuery.trim();
    
    if (!trimmedEmail || !trimmedQuery) {
      return;
    }

    // Store the query in localStorage for admin terminal
    messageStorage.addMessage(trimmedEmail, trimmedQuery);

    const userMsg: Message = { 
      from: "user", 
      text: `Email: ${trimmedEmail}\nQuery: ${trimmedQuery}`,
      email: trimmedEmail
    };
    
    const botMsg: Message = { 
      from: "bot", 
      text: "Thank you! Your request has been received. Mehul will get back to you soon."
    };
    
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setEmail("");
    setShowEmailInput(false);
    setCurrentQuery("");
  };

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    
    if (showEmailInput) {
      if (trimmed.includes("@")) {
        setEmail(trimmed);
        setCurrentQuery(trimmed);
      } else {
        setCurrentQuery(trimmed);
      }
      setInput("");
      return;
    }
    
    const userMsg: Message = { from: "user", text: trimmed };
    const botMsg: Message = { from: "bot", text: "Please use the options above or select 'Other assistance' for custom queries." };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const subText = "rgba(255,255,255,0.6)";
  const userBubble = "rgba(255,255,255,0.10)";
  const botBubble = "rgba(255,255,255,0.05)";
  const divider = "rgba(255,255,255,0.08)";
  const inputBg = "rgba(0,0,0,0.35)";

  return (
    <div
      data-chatbot-root
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4"
    >
      <AnimatePresence>
        {open && (
          <Card
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ 
              type: "spring", 
              stiffness: 300, 
              damping: 25,
              mass: 0.8
            }}
            style={{ transformOrigin: "bottom right" }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between pb-3 px-1"
              style={{ borderBottom: `1px solid ${divider}` }}
            >
              <div className="flex items-center gap-2">
                <img
                  src={logo}
                  alt="logo"
                  style={{ height: "24px", width: "auto" }}
                />
                <span
                  className="text-sm tracking-wider"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
                >
                  Assistant
                </span>
              </div>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto px-1 py-3 space-y-2"
              style={{ minHeight: 0 }}
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.2,
                    ease: "easeOut"
                  }}
                  className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 text-sm leading-relaxed ${
                      msg.from === "bot" && msg.isOption 
                        ? "bg-transparent border border-[rgba(255,255,255,0.2)]" 
                        : msg.from === "user" 
                          ? "bg-[rgba(255,255,255,0.10)]" 
                          : "bg-[rgba(255,255,255,0.05)]"
                    }`}
                    style={{
                      borderRadius: "0.6rem",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {msg.from === "bot" && msg.isOption && i === 0 ? (
                      <div className="space-y-2">
                        <div>{msg.text}</div>
                        <div className="space-y-2 mt-3">
                          {[
                            "About Mehul's skills",
                            "View projects", 
                            "Contact information",
                            "Other assistance"
                          ].map((option, idx) => (
                            <AnimatedOptionButton key={idx} optionText={option}>
                              <button 
                                className="button" 
                                onClick={() => handleOptionClick(option)}
                              >
                                <span className="actual-text">{option}</span>
                                <span className="hover-text" data-text={option}>{option}</span>
                              </button>
                            </AnimatedOptionButton>
                          ))}
                        </div>
                      </div>
                    ) : (
                      renderMessageWithLinks(msg.text)
                    )}
                  </div>
                </motion.div>
              ))}
              {showEmailInput && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-2"
                >
                  <input
                    type="email"
                    className="w-full px-3 py-2 text-sm outline-none border border-[rgba(255,255,255,0.2)] rounded"
                    style={{
                      background: inputBg,
                      color: "#fff",
                      fontFamily: "'Inter', sans-serif",
                    }}
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <textarea
                    className="w-full px-3 py-2 text-sm outline-none border border-[rgba(255,255,255,0.2)] rounded resize-none"
                    style={{
                      background: inputBg,
                      color: "#fff",
                      fontFamily: "'Inter', sans-serif",
                      minHeight: "60px"
                    }}
                    placeholder="Describe how I can help you..."
                    value={currentQuery}
                    onChange={(e) => setCurrentQuery(e.target.value)}
                  />
                  <button
                    onClick={sendEmailQuery}
                    className="px-3 py-1 text-sm rounded border border-[rgba(255,255,255,0.2)] hover:border-[rgba(255,255,255,0.4)] hover:bg-[rgba(255,255,255,0.05)] transition-colors"
                    style={{ color: "hsl(var(--gold))" }}
                  >
                    Submit
                  </button>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            {!showEmailInput && (
              <div
                className="flex items-center gap-2 pt-2 px-1"
                style={{ borderTop: `1px solid ${divider}` }}
              >
                <input
                  className="flex-1 text-sm px-3 py-2 outline-none"
                  style={{
                    background: hasSelectedFirstOption ? inputBg : "rgba(0,0,0,0.2)",
                    border: `1px solid ${divider}`,
                    color: hasSelectedFirstOption ? "#fff" : "rgba(255,255,255,0.4)",
                    borderRadius: "0.5rem",
                    fontFamily: "'Inter', sans-serif",
                    cursor: hasSelectedFirstOption ? "text" : "not-allowed",
                    opacity: hasSelectedFirstOption ? 1 : 0.6,
                  }}
                  placeholder={hasSelectedFirstOption ? "Type your message..." : "Choose an option to continue"}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  disabled={!hasSelectedFirstOption}
                />
                <AnimatedSendButton>
                  <button 
                    className={`Btn ${!hasSelectedFirstOption ? 'disabled' : ''}`}
                    onClick={send}
                    title="Send"
                    disabled={!hasSelectedFirstOption}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22,2 15,22 11,13 2,9 22,2"></polygon>
                    </svg>
                  </button>
                </AnimatedSendButton>
              </div>
            )}
          </Card>
        )}
      </AnimatePresence>

      {/* Simple elegant button */}
      <StyledChatBtn onClick={() => setOpen((v) => !v)} aria-label="Toggle chat">
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </StyledChatBtn>
    </div>
  );
};

export default ChatBot;
