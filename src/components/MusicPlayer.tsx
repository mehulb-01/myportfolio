import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styled from "styled-components";
import lovelook from "@/assets/lovelook.mp3";
import heartofmine from "@/assets/heartofmine.mp3";

const PLAYLIST = [lovelook, heartofmine];

const StyledWrapper = styled.div`
  .container {
    --color: #ffffff;
    --size: 22px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    cursor: pointer;
    font-size: var(--size);
    user-select: none;
    fill: var(--color);
  }

  .container .play {
    position: absolute;
    animation: keyframes-fill 0.5s;
  }

  .container .pause {
    position: absolute;
    display: none;
    animation: keyframes-fill 0.5s;
  }

  .container input:checked ~ .play {
    display: none;
  }

  .container input:checked ~ .pause {
    display: block;
  }

  .container input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;
  }

  @keyframes keyframes-fill {
    0% {
      transform: translateX(0.8px) rotate(-180deg) scale(0);
      opacity: 0;
    }
    50% {
      transform: translateX(0.8px) rotate(-10deg) scale(1.2);
    }
    100% {
      transform: translateX(0.8px);
    }
  }
`;

const PlayerBtn = styled.button`
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: none;
  background-color: #0a0a0a;
  background-image: linear-gradient(147deg, #1a1a1a, #b8860b, #1a1a1a);
  cursor: pointer;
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

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const trackIndexRef = useRef(0);
  const startedRef = useRef(false);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [hovered, setHovered] = useState(false);
  const [showControls, setShowControls] = useState(false);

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

    audio.src = PLAYLIST[0];
    audio.volume = volume;
    audio.load();
    audio.play()
      .then(() => { startedRef.current = true; setPlaying(true); })
      .catch(() => {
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
  
  const toggleControls = () => setShowControls((s) => !s);

  return (
    <div
      className="hidden xl:flex fixed top-4 right-4 z-50 items-center gap-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <audio ref={audioRef} />

      <AnimatePresence>
        {(hovered || showControls) && (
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

      <PlayerBtn 
        onClick={toggleMute}
        onTouchStart={toggleControls}
      >
        <StyledWrapper>
          <label className="container">
            <input type="checkbox" checked={!muted && playing} onChange={toggleMute} />
            <svg viewBox="0 0 384 512" height="1em" xmlns="http://www.w3.org/2000/svg" className="play">
              <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z" />
            </svg>
            <svg viewBox="0 0 320 512" height="1em" xmlns="http://www.w3.org/2000/svg" className="pause">
              <path d="M48 64C21.5 64 0 85.5 0 112V400c0 26.5 21.5 48 48 48H80c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48H48zm192 0c-26.5 0-48 21.5-48 48V400c0 26.5 21.5 48 48 48h32c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48H240z" />
            </svg>
          </label>
        </StyledWrapper>
      </PlayerBtn>
    </div>
  );
};

export default MusicPlayer;
