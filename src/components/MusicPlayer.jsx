import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, SkipForward } from 'lucide-react';

const TRACKS = [
  {
    id: 'birthday',
    name: 'Happy Birthday',
    url: '/birthday-song.mp3'
  }
];

export default function MusicPlayer({ currentSection }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef(null);

  // Load and play track when page mounts
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = TRACKS[0].url;
      audioRef.current.load();
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(err => {
            console.log('Audio autoplay blocked or failed', err);
            // Fallback: If autoplay fails, set state to false so UI is in sync
            setIsPlaying(false);
          });
        }
      }
    }
  }, [isPlaying]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => console.log('Audio play failed', err));
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="music-player-container" style={styles.container}>
      <audio ref={audioRef} loop autoPlay playsInline />
      <div style={styles.trackInfo}>
        <span style={styles.trackLabel}>♫ SOUNDTRACK</span>
        <span style={styles.trackName}>{TRACKS[0].name}</span>
      </div>
      <div style={styles.controls}>
        <button onClick={togglePlay} style={styles.btn} title={isPlaying ? "Pause" : "Play"}>
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <button onClick={toggleMute} style={styles.btn} title={isMuted ? "Unmute" : "Mute"}>
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    backgroundColor: 'rgba(10, 10, 10, 0.85)',
    border: '1px solid rgba(245, 240, 232, 0.15)',
    borderRadius: '30px',
    padding: '8px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    zIndex: 1000,
    backdropFilter: 'blur(10px)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
  },
  trackInfo: {
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '160px',
  },
  trackLabel: {
    fontSize: '9px',
    color: 'var(--color-muted-gold)',
    fontWeight: '600',
    letterSpacing: '1px',
  },
  trackName: {
    fontSize: '11px',
    color: 'var(--color-warm-ivory)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  btn: {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--color-warm-ivory)',
    cursor: 'pointer',
    opacity: 0.8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    transition: 'all 0.3s ease',
    outline: 'none',
  }
};
