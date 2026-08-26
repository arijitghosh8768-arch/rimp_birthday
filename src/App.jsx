import React, { useState, useEffect, useRef } from 'react';
import Intro from './components/Intro.jsx';
import Hero from './components/Hero.jsx';
import Chapters from './components/Chapters.jsx';
import Museum from './components/Museum.jsx';
import Classified from './components/Classified.jsx';
import Court from './components/Court.jsx';
import Letter from './components/Letter.jsx';
import SecretRoom from './components/SecretRoom.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import { Sparkles, Calendar, MapPin, Compass } from 'lucide-react';

const TIMELINE_EVENTS = [
  { year: "2005", title: "Arrival", desc: "The sister chapter officially opens. Chaos begins." },
  { year: "2010", title: "Teasing Phase", desc: "Fine-tuning sibling annoyance scripts and legos destruction." },
  { year: "2015", title: "Growing Up", desc: "First phone shares, school trips, and late study sessions." },
  { year: "2020", title: "Separate Paths", desc: "Different schools, matching values. The bond deepens." },
  { year: "2026", title: "HER 21", desc: "Adulthood milestone. 21 years of memory collection." }
];

export default function App() {
  const [entered, setEntered] = useState(false);
  const [currentSection, setCurrentSection] = useState('hero');
  const [showEgg, setShowEgg] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorHovered, setCursorHovered] = useState(false);
  
  const sectionRefs = {
    hero: useRef(null),
    timeline: useRef(null),
    chapters: useRef(null),
    museum: useRef(null),
    classified: useRef(null),
    court: useRef(null),
    letter: useRef(null),
    future: useRef(null),
    secret: useRef(null)
  };

  // Custom cursor position listeners
  useEffect(() => {
    const updateCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateCursor);

    const handleHover = () => setCursorHovered(true);
    const handleUnhover = () => setCursorHovered(false);

    const interactiveElements = document.querySelectorAll('button, a, [role="button"], input');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleUnhover);
    });

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleHover);
        el.removeEventListener('mouseleave', handleUnhover);
      });
    };
  }, [entered]);

  // Section Observer for active soundscapes
  useEffect(() => {
    if (!entered) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3
    };

    const handleIntersect = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setCurrentSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    Object.values(sectionRefs).forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      Object.values(sectionRefs).forEach(ref => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, [entered]);

  if (!entered) {
    return <Intro onEnter={() => setEntered(true)} />;
  }

  return (
    <div style={styles.appWrapper}>
      <div className="film-grain" />
      <div className="dust-container">
        {Array.from({ length: 15 }).map((_, i) => (
          <div 
            key={i} 
            className="dust-particle" 
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              transform: `scale(${Math.random() * 1.5})`
            }}
          />
        ))}
      </div>

      <div 
        className={`custom-cursor ${cursorHovered ? 'hovered' : ''}`}
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`
        }}
      />

      <MusicPlayer currentSection={currentSection} />

      {/* Main Narrative Museum App */}
      <div id="hero" ref={sectionRefs.hero}>
        <Hero />
      </div>

      {/* Narrative Sibling Timeline */}
      <section id="timeline" ref={sectionRefs.timeline} style={styles.timelineSection}>
        <div style={styles.timelineHeader}>
          <span style={styles.eyebrow}>THE CHRONICLE</span>
          <h2 className="serif-heading" style={styles.timelineTitle}>Our Sibling Story</h2>
        </div>
        <div style={styles.timelineLineContainer}>
          <div style={styles.timelineLine} />
          {TIMELINE_EVENTS.map((event, idx) => (
            <div key={idx} style={styles.timelineNode}>
              <div style={styles.nodeCircle}>
                <span style={styles.nodeYear}>{event.year}</span>
              </div>
              <div style={styles.nodeText}>
                <h3 className="serif-heading" style={styles.nodeTitle}>{event.title}</h3>
                <p style={styles.nodeDesc}>{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div id="chapters" ref={sectionRefs.chapters}>
        <Chapters />
      </div>

      <div id="museum" ref={sectionRefs.museum}>
        <Museum />
      </div>

      <div id="classified" ref={sectionRefs.classified}>
        <Classified />
      </div>

      <div id="court" ref={sectionRefs.court}>
        <Court />
      </div>

      <div id="letter" ref={sectionRefs.letter}>
        <Letter />
      </div>

      {/* Future Frames & Evergreen Layout */}
      <section id="future" ref={sectionRefs.future} style={styles.futureSection}>
        <div style={styles.futureHeader}>
          <span style={styles.eyebrow}>EXHIBITION SECTION VI</span>
          <h2 className="serif-heading" style={styles.futureTitle}>The Upcoming Chapters</h2>
          <p style={styles.futureDesc}>
            We've already collected 21 years of stories. The remaining frames are yours to paint.
          </p>
        </div>

        <div style={styles.framesGrid}>
          {["22", "23", "24", "25"].map((age) => (
            <div key={age} style={styles.emptyFrame}>
              <span style={styles.frameNum}>{age}</span>
              <span style={styles.frameLabel}>Coming soon...</span>
              
              {/* Secret Easter Egg trigger hidden in the age 24 frame */}
              {age === "24" && (
                <button 
                  onClick={() => setShowEgg(true)}
                  style={styles.eggTrigger}
                  title="A secret only we know"
                >
                  ❤️
                </button>
              )}
            </div>
          ))}
        </div>

        <div style={styles.evergreenText}>
          Maybe one day we'll come back here and fill these spaces too.
        </div>
      </section>

      {/* Final Concluding Screen */}
      <section style={styles.finalSection}>
        <div style={styles.finalContent}>
          <span style={styles.finalLabel}>If you ever forget how loved you are...</span>
          <div style={styles.silhouetteImage}>
            <div style={styles.silhOverlay} />
          </div>
          <h2 className="serif-heading" style={styles.finalHeader}>COME BACK HERE.</h2>
          <span style={styles.finalCardDate}>Happy 21st, Sis. ❤️</span>
          <span style={styles.brotherSub}>Always your brother.</span>
        </div>
      </section>

      <div id="secret" ref={sectionRefs.secret}>
        <SecretRoom />
      </div>

      {/* Easter Egg Overlay Modal */}
      {showEgg && (
        <div style={styles.eggOverlay} onClick={() => setShowEgg(false)}>
          <div style={styles.eggBox} onClick={e => e.stopPropagation()}>
            <h3 className="serif-heading" style={styles.eggHeader}>You found the secret.</h3>
            <p style={styles.eggQuote}>
              “Okay, now close this website before I become emotional.” 😂
            </p>
            <div style={styles.eggSubImg} />
            <button style={styles.eggClose} onClick={() => setShowEgg(false)}>
              Back to Exhibition
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  appWrapper: {
    backgroundColor: 'var(--color-obsidian)',
    color: 'var(--color-warm-ivory)',
    width: '100%',
    minHeight: '100vh',
    position: 'relative',
  },
  timelineSection: {
    padding: '120px 24px',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  timelineHeader: {
    textAlign: 'center',
    marginBottom: '60px',
  },
  eyebrow: {
    fontSize: '11px',
    letterSpacing: '4px',
    color: 'var(--color-muted-gold)',
    fontWeight: '600',
    display: 'block',
    marginBottom: '16px',
  },
  timelineTitle: {
    fontSize: 'clamp(36px, 5vw, 64px)',
    color: 'var(--color-warm-ivory)',
  },
  timelineLineContainer: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '60px',
    paddingLeft: '32px',
  },
  timelineLine: {
    position: 'absolute',
    left: '11px',
    top: '10px',
    bottom: '10px',
    width: '1px',
    backgroundColor: 'rgba(245, 240, 232, 0.1)',
  },
  timelineNode: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '24px',
  },
  nodeCircle: {
    position: 'relative',
    zIndex: 2,
    backgroundColor: '#0a0a0a',
    border: '2px solid var(--color-muted-gold)',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '4px',
  },
  nodeYear: {
    fontSize: '9px',
    fontWeight: 'bold',
    color: 'var(--color-muted-gold)',
    position: 'absolute',
    left: '-54px',
    width: '40px',
    textAlign: 'right',
  },
  nodeText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  nodeTitle: {
    fontSize: '20px',
    color: 'var(--color-warm-ivory)',
  },
  nodeDesc: {
    fontSize: '14px',
    color: 'var(--color-dusty-rose)',
    fontWeight: '300',
  },
  futureSection: {
    padding: '120px 24px',
    maxWidth: '1000px',
    margin: '0 auto',
    textAlign: 'center',
  },
  futureHeader: {
    marginBottom: '60px',
  },
  futureTitle: {
    fontSize: 'clamp(36px, 5vw, 64px)',
    color: 'var(--color-warm-ivory)',
    marginBottom: '16px',
  },
  futureDesc: {
    fontSize: '15px',
    color: 'var(--color-dusty-rose)',
    fontWeight: '300',
  },
  framesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
    marginBottom: '48px',
  },
  emptyFrame: {
    border: '1px dashed rgba(245, 240, 232, 0.15)',
    borderRadius: '4px',
    padding: '48px 24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '12px',
    position: 'relative',
    backgroundColor: '#0c0c0c',
  },
  frameNum: {
    fontFamily: 'var(--font-serif)',
    fontSize: '48px',
    color: 'rgba(245, 240, 232, 0.1)',
  },
  frameLabel: {
    fontSize: '11px',
    letterSpacing: '1px',
    color: 'rgba(245, 240, 232, 0.3)',
    textTransform: 'uppercase',
  },
  eggTrigger: {
    position: 'absolute',
    bottom: '12px',
    right: '12px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    opacity: 0.1,
    transition: 'opacity 0.3s ease',
  },
  evergreenText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '20px',
    fontStyle: 'italic',
    color: 'var(--color-muted-gold)',
    marginTop: '32px',
  },
  finalSection: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    textAlign: 'center',
    padding: '24px',
    zIndex: 5,
    position: 'relative',
  },
  finalContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '28px',
  },
  finalLabel: {
    fontSize: '14px',
    letterSpacing: '2px',
    color: 'rgba(245, 240, 232, 0.4)',
    fontStyle: 'italic',
  },
  silhouetteImage: {
    width: '200px',
    height: '270px',
    borderRadius: '4px',
    overflow: 'hidden',
    backgroundImage: `url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    filter: 'grayscale(100%) brightness(55%) contrast(120%)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
    position: 'relative',
  },
  silhOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to top, #000, transparent)',
  },
  finalHeader: {
    fontSize: '56px',
    letterSpacing: '6px',
    color: 'var(--color-warm-ivory)',
  },
  finalCardDate: {
    fontSize: '18px',
    color: 'var(--color-dusty-rose)',
    fontWeight: '300',
  },
  brotherSub: {
    fontSize: '11px',
    letterSpacing: '3px',
    color: 'var(--color-muted-gold)',
    textTransform: 'uppercase',
  },
  eggOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.95)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10001,
  },
  eggBox: {
    backgroundColor: '#0d0d0d',
    border: '1px solid rgba(245, 240, 232, 0.1)',
    borderRadius: '8px',
    padding: '40px',
    maxWidth: '450px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
  },
  eggHeader: {
    fontSize: '32px',
    color: 'var(--color-warm-ivory)',
    marginBottom: '16px',
  },
  eggQuote: {
    fontSize: '16px',
    color: 'var(--color-dusty-rose)',
    fontStyle: 'italic',
    lineHeight: '1.6',
    marginBottom: '28px',
  },
  eggSubImg: {
    height: '200px',
    backgroundImage: `url('https://images.unsplash.com/photo-1518887570146-0612132dd618?q=80&w=600&auto=format&fit=crop')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    borderRadius: '4px',
    marginBottom: '28px',
    filter: 'grayscale(100%) brightness(75%)',
  },
  eggClose: {
    backgroundColor: 'transparent',
    border: '1px solid rgba(245, 240, 232, 0.3)',
    color: 'var(--color-warm-ivory)',
    padding: '10px 24px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    letterSpacing: '1px',
    transition: 'all 0.3s ease',
  }
};
