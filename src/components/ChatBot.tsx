import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import styled, { keyframes } from "styled-components";
import playIcon from "@/assets/play.png";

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

/* ===== Luminous-style card ===== */
type Theme = "dark" | "light";

const LuminousCard = styled(motion.div)<{ $theme: Theme }>`
  position: relative;
  width: 340px;
  max-width: calc(100vw - 2rem);
  height: 460px;
  border-radius: 1.6rem;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: ${({ $theme }) => ($theme === "dark" ? "#fff" : "#0a0a0a")};
  background: ${({ $theme }) =>
    $theme === "dark"
      ? "radial-gradient(circle at 50% 0%, #3a3a3a 0%, #1a1a1a 64%)"
      : "radial-gradient(circle at 50% 0%, #fafafa 0%, #d8d4cc 70%)"};
  box-shadow: ${({ $theme }) =>
    $theme === "dark"
      ? `inset 0 1.01rem 0.2rem -1rem #fff8,
         inset 0 -4rem 3rem -3rem #0008,
         0 -1.02rem 0.2rem -1rem #fff6,
         0 1rem 0.2rem -1rem #000,
         0 20px 40px -10px rgba(0,0,0,0.6),
         0 0 24px rgba(184, 134, 11, 0.25)`
      : `inset 0 1.01rem 0.2rem -1rem #fff,
         inset 0 -4rem 3rem -3rem rgba(120, 90, 30, 0.18),
         0 -1.02rem 0.2rem -1rem #fff,
         0 1rem 0.2rem -1rem rgba(0,0,0,0.15),
         0 20px 40px -10px rgba(0,0,0,0.25),
         0 0 24px rgba(184, 134, 11, 0.2)`};
  transition: background 0.6s ease, box-shadow 0.6s ease, color 0.6s ease;
`;

const Slit = styled.div<{ $theme: Theme }>`
  position: absolute;
  left: 0;
  right: 0;
  top: 0.6rem;
  margin: auto;
  width: 64%;
  height: 0.7rem;
  border-radius: 999px;
  background: ${({ $theme }) =>
    $theme === "dark"
      ? "linear-gradient(90deg, transparent, hsl(var(--gold)), #fff, hsl(var(--gold)), transparent)"
      : "linear-gradient(90deg, transparent, hsl(var(--gold)), hsl(var(--gold) / 0.6), hsl(var(--gold)), transparent)"};
  filter: blur(0.5px);
  box-shadow: 0 0 18px 2px hsl(var(--gold) / 0.6), 0 0 40px 8px hsl(var(--gold) / 0.25);
  opacity: 0.95;
`;

const Lumen = styled.div<{ $theme: Theme }>`
  position: absolute;
  left: 0;
  right: 0;
  top: -2rem;
  margin: auto;
  width: 78%;
  height: 14rem;
  pointer-events: none;
  background: ${({ $theme }) =>
    $theme === "dark"
      ? "radial-gradient(ellipse at 50% 0%, rgba(255, 220, 150, 0.55), rgba(255, 220, 150, 0) 70%)"
      : "radial-gradient(ellipse at 50% 0%, rgba(255, 215, 130, 0.45), rgba(255, 215, 130, 0) 70%)"};
  filter: blur(8px);
  opacity: 0.9;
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

/** Detect background brightness of the section behind the chatbot */
function useSectionTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const detect = () => {
      // Probe at the chatbot's anchor (bottom-right area)
      const x = window.innerWidth - 80;
      const y = window.innerHeight - 80;
      const stack = document.elementsFromPoint(x, y);
      // Skip the chatbot itself
      const el = stack.find((e) => !(e as HTMLElement).closest("[data-chatbot-root]")) as HTMLElement | undefined;
      if (!el) return;

      let node: HTMLElement | null = el;
      while (node) {
        const bg = getComputedStyle(node).backgroundColor;
        const m = bg.match(/rgba?\(([^)]+)\)/);
        if (m) {
          const parts = m[1].split(",").map((v) => parseFloat(v.trim()));
          const [r, g, b] = parts;
          const a = parts.length > 3 ? parts[3] : 1;
          if (a > 0.05) {
            // perceived luminance
            const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            setTheme(lum > 0.55 ? "light" : "dark");
            return;
          }
        }
        node = node.parentElement;
      }
    };

    detect();
    window.addEventListener("scroll", detect, { passive: true });
    window.addEventListener("resize", detect);
    return () => {
      window.removeEventListener("scroll", detect);
      window.removeEventListener("resize", detect);
    };
  }, []);

  return theme;
}

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "⚔️ Hail, traveller! I am the Codex Keeper. Ask me about Mehul's skills, projects, or how to contact him." },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const theme = useSectionTheme();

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

  const isDark = theme === "dark";
  const subText = isDark ? "rgba(255,255,255,0.6)" : "rgba(10,10,10,0.55)";
  const userBubble = isDark ? "rgba(255,255,255,0.10)" : "rgba(10,10,10,0.06)";
  const botBubble = isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.7)";
  const divider = isDark ? "rgba(255,255,255,0.08)" : "rgba(10,10,10,0.08)";
  const inputBg = isDark ? "rgba(0,0,0,0.35)" : "rgba(255,255,255,0.7)";

  return (
    <div
      data-chatbot-root
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4"
      style={{ perspective: "1000px" }}
    >
      <AnimatePresence>
        {open && (
          <LuminousCard
            $theme={theme}
            initial={{ opacity: 0, y: 30, scale: 0.9, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 30, scale: 0.9, rotateX: -10 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            style={{ transformOrigin: "bottom right" }}
          >
            <Lumen $theme={theme} />
            <Slit $theme={theme} />

            {/* Header */}
            <div
              className="relative flex items-center justify-between pt-6 pb-3 px-1"
              style={{ borderBottom: `1px solid ${divider}` }}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg" style={{ color: "hsl(var(--gold))" }}>⚜</span>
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
                ✕
              </button>
            </div>

            {/* Messages */}
            <div
              className="relative flex-1 overflow-y-auto px-1 py-3 space-y-2"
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
                      backdropFilter: "blur(6px)",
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
              className="relative flex items-center gap-2 pt-2 px-1"
              style={{ borderTop: `1px solid ${divider}` }}
            >
              <input
                className="flex-1 text-sm px-3 py-2 outline-none"
                style={{
                  background: inputBg,
                  border: `1px solid ${divider}`,
                  color: "inherit",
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
                ❧
              </button>
            </div>
          </LuminousCard>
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
