import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, SkipForward } from 'lucide-react';

const TRACKS = [
  {
    id: 'piano',
    name: 'Shared Beginnings (Cinematic Piano)',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' // Placeholder MP3 stream
  },
  {
    id: 'nostalgia',
    name: 'Nostalgic Strings (Memory Lane)',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 'acoustic',
    name: 'Lighter Laughter (Sibling Theme)',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];

export default function MusicPlayer({ currentSection }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef(null);

  // Track map based on section IDs
  useEffect(() => {
    if (!currentSection) return;

    let targetTrackIndex = 0;
    if (['museum', 'timeline', 'classified'].includes(currentSection)) {
      targetTrackIndex = 1; // Nostalgic
    } else if (['court', 'chapters'].includes(currentSection)) {
      targetTrackIndex = 2; // Lighter/Acoustic
    } else if (['letter', 'future', 'final'].includes(currentSection)) {
      targetTrackIndex = 0; // Back to emotional piano
    }

    if (targetTrackIndex !== currentTrackIndex) {
      setCurrentTrackIndex(targetTrackIndex);
    }
  }, [currentSection]);

  // Load and play track when track index changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = TRACKS[currentTrackIndex].url;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log('Audio autoplay blocked or failed', err));
      }
    }
  }, [currentTrackIndex]);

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

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  return (
    <div className="music-player-container" style={styles.container}>
      <audio ref={audioRef} loop />
      <div style={styles.trackInfo}>
        <span style={styles.trackLabel}>♫ SOUNDTRACK</span>
        <span style={styles.trackName}>{TRACKS[currentTrackIndex].name}</span>
      </div>
      <div style={styles.controls}>
        <button onClick={togglePlay} style={styles.btn} title={isPlaying ? "Pause" : "Play"}>
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <button onClick={toggleMute} style={styles.btn} title={isMuted ? "Unmute" : "Mute"}>
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
        <button onClick={nextTrack} style={styles.btn} title="Next Track">
          <SkipForward size={14} />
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
