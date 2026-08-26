import React, { useState } from 'react';
import { Lock, Unlock, Eye, HelpCircle } from 'lucide-react';

const MEMES_DATA = [
  {
    title: "The Ultimate Faceplant",
    url: "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?q=80&w=600&auto=format&fit=crop",
    desc: "That time you tried to jump over a puddle during the road trip and ended up ankle-deep in mud."
  },
  {
    title: "Sleeping Beauty?",
    url: "https://images.unsplash.com/photo-1541855492-581f618f69a0?q=80&w=600&auto=format&fit=crop",
    desc: "Catching you sleeping with your mouth wide open on the plane ride to Arizona."
  },
  {
    title: "Anger Issues",
    url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
    desc: "Your expression when I took the last slice of garlic bread. Absolute murder in your eyes."
  }
];

export default function SecretRoom() {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleUnlock = (e) => {
    e.preventDefault();
    const cleanPwd = password.replace(/[-\s/]/g, '.').trim();
    // Accept variations of 14.04.2006
    if (cleanPwd === '14.04.2006' || cleanPwd === '14.04.06' || cleanPwd === '14/04/2006' || cleanPwd === '14-04-2006') {
      setIsUnlocked(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Incorrect. Hint: Enter in DD.MM.YYYY format.');
    }
  };

  return (
    <section className="secret-room-section" style={styles.section} id="secret-room">
      <div style={styles.header}>
        <span style={styles.eyebrow}>THE INNER CIRCLE</span>
        <h2 className="serif-heading" style={styles.title}>🕶️ Brother Mode</h2>
        <p style={styles.introText}>
          For everyone else, the site ends here. For you, type the answer to the inside joke below to enter.
        </p>
      </div>

      {!isUnlocked ? (
        <div style={styles.gatekeeper}>
          <div style={styles.lockBox}>
            <Lock size={32} style={{ color: 'var(--color-muted-gold)', marginBottom: '16px' }} />
            <h3 className="serif-heading" style={styles.gateTitle}>System Locked</h3>
            <p style={styles.hintText}>
              Security Check: What is your brother's birthday date?
            </p>
            <form onSubmit={handleUnlock} style={styles.form}>
              <input 
                type="text" 
                placeholder="DD.MM.YYYY" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={styles.input}
              />
              <button type="submit" style={styles.submitBtn}>
                DECRYPT
              </button>
            </form>
            {errorMsg && <p style={styles.error}>{errorMsg}</p>}
          </div>
        </div>
      ) : (
        <div style={styles.unlockedArea}>
          <div style={styles.unlockedHeader}>
            <Unlock size={24} style={{ color: 'var(--color-muted-gold)', marginRight: '12px' }} />
            <span style={styles.successBadge}>BROTHER MODE ACTIVE</span>
          </div>

          <p style={styles.unlockedIntro}>
            Welcome to the vault. Here is the uncurated, chaotic archive of embarrassing files.
          </p>

          <div style={styles.memeGrid}>
            {MEMES_DATA.map((meme, idx) => (
              <div key={idx} style={styles.memeCard}>
                <img src={meme.url} alt={meme.title} style={styles.memeImg} />
                <div style={styles.memeInfo}>
                  <h4 style={styles.memeTitle}>{meme.title}</h4>
                  <p style={styles.memeDesc}>{meme.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.eggNote}>
            <HelpCircle size={14} style={{ marginRight: '6px' }} />
            <span>Easter Egg Hint: There is a hidden heart emoji (❤️) somewhere in the future frames... find and click it.</span>
          </div>
        </div>
      )}
    </section>
  );
}

const styles = {
  section: {
    padding: '120px 24px',
    backgroundColor: '#070707',
    zIndex: 5,
    position: 'relative',
    borderTop: '1px solid rgba(245, 240, 232, 0.05)',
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
    maxWidth: '550px',
    margin: '0 auto',
    fontWeight: '300',
  },
  gatekeeper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px 0',
  },
  lockBox: {
    backgroundColor: '#121212',
    border: '1px solid rgba(245, 240, 232, 0.1)',
    borderRadius: '8px',
    padding: '40px',
    maxWidth: '450px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
  },
  gateTitle: {
    fontSize: '22px',
    color: 'var(--color-warm-ivory)',
    marginBottom: '12px',
  },
  hintText: {
    fontSize: '13px',
    color: 'var(--color-dusty-rose)',
    marginBottom: '28px',
    lineHeight: '1.5',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  input: {
    backgroundColor: '#0a0a0a',
    border: '1px solid rgba(245, 240, 232, 0.2)',
    padding: '14px 18px',
    borderRadius: '4px',
    color: 'var(--color-warm-ivory)',
    fontSize: '14px',
    outline: 'none',
    textAlign: 'center',
    transition: 'border-color 0.3s ease',
  },
  submitBtn: {
    backgroundColor: 'var(--color-muted-gold)',
    color: 'var(--color-obsidian)',
    border: 'none',
    padding: '14px',
    borderRadius: '4px',
    fontSize: '13px',
    fontWeight: '600',
    letterSpacing: '1px',
    cursor: 'pointer',
    transition: 'transform 0.3s ease',
  },
  error: {
    fontSize: '12px',
    color: '#e74c3c',
    marginTop: '16px',
  },
  unlockedArea: {
    maxWidth: '900px',
    margin: '0 auto',
    animation: 'fadeIn 0.8s ease forwards',
  },
  unlockedHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  successBadge: {
    fontSize: '12px',
    letterSpacing: '2px',
    color: 'var(--color-muted-gold)',
    fontWeight: '600',
  },
  unlockedIntro: {
    fontSize: '15px',
    color: 'rgba(245, 240, 232, 0.7)',
    textAlign: 'center',
    marginBottom: '48px',
    fontWeight: '300',
  },
  memeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px',
    marginBottom: '40px',
  },
  memeCard: {
    backgroundColor: '#121212',
    border: '1px solid rgba(245, 240, 232, 0.05)',
    borderRadius: '6px',
    overflow: 'hidden',
  },
  memeImg: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
  },
  memeInfo: {
    padding: '16px',
  },
  memeTitle: {
    fontSize: '16px',
    color: 'var(--color-warm-ivory)',
    marginBottom: '8px',
  },
  memeDesc: {
    fontSize: '13px',
    color: 'var(--color-dusty-rose)',
    lineHeight: '1.5',
    fontWeight: '300',
  },
  eggNote: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    color: 'rgba(245, 240, 232, 0.4)',
    borderTop: '1px solid rgba(245, 240, 232, 0.05)',
    paddingTop: '20px',
  }
};
