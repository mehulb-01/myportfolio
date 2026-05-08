import React, { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { messageStorage } from '@/utils/messageStorage';
import { viewTracker } from '@/utils/viewTracker';

type LineType = 'system' | 'user' | 'output' | 'error' | 'success' | 'header';

interface TerminalLine {
  id: number;
  type: LineType;
  content: React.ReactNode;
}

const PROMPT = 'root@mehul-sys:~#';

const HELP_TEXT = [
  '',
  'AVAILABLE COMMANDS',
  '──────────────────────────────────────────────',
  '  help              → show this menu',
  '  show overview     → system overview & stats',
  '  access messages   → view contact messages',
  '  check analytics   → traffic & analytics',
  '  show views        → page view statistics',
  '  list projects     → project management',
  '  open settings     → ghost entry settings',
  '  mark all read     → mark all messages as read',
  '  delete all messages → delete all messages',
  '  export messages   → download messages.json',
  '  whoami            → current user',
  '  date              → current system time',
  '  clear             → clear terminal',
  '  exit              → return to portfolio',
  '',
  'tip: ↑ / ↓ navigate command history · ctrl+l clears',
  '',
];

const BANNER = [
  '  ███╗   ███╗███████╗██╗  ██╗██╗   ██╗██╗     ',
  '  ████╗ ████║██╔════╝██║  ██║██║   ██║██║     ',
  '  ██╔████╔██║█████╗  ███████║██║   ██║██║     ',
  '  ██║╚██╔╝██║██╔══╝  ██╔══██║██║   ██║██║     ',
  '  ██║ ╚═╝ ██║███████╗██║  ██║╚██████╔╝███████╗',
  '  ╚═╝     ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝',
  '         [ ROOT ACCESS · GHOST PROTOCOL ]      ',
];

const Admin = () => {
  const navigate = useNavigate();
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [clock, setClock] = useState(new Date());
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineId = useRef(0);
  const sessionStart = useRef(Date.now());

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
    const boot: { type: LineType; content: React.ReactNode }[] = [
      { type: 'system', content: '[BOOT] mehul-os v2.4.1 — initializing kernel...' },
      { type: 'system', content: '[BOOT] mounting /dev/ghost ... ok' },
      { type: 'system', content: '[BOOT] loading crypto modules ... ok' },
      { type: 'success', content: '[ OK ] authentication verified' },
      { type: 'success', content: '[ OK ] encryption layer active (AES-256)' },
      { type: 'success', content: '[ OK ] ghost protocol engaged' },
      { type: 'success', content: '[ OK ] firewall rules loaded' },
      { type: 'system', content: '' },
      ...BANNER.map(b => ({ type: 'header' as LineType, content: b })),
      { type: 'system', content: '' },
      { type: 'header', content: '> welcome back, operator. session encrypted.' },
      { type: 'system', content: '> type "help" to list available commands.' },
      { type: 'system', content: '' },
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i >= boot.length) {
        clearInterval(interval);
        return;
      }
      addLines([boot[i]]);
      i++;
    }, 90);
    return () => clearInterval(interval);
  }, []);

  // Live clock
  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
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
      addText('output', ['', '> no messages found. inbox is empty.', '']);
      return;
    }
    const unread = messages.filter(m => !m.read).length;
    const out: { type: LineType; content: React.ReactNode }[] = [
      { type: 'output', content: '' },
      { type: 'header', content: `┌─[ INBOX ]─────────────────────────────────────────────────┐` },
      { type: 'output', content: `│ total: ${messages.length}  ·  unread: ${unread}` },
      { type: 'header', content: `└───────────────────────────────────────────────────────────┘` },
      { type: 'output', content: '' },
    ];
    messages.forEach((m, idx) => {
      out.push({
        type: 'output',
        content: (
          <div className="my-2">
            <div className="text-[hsl(120_100%_60%)]">
              [{String(idx).padStart(2, '0')}] {m.name} {!m.read && <span className="text-[hsl(0_100%_65%)]">●NEW</span>}
            </div>
            <div className="text-[hsl(120_30%_45%)] text-xs">    {formatDate(m.timestamp)}</div>
            <div className="text-[hsl(120_60%_75%)] mt-1 pl-4 border-l border-[hsl(120_100%_40%)]/40 whitespace-pre-wrap">
              {m.message}
            </div>
          </div>
        ),
      });
    });
    out.push({ type: 'output', content: '' });
    addLines(out);
  };

  const formatUptime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    if (days > 0) return `${days}d ${hours % 24}h ${minutes % 60}m`;
    if (hours > 0) return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
    return `${seconds}s`;
  };

  const renderOverview = () => {
    const sessionUptime = Date.now() - sessionStart.current;
    const cpuCores = navigator.hardwareConcurrency || 'unknown';
    const deviceMemory = (navigator as any).deviceMemory || 'unknown';
    const screenRes = `${window.screen.width}x${window.screen.height}`;
    const viewport = `${window.innerWidth}x${window.innerHeight}`;
    const protocol = window.location.protocol.replace(':', '');
    const hostname = window.location.hostname;
    const pathname = window.location.pathname || '/';
    const onlineStatus = navigator.onLine ? 'online' : 'offline';
    const userAgent = navigator.userAgent;
    const platform = navigator.platform;
    const language = navigator.language;
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const memory = (performance as any).memory;
    const usedJSHeap = memory ? Math.round(memory.usedJSHeapSize / 1048576) : 'N/A';
    const totalJSHeap = memory ? Math.round(memory.totalJSHeapSize / 1048576) : 'N/A';

    addLines([
      { type: 'output', content: '' },
      { type: 'header', content: '┌─[ SYSTEM OVERVIEW ]───────────────────────────────────────┐' },
      { type: 'output', content: `│ session_uptime ........ ${formatUptime(sessionUptime)}` },
      { type: 'output', content: `│ cpu_cores ............. ${cpuCores}` },
      { type: 'output', content: `│ device_memory ......... ${deviceMemory}GB (reported)` },
      { type: 'output', content: `│ js_heap_used .......... ${usedJSHeap}MB / ${totalJSHeap}MB` },
      { type: 'output', content: `│ screen_resolution ..... ${screenRes}` },
      { type: 'output', content: `│ viewport_size ....... ${viewport}` },
      { type: 'output', content: `│ protocol .............. ${protocol}` },
      { type: 'output', content: `│ hostname .............. ${hostname}` },
      { type: 'output', content: `│ pathname .............. ${pathname}` },
      { type: 'output', content: `│ online_status ......... ${onlineStatus}` },
      { type: 'output', content: `│ timezone .............. ${timezone}` },
      { type: 'output', content: `│ language .............. ${language}` },
      { type: 'output', content: `│ platform .............. ${platform}` },
      { type: 'output', content: `│ total_page_views ...... ${viewTracker.getTotalViews()}` },
      { type: 'output', content: `│ messages_unread ....... ${messageStorage.getUnreadCount()}` },
      { type: 'header', content: '└───────────────────────────────────────────────────────────┘' },
      { type: 'output', content: '' },
      { type: 'header', content: '┌─[ BROWSER INFO ]──────────────────────────────────────────┐' },
      { type: 'output', content: `│ ${userAgent.slice(0, 57)}` },
      { type: 'header', content: '└───────────────────────────────────────────────────────────┘' },
      { type: 'output', content: '' },
    ]);
  };

  const renderAnalytics = () => {
    const nav = performance.navigation as any;
    const timing = performance.timing;
    const referrer = document.referrer || 'direct / none';
    const loadTime = timing ? timing.loadEventEnd - timing.navigationStart : 'N/A';
    const domReady = timing ? timing.domContentLoadedEventEnd - timing.navigationStart : 'N/A';
    const connection = (navigator as any).connection;
    const networkType = connection?.effectiveType || 'unknown';
    const networkDownlink = connection?.downlink ? `${connection.downlink} Mbps` : 'unknown';
    const networkRtt = connection?.rtt ? `${connection.rtt} ms` : 'unknown';
    const pageViews = nav?.type === 0 ? 'navigate' : nav?.type === 1 ? 'reload' : nav?.type === 2 ? 'back/forward' : 'unknown';
    const historyLength = window.history.length;

    addLines([
      { type: 'output', content: '' },
      { type: 'header', content: '┌─[ REAL-TIME ANALYTICS ]───────────────────────────────────┐' },
      { type: 'output', content: `│ referrer_source ....... ${referrer.slice(0, 50)}` },
      { type: 'output', content: `│ navigation_type ....... ${pageViews}` },
      { type: 'output', content: `│ history_length ........ ${historyLength}` },
      { type: 'output', content: `│ network_type .......... ${networkType}` },
      { type: 'output', content: `│ downlink_speed ........ ${networkDownlink}` },
      { type: 'output', content: `│ round_trip_time ....... ${networkRtt}` },
      { type: 'header', content: '├─[ PAGE TIMING ]───────────────────────────────────────────┤' },
      { type: 'output', content: `│ load_time_ms .......... ${typeof loadTime === 'number' ? loadTime : loadTime}` },
      { type: 'output', content: `│ dom_ready_ms .......... ${typeof domReady === 'number' ? domReady : domReady}` },
      { type: 'output', content: `│ timestamp ............. ${new Date().toISOString()}` },
      { type: 'header', content: '└───────────────────────────────────────────────────────────┘' },
      { type: 'output', content: '' },
    ]);
  };

  const renderViews = () => {
    const totalViews = viewTracker.getTotalViews();
    const todayViews = viewTracker.getTodayViews();
    const weekViews = viewTracker.getViewsFromLastDays(7);
    const monthViews = viewTracker.getViewsFromLastDays(30);
    const uniqueDevices = viewTracker.getUniqueDevices();
    const topReferrers = viewTracker.getTopReferrers(3);
    const recentViews = viewTracker.getViews().slice(0, 5);

    const out: { type: LineType; content: React.ReactNode }[] = [
      { type: 'output', content: '' },
      { type: 'header', content: '┌─[ HOMEPAGE VIEW STATISTICS ]──────────────────────────────┐' },
      { type: 'output', content: `│ total_views ........... ${totalViews}` },
      { type: 'output', content: `│ today_views ........... ${todayViews.length}` },
      { type: 'output', content: `│ week_views ............ ${weekViews.length}` },
      { type: 'output', content: `│ month_views ........... ${monthViews.length}` },
      { type: 'output', content: `│ unique_devices ........ ${uniqueDevices}` },
      { type: 'header', content: '├─[ TOP REFERRERS ]─────────────────────────────────────────┤' },
    ];

    if (topReferrers.length === 0) {
      out.push({ type: 'output', content: '│ no referrer data available' });
    } else {
      topReferrers.forEach((ref, idx) => {
        const bar = '█'.repeat(Math.min(ref.count, 20));
        out.push({ type: 'output', content: `│ ${idx + 1}. ${ref.referrer.slice(0, 30).padEnd(30)} ${bar} ${ref.count}` });
      });
    }

    out.push(
      { type: 'header', content: '├─[ RECENT VIEWS ]──────────────────────────────────────────┤' }
    );

    if (recentViews.length === 0) {
      out.push({ type: 'output', content: '│ no views recorded yet' });
    } else {
      recentViews.forEach((view, idx) => {
        const time = new Date(view.timestamp).toLocaleString('en-US', { 
          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
        });
        out.push({ 
          type: 'output', 
          content: `│ ${String(idx + 1).padStart(2)}. ${time} · ${view.screenResolution}` 
        });
      });
    }

    out.push(
      { type: 'header', content: '└───────────────────────────────────────────────────────────┘' },
      { type: 'output', content: '' }
    );

    addLines(out);
  };

  const renderProjects = () => {
    addLines([
      { type: 'output', content: '' },
      { type: 'header', content: '┌─[ PROJECTS ]──────────────────────────────────────────────┐' },
      { type: 'success', content: '│ ● OsteoGuard-AI         [LIVE]   active dev' },
      { type: 'output', content: '│ ○ Analytics Dashboard   [PEND]   coming soon' },
      { type: 'header', content: '└───────────────────────────────────────────────────────────┘' },
      { type: 'output', content: '' },
    ]);
  };

  const renderSettings = () => {
    addLines([
      { type: 'output', content: '' },
      { type: 'header', content: '┌─[ GHOST ENTRY CONFIG ]────────────────────────────────────┐' },
      { type: 'output', content: '│ secret_password ....... admin@mehul123' },
      { type: 'output', content: '│ activation_hotkey ..... Ctrl + Shift + X' },
      { type: 'output', content: '│ auto_lock ............. disabled' },
      { type: 'header', content: '└───────────────────────────────────────────────────────────┘' },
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
      case 'show views':
      case 'views':
        renderViews();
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
        addText('success', '✓ all messages marked as read.');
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
      case 'delete all messages': {
        const messages = messageStorage.getMessages();
        if (messages.length === 0) {
          addText('error', 'no messages to delete.');
          break;
        }
        messageStorage.clearAllMessages();
        addText('success', `✓ all ${messages.length} messages deleted.`);
        break;
      }
      case 'clear':
      case 'cls':
        setLines([]);
        break;
      case 'exit':
      case 'logout':
      case 'quit':
        addText('system', '> closing session... goodbye, operator.');
        setTimeout(() => navigate('/'), 700);
        break;
      case 'whoami':
        addText('output', 'root (mehul · admin)');
        break;
      case 'date':
        addText('output', new Date().toString());
        break;
      default:
        addText('error', [
          `bash: ${raw}: command not found`,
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
      case 'user': return 'text-[hsl(120_100%_75%)]';
      case 'system': return 'text-[hsl(120_50%_55%)]';
      case 'output': return 'text-[hsl(120_80%_70%)]';
      case 'error': return 'text-[hsl(0_100%_65%)]';
      case 'success': return 'text-[hsl(140_100%_60%)]';
      case 'header': return 'text-[hsl(120_100%_55%)]';
      default: return 'text-[hsl(120_80%_70%)]';
    }
  };

  return (
    <div className="fixed inset-0 bg-black font-mono text-sm sm:text-[13px] overflow-hidden">
      {/* Matrix-style background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(hsl(120 100% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(120 100% 50%) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* CRT scanlines */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,255,70,0.06) 0px, rgba(0,255,70,0.06) 1px, transparent 1px, transparent 3px)',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)',
        }}
      />

      {/* Top status bar */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-2 border-b border-[hsl(120_100%_40%)]/30 bg-black/60 backdrop-blur-sm text-[11px] text-[hsl(120_100%_55%)]">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 rounded-full bg-[hsl(140_100%_55%)] animate-pulse shadow-[0_0_8px_hsl(140_100%_55%)]" />
          <span className="tracking-widest">SECURE_SHELL</span>
          <span className="hidden sm:inline text-[hsl(120_50%_45%)]">·</span>
          <span className="hidden sm:inline text-[hsl(120_50%_55%)]">tty/ghost0</span>
        </div>
        <div className="hidden md:block tracking-[0.3em] text-[hsl(120_100%_50%)]">
          ▰ ADMIN ROOT TERMINAL ▰
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[hsl(120_50%_55%)]">
            {clock.toLocaleTimeString('en-US', { hour12: false })}
          </span>
          <span className="text-[hsl(0_100%_65%)] animate-pulse">●REC</span>
        </div>
      </div>

      {/* Terminal body — fills the rest */}
      <div
        ref={scrollRef}
        className="relative z-20 h-[calc(100vh-68px)] overflow-y-auto px-4 sm:px-8 md:px-12 py-6 text-[hsl(120_80%_70%)]"
        style={{
          textShadow: '0 0 6px hsl(120 100% 50% / 0.45)',
        }}
      >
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
          <span className="text-[hsl(140_100%_55%)] mr-2 shrink-0">{PROMPT}</span>
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            className="flex-1 bg-transparent outline-none border-none text-[hsl(120_100%_75%)] caret-[hsl(120_100%_55%)] font-mono"
            style={{ textShadow: '0 0 6px hsl(120 100% 50% / 0.6)' }}
          />
        </div>

        {/* bottom spacer */}
        <div className="h-12" />
      </div>
    </div>
  );
};

export default Admin;
