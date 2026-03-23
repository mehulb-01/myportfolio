import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import lovelook from "@/assets/lovelook.mp3";
import heartofmine from "@/assets/heartofmine.mp3";

const PLAYLIST = [lovelook, heartofmine];

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [hovered, setHovered] = useState(false);
  const [started, setStarted] = useState(false);

  // Load track whenever trackIndex changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = PLAYLIST[trackIndex];
    audio.volume = muted ? 0 : volume;
    if (started) audio.play().catch(() => {});
  }, [trackIndex]);

  // Sync volume/mute changes
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const handleStart = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = PLAYLIST[0];
    audio.volume = volume;
    audio.play().catch(() => {});
    setStarted(true);
  };

  const handleEnded = () => {
    setTrackIndex((i) => (i + 1) % PLAYLIST.length);
  };

  const toggleMute = () => {
    if (!started) { handleStart(); return; }
    setMuted((m) => !m);
  };

  const trackName = trackIndex === 0 ? "Lovelook" : "Heart of Mine";

  return (
    <div
      className="fixed top-4 right-4 z-50 flex items-center gap-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <audio ref={audioRef} onEnded={handleEnded} />

      {/* Volume slider + track name — appears on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 bg-primary border border-gold/60 px-3 py-1.5 shadow-lg"
          >
            {/* Track name */}
            <span className="font-medieval text-primary-foreground/70 text-xs tracking-wide whitespace-nowrap">
              {started ? trackName : "Click to play"}
            </span>

            {/* Divider */}
            {started && <div className="w-px h-3 bg-gold/40" />}

            {/* Volume slider */}
            {started && (
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setVolume(v);
                  if (v > 0) setMuted(false);
                  else setMuted(true);
                }}
                className="w-20 h-1 accent-gold cursor-pointer"
                style={{ accentColor: "hsl(45 85% 50%)" }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Icon button */}
      <motion.button
        onClick={toggleMute}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-10 h-10 bg-primary border-2 border-gold flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors"
        title={started ? (muted ? "Unmute" : "Mute") : "Play music"}
      >
        {!started ? (
          <span className="text-gold text-base">♪</span>
        ) : muted ? (
          <span className="text-primary-foreground/40 text-base">♪</span>
        ) : (
          <motion.span
            className="text-gold text-base"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            ♫
          </motion.span>
        )}
      </motion.button>
    </div>
  );
};

export default MusicPlayer;
