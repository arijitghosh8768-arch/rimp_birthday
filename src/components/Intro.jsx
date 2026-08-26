import React, { useEffect, useState } from 'react';

export default function Intro({ onEnter }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Sequence timelines
    const timers = [
      setTimeout(() => setStep(1), 1500),  // Show date
      setTimeout(() => setStep(2), 3500),  // Show some people enter...
      setTimeout(() => setStep(3), 6500),  // Show sister intro
      setTimeout(() => setStep(4), 9500),  // Final enter CTA
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.grain} />
      
      {step >= 1 && (
        <div style={{ ...styles.date, opacity: step === 1 ? 1 : 0.4 }}>
          27.08.2026
        </div>
      )}

      {step >= 2 && step < 4 && (
        <div style={styles.quoteBlock}>
          <p style={styles.line1}>Some people enter your life.</p>
          <p style={styles.line2}>Some people are simply born into it.</p>
        </div>
      )}

      {step >= 3 && step < 4 && (
        <div style={styles.photoContainer}>
          <div style={styles.photoSilhouette} />
          <div style={styles.overlayText}>
            <h2 className="serif-heading" style={styles.serifText}>She is my sister.</h2>
            <p style={styles.subText}>And this is her story... from my side.</p>
          </div>
        </div>
      )}

      {step >= 4 && (
        <div style={styles.finalReveal}>
          <h1 className="serif-heading" style={styles.revealHeading}>HER 21</h1>
          <p style={styles.revealSub}>A collection of memories, chaos, and a bond built over 21 years.</p>
          <button 
            onClick={onEnter} 
            className="enter-btn"
            style={styles.btn}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-warm-ivory)';
              e.currentTarget.style.color = 'var(--color-obsidian)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--color-warm-ivory)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Enter Her Story →
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#000',
    color: 'var(--color-warm-ivory)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9998,
    fontFamily: 'var(--font-sans)',
    textAlign: 'center',
    padding: '24px',
    overflow: 'hidden',
  },
  date: {
    position: 'absolute',
    top: '40px',
    fontSize: '14px',
    letterSpacing: '6px',
    color: 'var(--color-muted-gold)',
    transition: 'opacity 1s ease',
  },
  quoteBlock: {
    fontSize: '20px',
    fontWeight: '300',
    letterSpacing: '2px',
    lineHeight: '2',
    maxWidth: '600px',
    animation: 'fadeInOut 4s ease forwards',
  },
  line1: {
    marginBottom: '12px',
  },
  line2: {
    color: 'var(--color-dusty-rose)',
  },
  photoContainer: {
    marginTop: '40px',
    position: 'relative',
    width: '280px',
    height: '380px',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
    animation: 'photoReveal 6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  },
  photoSilhouette: {
    width: '100%',
    height: '100%',
    backgroundImage: `url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    filter: 'grayscale(100%) contrast(110%) brightness(80%)',
    transform: 'scale(1.1)',
    animation: 'slowZoom 15s linear infinite',
  },
  overlayText: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    padding: '24px',
    background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
    textAlign: 'left',
  },
  serifText: {
    fontSize: '24px',
    color: 'var(--color-warm-ivory)',
    marginBottom: '4px',
  },
  subText: {
    fontSize: '12px',
    color: 'var(--color-dusty-rose)',
    letterSpacing: '1px',
  },
  finalReveal: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px',
    animation: 'finalScaleUp 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  },
  revealHeading: {
    fontSize: '84px',
    letterSpacing: '8px',
    color: 'var(--color-warm-ivory)',
  },
  revealSub: {
    fontSize: '16px',
    color: 'var(--color-dusty-rose)',
    maxWidth: '450px',
    lineHeight: '1.6',
    fontWeight: '300',
  },
  btn: {
    marginTop: '16px',
    padding: '16px 36px',
    backgroundColor: 'transparent',
    border: '1px solid rgba(245, 240, 232, 0.3)',
    color: 'var(--color-warm-ivory)',
    fontSize: '14px',
    letterSpacing: '2px',
    cursor: 'pointer',
    borderRadius: '4px',
    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
    textTransform: 'uppercase',
  }
};
