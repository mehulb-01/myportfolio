import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import lovelook from "@/assets/lovelook.mp3";
import heartofmine from "@/assets/heartofmine.mp3";

const PLAYLIST = [lovelook, heartofmine];

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const trackIndexRef = useRef(0);
  const startedRef = useRef(false);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [hovered, setHovered] = useState(false);

  const playTrack = (index: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    trackIndexRef.current = index;
    audio.src = PLAYLIST[index];
    audio.volume = volume;
    audio.load();
    audio.play().then(() => setPlaying(true)).catch(() => {});
  };

  const startPlayback = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    playTrack(0);
    // Remove listeners once started
    document.removeEventListener("click", startPlayback);
    document.removeEventListener("keydown", startPlayback);
    document.removeEventListener("touchstart", startPlayback);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      const next = (trackIndexRef.current + 1) % PLAYLIST.length;
      playTrack(next);
    };

    audio.addEventListener("ended", handleEnded);

    // Try autoplay immediately
    audio.src = PLAYLIST[0];
    audio.volume = volume;
    audio.load();
    audio.play()
      .then(() => {
        startedRef.current = true;
        setPlaying(true);
      })
      .catch(() => {
        // Autoplay blocked — wait for first interaction
        document.addEventListener("click", startPlayback);
        document.addEventListener("keydown", startPlayback);
        document.addEventListener("touchstart", startPlayback);
      });

    return () => {
      audio.removeEventListener("ended", handleEnded);
      document.removeEventListener("click", startPlayback);
      document.removeEventListener("keydown", startPlayback);
      document.removeEventListener("touchstart", startPlayback);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const toggleMute = () => setMuted((m) => !m);

  return (
    <div
      className="fixed top-4 right-4 z-50 flex items-center gap-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <audio ref={audioRef} />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
            className="flex items-center bg-primary border border-gold/60 px-3 py-1.5 shadow-lg"
          >
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={muted ? 0 : volume}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                setVolume(v);
                setMuted(v === 0);
              }}
              className="w-20 h-1 cursor-pointer"
              style={{ accentColor: "hsl(45 85% 50%)" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleMute}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-10 h-10 bg-primary border-2 border-gold flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors"
        title={muted ? "Unmute" : "Mute"}
      >
        {muted || !playing ? (
          <span className={`text-base ${!playing ? "text-gold/50" : "text-primary-foreground/40"}`}>♪</span>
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
