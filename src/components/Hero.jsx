import React, { useEffect, useRef } from 'react';

export default function Hero() {
  const headingRef = useRef(null);

  useEffect(() => {
    // Scroll parallax effect for movie poster layout
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (headingRef.current) {
        headingRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
        headingRef.current.style.opacity = `${1 - scrolled / 600}`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero-section" style={styles.section}>
      <div style={styles.backgroundImage} />
      <div style={styles.vignette} />
      
      <div ref={headingRef} style={styles.content}>
        <span style={styles.eyebrow}>AN ARCHIVE OF GROWING UP TOGETHER</span>
        <h1 className="serif-heading" style={styles.headingH1}>HER</h1>
        <h1 className="serif-heading" style={styles.headingH2}>21</h1>
        <p style={styles.subtitle}>
          *A collection of memories, chaos, laughter, fights and everything in between.*
        </p>
        
        <div style={styles.metaInfo}>
          <div style={styles.metaBlock}>
            <span style={styles.metaLabel}>DIRECTED BY</span>
            <span style={styles.metaVal}>Her Brother</span>
          </div>
          <div style={styles.metaBlock}>
            <span style={styles.metaLabel}>FEATURING</span>
            <span style={styles.metaVal}>21 Years of Stories</span>
          </div>
          <div style={styles.metaBlock}>
            <span style={styles.metaLabel}>RELEASE DATE</span>
            <span style={styles.metaVal}>August 27, 2026</span>
          </div>
        </div>
      </div>

      <div style={styles.scrollIndicator}>
        <span style={styles.scrollText}>SCROLL TO ENTER GALLERY</span>
        <div style={styles.scrollLine} />
      </div>
    </section>
  );
}

const styles = {
  section: {
    height: '100vh',
    width: '100%',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    overflow: 'hidden',
    backgroundColor: '#050505',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage: `url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center 30%',
    filter: 'brightness(45%) contrast(105%) grayscale(40%)',
    zIndex: 1,
  },
  vignette: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle, transparent 30%, rgba(10,10,10,0.95) 90%), linear-gradient(to bottom, transparent 60%, rgba(10,10,10,1) 100%)',
    zIndex: 2,
  },
  content: {
    position: 'relative',
    zIndex: 3,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 24px',
    marginTop: '-40px',
  },
  eyebrow: {
    fontFamily: 'var(--font-sans)',
    fontSize: '11px',
    letterSpacing: '5px',
    color: 'var(--color-muted-gold)',
    marginBottom: '20px',
    fontWeight: '600',
  },
  headingH1: {
    fontSize: 'clamp(96px, 14vw, 160px)',
    lineHeight: '0.8',
    letterSpacing: '10px',
    color: 'var(--color-warm-ivory)',
    margin: 0,
    textTransform: 'uppercase',
  },
  headingH2: {
    fontSize: 'clamp(96px, 14vw, 160px)',
    lineHeight: '0.8',
    letterSpacing: '10px',
    color: 'var(--color-dusty-rose)',
    margin: 0,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: 'clamp(16px, 2.5vw, 22px)',
    color: 'var(--color-warm-ivory)',
    opacity: 0.8,
    marginTop: '30px',
    maxWidth: '500px',
    lineHeight: '1.4',
  },
  metaInfo: {
    display: 'flex',
    gap: '40px',
    marginTop: '60px',
    borderTop: '1px solid rgba(245, 240, 232, 0.1)',
    paddingTop: '20px',
  },
  metaBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: '9px',
    letterSpacing: '2px',
    color: 'rgba(245, 240, 232, 0.4)',
    marginBottom: '4px',
  },
  metaVal: {
    fontSize: '12px',
    fontWeight: '500',
    color: 'var(--color-warm-ivory)',
  },
  scrollIndicator: {
    position: 'absolute',
    bottom: '40px',
    zIndex: 3,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    opacity: 0.7,
  },
  scrollText: {
    fontSize: '9px',
    letterSpacing: '4px',
    color: 'var(--color-warm-ivory)',
  },
  scrollLine: {
    width: '1px',
    height: '40px',
    backgroundColor: 'var(--color-muted-gold)',
    animation: 'scrollDownPin 2s infinite ease-in-out',
  },
  '@keyframes scrollDownPin': {
    '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
    '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
    '50.1%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
    '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
  }
};
