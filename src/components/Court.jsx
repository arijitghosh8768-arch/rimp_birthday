import React, { useState } from 'react';
import { Gavel, Check, AlertCircle } from 'lucide-react';

const COURT_CASES = [
  {
    id: "001",
    charge: "Excessive Annoying Behaviour",
    description: "Repeated clicking of mechanical pens, imitating my voice in a high pitch, and staring at me until I ask 'what?'",
    verdict: "GUILTY",
    penalty: "Must make the next round of evening coffee."
  },
  {
    id: "002",
    charge: "Stealing Clothes Without Permission",
    description: "Sneaking oversized hoodies out of my closet and denying knowledge of their location, even when wearing them in family photos.",
    verdict: "GUILTY",
    penalty: "Immediate return of the gray vintage sweatshirt."
  },
  {
    id: "003",
    charge: "Being Impossible During Arguments",
    description: "Refusing to accept logic, changing the topic to something I did in 2018, and winning by walking away mid-sentence.",
    verdict: "EXTREMELY GUILTY",
    penalty: "A forced listening session of my gaming trivia."
  }
];

export default function Court() {
  const [stampedCases, setStampedCases] = useState({});

  const stampVerdict = (id) => {
    setStampedCases(prev => ({
      ...prev,
      [id]: true
    }));
  };

  return (
    <section className="court-section" style={styles.section} id="court">
      <div style={styles.header}>
        <span style={styles.eyebrow}>EXHIBITION SECTION IV</span>
        <h2 className="serif-heading" style={styles.title}>⚖️ Sibling Supreme Court</h2>
        <p style={styles.introText}>
          Formal charges filed against my sister. Click each case file to deliver the verdict.
        </p>
      </div>

      <div style={styles.casesList}>
        {COURT_CASES.map((c) => (
          <div key={c.id} style={styles.caseFile} onClick={() => stampVerdict(c.id)}>
            <div style={styles.folderTab}>CASE #{c.id}</div>
            
            <div style={styles.fileDetails}>
              <div style={styles.chargeRow}>
                <Gavel size={18} style={{ color: 'var(--color-muted-gold)' }} />
                <h3 className="serif-heading" style={styles.chargeTitle}>{c.charge}</h3>
              </div>
              <p style={styles.caseDesc}>{c.description}</p>
              
              {stampedCases[c.id] && (
                <div style={styles.verdictInfo}>
                  <p style={styles.penaltyText}><strong>PENALTY:</strong> {c.penalty}</p>
                </div>
              )}
            </div>

            {/* Verdict Stamp */}
            {stampedCases[c.id] ? (
              <div style={{
                ...styles.stamp,
                borderColor: c.verdict.includes('EXTREMELY') ? '#e74c3c' : 'var(--color-muted-gold)',
                color: c.verdict.includes('EXTREMELY') ? '#e74c3c' : 'var(--color-muted-gold)',
              }}>
                {c.verdict}
              </div>
            ) : (
              <div style={styles.pendingStamp}>
                TAP TO JUDGE
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={styles.courtFinal}>
        <AlertCircle size={20} style={{ color: 'var(--color-muted-gold)', marginBottom: '12px' }} />
        <h3 className="serif-heading" style={styles.finalHeader}>THE FINAL JUDGEMENT</h3>
        <p style={styles.finalText}>
          “Despite all charges and solid evidence of Lego-destruction and hoodie theft... the court rules that I would still choose you as my sister, every single time.”
        </p>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '120px 24px',
    maxWidth: '900px',
    margin: '0 auto',
    zIndex: 5,
    position: 'relative',
  },
  header: {
    textAlign: 'center',
    marginBottom: '85px',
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
    maxWidth: '550px',
    margin: '0 auto',
    fontWeight: '300',
  },
  casesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  caseFile: {
    backgroundColor: '#111',
    border: '1px solid rgba(245, 240, 232, 0.08)',
    borderRadius: '4px 8px 4px 4px',
    padding: '32px',
    position: 'relative',
    cursor: 'pointer',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
  },
  folderTab: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'var(--color-muted-gold)',
    color: 'var(--color-obsidian)',
    fontSize: '10px',
    fontWeight: '600',
    letterSpacing: '1px',
    padding: '4px 16px',
    borderRadius: '0 0 4px 0',
  },
  fileDetails: {
    marginTop: '12px',
  },
  chargeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px',
  },
  chargeTitle: {
    fontSize: '22px',
    color: 'var(--color-warm-ivory)',
  },
  caseDesc: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: 'rgba(245, 240, 232, 0.7)',
    maxWidth: '650px',
  },
  verdictInfo: {
    marginTop: '20px',
    padding: '12px 16px',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderLeft: '2px solid var(--color-muted-gold)',
  },
  penaltyText: {
    fontSize: '13px',
    color: 'var(--color-dusty-rose)',
  },
  stamp: {
    position: 'absolute',
    bottom: '20px',
    right: '30px',
    border: '3px double',
    borderRadius: '6px',
    fontSize: '24px',
    fontWeight: 'bold',
    letterSpacing: '2px',
    padding: '8px 16px',
    transform: 'rotate(-12deg) scale(1)',
    opacity: 0.85,
    pointerEvents: 'none',
    fontFamily: 'var(--font-sans)',
    animation: 'stampIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
  },
  pendingStamp: {
    position: 'absolute',
    bottom: '20px',
    right: '30px',
    fontSize: '11px',
    letterSpacing: '2px',
    color: 'rgba(245, 240, 232, 0.3)',
    fontWeight: '500',
    border: '1px solid rgba(245, 240, 232, 0.15)',
    padding: '6px 12px',
    borderRadius: '4px',
  },
  courtFinal: {
    marginTop: '80px',
    padding: '40px',
    backgroundColor: '#0c0c0c',
    border: '1px solid rgba(245, 240, 232, 0.05)',
    textAlign: 'center',
    borderRadius: '6px',
  },
  finalHeader: {
    fontSize: '20px',
    color: 'var(--color-warm-ivory)',
    marginBottom: '16px',
    letterSpacing: '2px',
  },
  finalText: {
    fontSize: '16px',
    lineHeight: '1.8',
    color: 'var(--color-dusty-rose)',
    fontStyle: 'italic',
    fontWeight: '300',
  }
};
