import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Unlock } from 'lucide-react';

const CLASSIFIED_DATA = [
  {
    num: "01",
    label: "Her Most Used Sentence",
    reveal: "“I have literally nothing to wear.” (Spoken while standing in front of a closet overflowing with clothes)."
  },
  {
    num: "02",
    label: "Her Secret Talent",
    reveal: "Being able to fall asleep in under 90 seconds in any moving vehicle (cars, planes, buses, even roller coaster queues)."
  },
  {
    num: "03",
    label: "Instant Annoyance Trigger",
    reveal: "Chewing sound, someone tapping their foot on her chair, or when I use her phone charger without wrapping it back exactly the way she likes."
  },
  {
    num: "04",
    label: "Her Weirdest Habit",
    reveal: "Eating the toppings off the pizza slice first, leaving just the soggy bread crust for the end."
  },
  {
    num: "05",
    label: "What She Doesn't Realize",
    reveal: "How much she lights up the room when she is genuinely excited about a project, and how incredibly resilient she is under pressure."
  }
];

export default function Classified() {
  const [unlockedCards, setUnlockedCards] = useState({});

  const toggleUnlock = (idx) => {
    setUnlockedCards(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <section className="classified-section" style={styles.section} id="classified">
      <div style={styles.header}>
        <span style={styles.eyebrow}>EXHIBITION SECTION III</span>
        <h2 className="serif-heading" style={styles.title}>🔐 Classified Archives</h2>
        <p style={styles.introText}>
          Things I know about my sister that Google doesn't. Tap to unlock files.
        </p>
      </div>

      <div style={styles.grid}>
        {CLASSIFIED_DATA.map((item, idx) => (
          <div key={idx} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardNum}>{item.num}</span>
              <button 
                onClick={() => toggleUnlock(idx)} 
                style={{
                  ...styles.lockBtn,
                  color: unlockedCards[idx] ? 'var(--color-muted-gold)' : 'rgba(245, 240, 232, 0.4)'
                }}
              >
                {unlockedCards[idx] ? <Unlock size={16} /> : <Lock size={16} />}
              </button>
            </div>
            
            <div style={styles.cardBody}>
              <h3 style={styles.cardLabel}>{item.label}</h3>
              {unlockedCards[idx] ? (
                <div style={styles.revealText}>
                  {item.reveal}
                </div>
              ) : (
                <div style={styles.hiddenState} onClick={() => toggleUnlock(idx)}>
                  <EyeOff size={24} style={{ marginBottom: '8px', opacity: 0.4 }} />
                  <span>DECRYPT FILE</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '120px 24px',
    maxWidth: '1200px',
    margin: '0 auto',
    zIndex: 5,
    position: 'relative',
  },
  header: {
    textAlign: 'center',
    marginBottom: '80px',
  },
  eyebrow: {
    fontSize: '11px',
    letterSpacing: '4px',
    color: 'var(--color-muted-gold)',
    fontWeight: '600',
    display: 'block',
    marginBottom: '16px',
  },
  title: {
    fontSize: 'clamp(36px, 5vw, 64px)',
    color: 'var(--color-warm-ivory)',
    marginBottom: '20px',
  },
  introText: {
    fontSize: '16px',
    color: 'var(--color-dusty-rose)',
    maxWidth: '600px',
    margin: '0 auto',
    fontWeight: '300',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '32px',
  },
  card: {
    backgroundColor: '#0d0d0d',
    border: '1px dashed rgba(245, 240, 232, 0.15)',
    borderRadius: '8px',
    padding: '24px',
    minHeight: '260px',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    transition: 'all 0.3s ease',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  cardNum: {
    fontFamily: 'var(--font-serif)',
    fontSize: '24px',
    color: 'var(--color-muted-gold)',
  },
  lockBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    outline: 'none',
  },
  cardBody: {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  cardLabel: {
    fontSize: '16px',
    fontWeight: '500',
    color: 'var(--color-warm-ivory)',
    marginBottom: '16px',
    letterSpacing: '0.5px',
  },
  revealText: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: 'var(--color-dusty-rose)',
    fontStyle: 'italic',
    animation: 'fadeIn 0.6s ease forwards',
  },
  hiddenState: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255,255,255,0.03)',
    flexGrow: 1,
    borderRadius: '4px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '11px',
    letterSpacing: '2px',
    color: 'rgba(245, 240, 232, 0.4)',
    transition: 'background-color 0.3s ease',
  }
};
