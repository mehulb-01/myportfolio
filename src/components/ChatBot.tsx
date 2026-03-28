import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styled from "styled-components";
import playIcon from "@/assets/play.png";

const StyledChatBtn = styled.button`
  width: 46px;
  height: 47px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: none;
  background-color: #0a0a0a;
  background-image: linear-gradient(147deg, #1a1a1a, #b8860b, #1a1a1a);
  cursor: pointer;
  padding-top: 3px;
  box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.4);
  position: relative;
  background-size: 300%;
  background-position: left;
  transition-duration: 1s;

  &:hover {
    background-position: right;
    transition-duration: 1s;
  }
`;

type Message = { from: "user" | "bot"; text: string };

const RESPONSES: { keywords: string[]; reply: string }[] = [
  {
    keywords: ["hello", "hi", "greetings", "hail", "hey"],
    reply: "⚔️ Hail, traveller! I am the Codex Keeper. Ask me about Mehul's skills, projects, or how to contact him.",
  },
  {
    keywords: ["skill", "skills", "tech", "stack", "language", "know", "expertise"],
    reply: "🛡️ Mehul wields mastery over full-stack development — React, TypeScript, Node.js, and cloud infrastructure. His arsenal spans both frontend and backend realms.",
  },
  {
    keywords: ["project", "projects", "work", "built", "portfolio"],
    reply: "📜 Mehul has forged many great works. Scroll to the Projects section of this very codex to witness his creations.",
  },
  {
    keywords: ["contact", "reach", "hire", "email", "message"],
    reply: "🪶 To send a raven to Mehul, venture to the Contact section below. He shall respond with haste.",
  },
  {
    keywords: ["about", "who", "mehul", "engineer", "developer"],
    reply: "⚜️ Mehul is a full-stack software engineer who crafts scalable web applications and robust backend systems, guided by clean architecture and test-driven development.",
  },
  {
    keywords: ["experience", "years", "background"],
    reply: "📖 Mehul has journeyed through the realms of full-stack engineering, mastering both the arcane arts of frontend and the deep dungeons of backend systems.",
  },
];

const DEFAULT_REPLY =
  "🔮 The Codex ponders your query... Try asking about Mehul's skills, projects, or how to contact him.";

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
    { from: "bot", text: "⚔️ Hail, traveller! I am the Codex Keeper. Ask me about Mehul's skills, projects, or how to contact him." },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: Message = { from: "user", text: trimmed };
    const botMsg: Message = { from: "bot", text: getBotReply(trimmed) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="w-80 max-w-[calc(100vw-2rem)] bg-primary border-2 border-gold shadow-2xl flex flex-col overflow-hidden"
            style={{ maxHeight: "min(420px, 60vh)" }}
          >
            {/* Header */}
            <div className="bg-primary border-b-2 border-gold px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-gold text-lg">⚜️</span>
                <span className="font-medieval text-primary-foreground text-sm tracking-wider">
                  Codex Keeper
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-primary-foreground/60 hover:text-gold transition-colors text-lg leading-none"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 bg-[hsl(30,15%,12%)]" style={{ minHeight: 0 }}>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 text-sm leading-relaxed ${
                      msg.from === "user"
                        ? "bg-primary border border-gold/50 text-primary-foreground"
                        : "bg-[hsl(30,20%,18%)] border border-gold/30 text-primary-foreground/90"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Divider */}
            <div className="h-px bg-gold/40" />

            {/* Input */}
            <div className="flex items-center gap-2 px-3 py-2 bg-primary">
              <input
                className="flex-1 bg-[hsl(30,15%,12%)] border border-gold/40 text-primary-foreground text-sm px-3 py-1.5 outline-none focus:border-gold placeholder:text-primary-foreground/30 font-serif"
                placeholder="Speak your query..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
              />
              <button
                onClick={send}
                className="text-gold hover:text-primary-foreground transition-colors text-lg px-1"
                title="Send"
              >
                ❧
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bubble Button */}
      <StyledChatBtn onClick={() => setOpen((v) => !v)}>
        {open ? (
          <span style={{ color: "#ffffff", fontSize: "18px", fontWeight: 300, display: "flex", alignItems: "center", justifyContent: "center", transform: "translateX(0.5px) translateY(-1px)" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </span>
        ) : (
          <img src={playIcon} alt="chat" style={{ width: "calc(1.6em + 8px)", height: "calc(1.6em + 8px)", objectFit: "contain", transform: "translateY(-3.5px) translateX(0.5px)" }} />
        )}
      </StyledChatBtn>
    </div>
  );
};

export default ChatBot;
