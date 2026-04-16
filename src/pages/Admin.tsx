import React, { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { messageStorage, Message } from '@/utils/messageStorage';

type LineType = 'system' | 'user' | 'output' | 'error' | 'success' | 'header';

interface TerminalLine {
  id: number;
  type: LineType;
  content: React.ReactNode;
}

const PROMPT = 'mehul@portfolio:~$';

const HELP_TEXT = [
  '',
  'AVAILABLE COMMANDS',
  '──────────────────',
  '  help              → show this menu',
  '  show overview     → system overview & stats',
  '  access messages   → view contact messages',
  '  check analytics   → traffic & analytics',
  '  list projects     → project management',
  '  open settings     → ghost entry settings',
  '  mark all read     → mark all messages as read',
  '  export messages   → download messages.json',
  '  clear             → clear the terminal',
  '  exit              → return to portfolio',
  '',
  'Tip: use ↑ / ↓ to navigate command history.',
  '',
];

const Admin = () => {
  const navigate = useNavigate();
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineId = useRef(0);

  const addLines = (newLines: { type: LineType; content: React.ReactNode }[]) => {
    setLines(prev => [
      ...prev,
      ...newLines.map(l => ({ ...l, id: ++lineId.current })),
    ]);
  };

  const addText = (type: LineType, text: string | string[]) => {
    const arr = Array.isArray(text) ? text : [text];
    addLines(arr.map(t => ({ type, content: t })));
  };

  // Boot sequence
  useEffect(() => {
    const boot = [
      { type: 'system' as LineType, content: 'MEHUL//ADMIN-TERMINAL v2.4.1' },
      { type: 'system' as LineType, content: 'Initializing secure session...' },
      { type: 'success' as LineType, content: '[OK] Authentication verified' },
      { type: 'success' as LineType, content: '[OK] Encryption layer active' },
      { type: 'success' as LineType, content: '[OK] Ghost protocol engaged' },
      { type: 'system' as LineType, content: '' },
      { type: 'header' as LineType, content: 'Welcome back, Mehul.' },
      { type: 'system' as LineType, content: 'Type "help" to list available commands.' },
      { type: 'system' as LineType, content: '' },
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i >= boot.length) {
        clearInterval(interval);
        return;
      }
      addLines([boot[i]]);
      i++;
    }, 110);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  // Keep focus on input
  useEffect(() => {
    const focus = () => inputRef.current?.focus();
    focus();
    window.addEventListener('click', focus);
    return () => window.removeEventListener('click', focus);
  }, []);

  const formatDate = (date: Date) =>
    new Intl.DateTimeFormat('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    }).format(date);

  const renderMessages = () => {
    const messages = messageStorage.getMessages();
    if (messages.length === 0) {
      addText('output', ['', '> No messages found.', '> Inbox is empty.', '']);
      return;
    }
    const unread = messages.filter(m => !m.read).length;
    const out: { type: LineType; content: React.ReactNode }[] = [
      { type: 'output', content: '' },
      { type: 'header', content: `┌─ INBOX ─────────────────────────────────────────┐` },
      { type: 'output', content: `│ Total: ${messages.length}  |  Unread: ${unread}` },
      { type: 'header', content: `└─────────────────────────────────────────────────┘` },
      { type: 'output', content: '' },
    ];
    messages.forEach((m, idx) => {
      out.push({
        type: 'output',
        content: (
          <div className="my-2">
            <div className="text-gold">
              [{String(idx + 1).padStart(2, '0')}] {m.name} {!m.read && <span className="text-primary">●NEW</span>}
            </div>
            <div className="text-muted-foreground text-xs">    {formatDate(m.timestamp)}</div>
            <div className="text-foreground/80 mt-1 pl-4 border-l border-gold/30 whitespace-pre-wrap">
              {m.message}
            </div>
          </div>
        ),
      });
    });
    out.push({ type: 'output', content: '' });
    addLines(out);
  };

  const renderOverview = () => {
    addLines([
      { type: 'output', content: '' },
      { type: 'header', content: '┌─ SYSTEM OVERVIEW ───────────────────────────────┐' },
      { type: 'output', content: '│ visitors_total ........ 1,234  (+12% MoM)' },
      { type: 'output', content: '│ projects_active ....... 4      (1 in dev)' },
      { type: 'output', content: '│ uptime_30d ............ 99.9%' },
      { type: 'output', content: `│ messages_unread ....... ${messageStorage.getUnreadCount()}` },
      { type: 'header', content: '└─────────────────────────────────────────────────┘' },
      { type: 'output', content: '' },
    ]);
  };

  const renderAnalytics = () => {
    addLines([
      { type: 'output', content: '' },
      { type: 'header', content: '┌─ TRAFFIC SOURCES ───────────────────────────────┐' },
      { type: 'output', content: '│ Direct  ████████████████████░░░░░░░░░░░░░  45%' },
      { type: 'output', content: '│ GitHub  █████████████░░░░░░░░░░░░░░░░░░░░░  30%' },
      { type: 'output', content: '│ Search  ███████████░░░░░░░░░░░░░░░░░░░░░░░  25%' },
      { type: 'header', content: '└─────────────────────────────────────────────────┘' },
      { type: 'output', content: '' },
    ]);
  };

  const renderProjects = () => {
    addLines([
      { type: 'output', content: '' },
      { type: 'header', content: '┌─ PROJECTS ──────────────────────────────────────┐' },
      { type: 'success', content: '│ ● OsteoGuard-AI         [LIVE]   active dev' },
      { type: 'output', content: '│ ○ Analytics Dashboard   [PEND]   coming soon' },
      { type: 'header', content: '└─────────────────────────────────────────────────┘' },
      { type: 'output', content: '' },
    ]);
  };

  const renderSettings = () => {
    addLines([
      { type: 'output', content: '' },
      { type: 'header', content: '┌─ GHOST ENTRY CONFIG ────────────────────────────┐' },
      { type: 'output', content: '│ secret_password ....... admin@mehul123' },
      { type: 'output', content: '│ activation_hotkey ..... Ctrl + Shift + X' },
      { type: 'output', content: '│ auto_lock ............. disabled' },
      { type: 'header', content: '└─────────────────────────────────────────────────┘' },
      { type: 'output', content: '' },
    ]);
  };

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    addLines([{ type: 'user', content: `${PROMPT} ${raw}` }]);

    if (!cmd) return;

    setHistory(prev => [...prev, raw]);
    setHistoryIndex(-1);

    switch (cmd) {
      case 'help':
      case '?':
        addText('output', HELP_TEXT);
        break;
      case 'show overview':
      case 'overview':
        renderOverview();
        break;
      case 'access messages':
      case 'messages':
      case 'show messages':
        renderMessages();
        break;
      case 'check analytics':
      case 'analytics':
        renderAnalytics();
        break;
      case 'list projects':
      case 'projects':
        renderProjects();
        break;
      case 'open settings':
      case 'settings':
        renderSettings();
        break;
      case 'mark all read':
        messageStorage.markAllAsRead();
        addText('success', '✓ All messages marked as read.');
        break;
      case 'export messages': {
        const data = messageStorage.exportMessages();
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'messages.json';
        a.click();
        URL.revokeObjectURL(url);
        addText('success', '✓ messages.json downloaded.');
        break;
      }
      case 'clear':
      case 'cls':
        setLines([]);
        break;
      case 'exit':
      case 'logout':
      case 'quit':
        addText('system', 'Closing session...');
        setTimeout(() => navigate('/'), 600);
        break;
      case 'whoami':
        addText('output', 'mehul (admin)');
        break;
      case 'date':
        addText('output', new Date().toString());
        break;
      default:
        addText('error', [
          `command not found: ${raw}`,
          `try "help" to see available commands.`,
        ]);
    }
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  const lineColor = (type: LineType) => {
    switch (type) {
      case 'user': return 'text-foreground';
      case 'system': return 'text-muted-foreground';
      case 'output': return 'text-foreground/90';
      case 'error': return 'text-destructive';
      case 'success': return 'text-green-400';
      case 'header': return 'text-gold';
      default: return 'text-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-2 sm:p-4 md:p-6 font-mono text-sm">
      {/* Terminal window */}
      <div className="max-w-5xl mx-auto rounded-lg overflow-hidden shadow-2xl border border-gold/30 bg-[#0d0d0d]">
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-gold/20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <span className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <div className="text-xs text-muted-foreground tracking-widest">
            ▰ ADMIN_TERMINAL — secure shell ▰
          </div>
          <div className="text-xs text-gold">●REC</div>
        </div>

        {/* Terminal body */}
        <div
          ref={scrollRef}
          className="h-[75vh] overflow-y-auto p-4 sm:p-6 bg-gradient-to-br from-[#0a0a0a] to-[#0f0d08] relative"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(184,134,11,0.03) 0px, rgba(184,134,11,0.03) 1px, transparent 1px, transparent 3px)',
          }}
        >
          {/* CRT scanline overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.015] to-transparent" />

          {lines.map(l => (
            <div
              key={l.id}
              className={`whitespace-pre-wrap break-words leading-relaxed ${lineColor(l.type)}`}
            >
              {l.content || '\u00A0'}
            </div>
          ))}

          {/* Active prompt */}
          <div className="flex items-center mt-2">
            <span className="text-gold mr-2">{PROMPT}</span>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              autoFocus
              spellCheck={false}
              autoComplete="off"
              className="flex-1 bg-transparent outline-none border-none text-foreground caret-gold font-mono"
            />
            <span className="w-2 h-4 bg-gold animate-pulse ml-1" />
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between px-4 py-1.5 bg-[#1a1a1a] border-t border-gold/20 text-xs text-muted-foreground">
          <span>session: <span className="text-gold">authenticated</span></span>
          <span>type "help" for commands · "exit" to leave</span>
          <span className="text-green-400">● online</span>
        </div>
      </div>
    </div>
  );
};

export default Admin;
