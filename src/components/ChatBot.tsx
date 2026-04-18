import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styled from "styled-components";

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
  transition: all 0.25s ease;
  color: hsl(var(--gold));

  &:hover {
    border-color: hsl(var(--gold));
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.6), 0 0 12px hsl(var(--gold) / 0.3);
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

type Message = { from: "user" | "bot"; text: string };

const RESPONSES: { keywords: string[]; reply: string }[] = [
  {
    keywords: ["hello", "hi", "greetings", "hail", "hey"],
    reply: "⚔️ Hail, traveller! I am the Codex Keeper. Ask me about Mehul's skills, projects, or how to contact him.",
  },
  {
    keywords: ["skill", "skills", "tech", "stack", "language", "know", "expertise"],
    reply: "🛡️ Mehul wields mastery over Python, Data Science, AI tools (LLMs, PyTorch), and Automation. His arsenal spans NumPy, Pandas, Flask, and beyond.",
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
    reply: "⚜️ Mehul is a Python craftsman and data sorcerer, weaving AI, automation, and analytical insight into elegant solutions.",
  },
  {
    keywords: ["experience", "years", "background"],
    reply: "📖 Mehul has journeyed through the realms of Python engineering, mastering data wrangling, AI tooling, and the dark arts of automation.",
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
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            style={{ transformOrigin: "bottom right" }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between pb-3 px-1"
              style={{ borderBottom: `1px solid ${divider}` }}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg" style={{ color: "hsl(var(--gold))" }}>â</span>
                <span
                  className="text-sm tracking-wider"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
                >
                  Codex Keeper
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-base leading-none opacity-70 hover:opacity-100 transition-all duration-300 hover:rotate-90"
                aria-label="Close"
              >
                ×
              </button>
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
                  transition={{ duration: 0.25 }}
                  className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className="max-w-[85%] px-3 py-2 text-sm leading-relaxed"
                    style={{
                      background: msg.from === "user" ? userBubble : botBubble,
                      borderRadius: "0.6rem",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div
              className="flex items-center gap-2 pt-2 px-1"
              style={{ borderTop: `1px solid ${divider}` }}
            >
              <input
                className="flex-1 text-sm px-3 py-2 outline-none"
                style={{
                  background: inputBg,
                  border: `1px solid ${divider}`,
                  color: "#fff",
                  borderRadius: "0.5rem",
                  fontFamily: "'Inter', sans-serif",
                }}
                placeholder="Speak your query..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
              />
              <button
                onClick={send}
                className="text-xl px-2 transition-transform hover:scale-110"
                style={{ color: "hsl(var(--gold))" }}
                title="Send"
              >
                â§
              </button>
            </div>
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
