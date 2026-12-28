import { useEffect, useRef, useState } from "react";
// If using src/assets instead of public/:
// import musicFile from "./assets/music.mp3";

const START_AT = 100; // seconds

export function BackgroundMusic() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Play from START_AT once the audio can seek (metadata loaded).
  const playFromOffset = (audio, offset) => {
    const start = () => {
      if (offset != null) audio.currentTime = offset;
      audio.play().catch(() => {});
    };
    if (audio.readyState >= 1) {
      start();
    } else {
      audio.addEventListener("loadedmetadata", start, { once: true });
      audio.load();
    }
  };

  useEffect(() => {
    const startOnInteraction = (event) => {
      // Ignore clicks on the music button; its own onClick handles them.
      if (event.target.closest("button")) return;
      const audio = audioRef.current;
      if (audio && audio.paused) {
        playFromOffset(audio, START_AT);
      }
    };

    window.addEventListener("pointerdown", startOnInteraction, { once: true });
    return () => window.removeEventListener("pointerdown", startOnInteraction);
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      // First press or after the end: start at START_AT. Later pauses resume.
      playFromOffset(audio, audio.currentTime === 0 ? START_AT : null);
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/Ease_My_Mind.mp3" 
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={(e) => {
          // Replace `loop` so each repeat restarts at START_AT, not 0.
          e.currentTarget.currentTime = START_AT;
          e.currentTarget.play().catch(() => {});
        }}
      />
      <button className ="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-blue-300 bg-primary/10 border border-primary/20 rounded-full" type="button" onClick={toggleMusic} aria-pressed={isPlaying}>
        {isPlaying ? "Pause Music" : "Play Music"}
      </button>
    </>
  );
}

export default BackgroundMusic;
