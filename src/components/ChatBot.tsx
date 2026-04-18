import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import styled, { keyframes } from "styled-components";
import playIcon from "@/assets/play.png";

const flicker = keyframes`
  0%, 100% { opacity: 0.95; }
  50% { opacity: 1; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const StyledChatBtn = styled.button`
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 2px solid hsl(var(--gold));
  background: radial-gradient(circle at 30% 30%, #2a2418, #0a0a0a 70%);
  cursor: pointer;
  position: relative;
  box-shadow:
    inset 0 2px 4px rgba(255, 215, 130, 0.3),
    inset 0 -3px 6px rgba(0, 0, 0, 0.6),
    0 8px 20px rgba(0, 0, 0, 0.6),
    0 0 24px rgba(184, 134, 11, 0.4);
  animation: ${float} 4s ease-in-out infinite;
  transition: box-shadow 0.3s ease;
  transform-style: preserve-3d;

  &::before {
    content: '';
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    background: conic-gradient(from 0deg, transparent, hsl(var(--gold)), transparent, hsl(var(--gold)), transparent);
    opacity: 0.5;
    z-index: -1;
    animation: ${shimmer} 4s linear infinite;
    background-size: 200% 100%;
  }

  &:hover {
    box-shadow:
      inset 0 2px 4px rgba(255, 215, 130, 0.5),
      inset 0 -3px 6px rgba(0, 0, 0, 0.6),
      0 12px 28px rgba(0, 0, 0, 0.7),
      0 0 36px rgba(184, 134, 11, 0.7);
  }
`;

const ScrollPanel = styled(motion.div)`
  width: 340px;
  max-width: calc(100vw - 2rem);
  position: relative;
  transform-style: preserve-3d;
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6)) drop-shadow(0 0 24px rgba(184, 134, 11, 0.25));
  animation: ${flicker} 6s ease-in-out infinite;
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

  // 3D tilt for the button
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const rotateX = useSpring(useTransform(btnY, [-30, 30], [20, -20]), { stiffness: 200, damping: 15 });
  const rotateY = useSpring(useTransform(btnX, [-30, 30], [-20, 20]), { stiffness: 200, damping: 15 });

  const handleBtnMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    btnX.set(e.clientX - rect.left - rect.width / 2);
    btnY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleBtnLeave = () => {
    btnX.set(0);
    btnY.set(0);
  };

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
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4"
      style={{ perspective: "1000px" }}
    >
      <AnimatePresence>
        {open && (
          <ScrollPanel
            initial={{ opacity: 0, y: 40, rotateX: -25, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, rotateX: -25, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            style={{ transformOrigin: "bottom right" }}
          >
            {/* Top scroll roller */}
            <div
              className="relative h-5 mx-1"
              style={{
                background: "linear-gradient(180deg, hsl(30, 20%, 25%), hsl(30, 25%, 15%) 50%, hsl(30, 20%, 25%))",
                borderRadius: "10px",
                boxShadow: "inset 0 2px 3px rgba(255,215,130,0.25), inset 0 -2px 3px rgba(0,0,0,0.6), 0 2px 4px rgba(0,0,0,0.5)",
                border: "1px solid hsl(var(--gold) / 0.5)",
              }}
            >
              <div className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold/80 shadow-inner" />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold/80 shadow-inner" />
            </div>

            {/* Parchment body */}
            <div
              className="relative -my-2"
              style={{
                background: "hsl(38, 32%, 86%)",
                boxShadow:
                  "inset 0 0 0 1px hsl(var(--gold) / 0.5), inset 0 0 30px rgba(120, 80, 20, 0.18)",
                color: "hsl(25, 40%, 18%)",
              }}
            >
              {/* Header */}
              <div
                className="relative px-4 py-3 flex items-center justify-between"
                style={{ borderBottom: "1px solid hsl(var(--gold) / 0.4)" }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg" style={{ color: "hsl(38, 70%, 35%)" }}>⚜</span>
                  <span
                    className="text-sm tracking-wider"
                    style={{ color: "hsl(25, 50%, 20%)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
                  >
                    Codex Keeper
                  </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-base leading-none transition-transform duration-300 hover:rotate-90"
                  style={{ color: "hsl(25, 40%, 25%)" }}
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              {/* Messages */}
              <div
                className="relative overflow-y-auto px-4 py-4 space-y-3"
                style={{ minHeight: 0, maxHeight: "min(360px, 50vh)" }}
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
                        background:
                          msg.from === "user" ? "hsl(38, 38%, 76%)" : "hsl(38, 28%, 92%)",
                        border: "1px solid hsl(var(--gold) / 0.5)",
                        color: "hsl(25, 45%, 18%)",
                        borderRadius: "2px",
                        fontFamily: "'Inter', sans-serif",
                        textTransform: "none",
                      }}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                <div ref={bottomRef} />
              </div>

              {/* Divider with ornament */}
              <div className="relative flex items-center px-3 py-1">
                <div className="flex-1 h-px" style={{ background: "hsl(var(--gold) / 0.4)" }} />
                <span className="px-2 text-xs" style={{ color: "hsl(38, 70%, 35%)" }}>❦</span>
                <div className="flex-1 h-px" style={{ background: "hsl(var(--gold) / 0.4)" }} />
              </div>

              {/* Input */}
              <div className="relative flex items-center gap-2 px-3 pb-3 pt-1">
                <input
                  className="flex-1 text-sm px-3 py-2 outline-none"
                  style={{
                    background: "hsl(38, 30%, 94%)",
                    border: "1px solid hsl(var(--gold) / 0.5)",
                    color: "hsl(25, 45%, 18%)",
                    borderRadius: "2px",
                    fontFamily: "'Inter', sans-serif",
                    textTransform: "none",
                  }}
                  placeholder="Speak your query..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                />
                <button
                  onClick={send}
                  className="text-xl px-2 transition-transform hover:scale-110"
                  style={{ color: "hsl(38, 70%, 30%)" }}
                  title="Send"
                >
                  ❧
                </button>
              </div>
            </div>

            {/* Bottom scroll roller */}
            <div
              className="relative h-5 mx-1"
              style={{
                background: "linear-gradient(180deg, hsl(30, 20%, 25%), hsl(30, 25%, 15%) 50%, hsl(30, 20%, 25%))",
                borderRadius: "10px",
                boxShadow: "inset 0 2px 3px rgba(255,215,130,0.25), inset 0 -2px 3px rgba(0,0,0,0.6), 0 2px 4px rgba(0,0,0,0.5)",
                border: "1px solid hsl(var(--gold) / 0.5)",
              }}
            >
              <div className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold/80 shadow-inner" />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold/80 shadow-inner" />
            </div>
          </ScrollPanel>
        )}
      </AnimatePresence>

      {/* Floating 3D Bubble Button */}
      <motion.div
        onMouseMove={handleBtnMove}
        onMouseLeave={handleBtnLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <StyledChatBtn onClick={() => setOpen((v) => !v)} aria-label="Toggle chat">
          <div style={{ transform: "translateZ(20px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--gold))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <img
                src={playIcon}
                alt="chat"
                style={{
                  width: "32px",
                  height: "32px",
                  objectFit: "contain",
                  transform: "translateY(-2px) translateX(1px)",
                  filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.6))",
                }}
              />
            )}
          </div>
        </StyledChatBtn>
      </motion.div>
    </div>
  );
};

export default ChatBot;
