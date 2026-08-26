import React, { useState } from 'react';
import { Mail, MailOpen } from 'lucide-react';

export default function Letter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="letter-section" style={styles.section} id="letter">
      <div style={styles.header}>
        <span style={styles.eyebrow}>EXHIBITION SECTION V</span>
        <h2 className="serif-heading" style={styles.title}>The Birthday Letter</h2>
        <p style={styles.introText}>
          A private brotherly message for your 21st milestones. Click the seal to open.
        </p>
      </div>

      <div style={styles.envelopeContainer}>
        {!isOpen ? (
          <div style={styles.envelopeClosed} onClick={() => setIsOpen(true)}>
            <div style={styles.envelopeFlap} />
            <div style={styles.waxSeal}>
              <Mail size={24} style={{ color: 'var(--color-obsidian)' }} />
            </div>
            <div style={styles.envelopeAddress}>
              <span style={styles.addressLine}>To: My Sister</span>
              <span style={styles.addressLineSub}>On Her 21st Birthday</span>
            </div>
          </div>
        ) : (
          <div style={styles.envelopeOpen}>
            <button style={styles.resetBtn} onClick={() => setIsOpen(false)}>
              <MailOpen size={16} style={{ marginRight: '6px' }} /> CLOSE ENVELOPE
            </button>
            <div style={styles.letterPaper}>
              <div style={styles.letterHeader}>
                <span style={styles.letterDate}>August 27, 2026</span>
              </div>
              <div style={styles.letterBody}>
                <h3 className="serif-heading" style={styles.greeting}>Dear Sis,</h3>
                <p>
                  Today you turn 21. That means you've officially survived 21 years of my bad jokes, stolen Lego blocks, and constant teasing. More importantly, it means I've spent 21 years watching you grow from a loud, tiny baby into a brilliant, ambitious, and incredibly strong person.
                </p>
                <p>
                  We don't say it often—we're far better at arguing about who got more chocolate or who gets the car—but I am immensely proud of the person you have become. You navigate life with a fierce independence and a kindness that you don't even realize you display.
                </p>
                <p>
                  As you enter your twenties, remember that life isn't a race. You're allowed to make mistakes, you're allowed to change your mind, and you're allowed to fail. No matter how old you get, or how far you travel, you will always have a brother who is ready to back you up (or annoying you with high-pitched voices).
                </p>
                <p>
                  Cheers to the memories behind us, and the blank chapters yet to come.
                </p>
                <div style={styles.signatureBlock}>
                  <p style={styles.signature}>Always your brother,</p>
                  <p style={styles.signName}>Arijit</p>
                  <p style={styles.signLabel}>22 years old and still figuring life out.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '120px 24px',
    backgroundColor: '#070707',
    zIndex: 5,
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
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
  envelopeContainer: {
    width: '100%',
    maxWidth: '650px',
    minHeight: '400px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  envelopeClosed: {
    width: '100%',
    height: '350px',
    backgroundColor: '#1b1b1b',
    border: '1px solid rgba(245, 240, 232, 0.1)',
    borderRadius: '8px',
    position: 'relative',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
    transition: 'all 0.5s ease',
  },
  envelopeFlap: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '50%',
    backgroundColor: '#161616',
    clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
    borderBottom: '1px solid rgba(245, 240, 232, 0.05)',
  },
  waxSeal: {
    width: '56px',
    height: '56px',
    backgroundColor: 'var(--color-muted-gold)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    transition: 'transform 0.3s ease',
  },
  envelopeAddress: {
    marginTop: '32px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    zIndex: 5,
  },
  addressLine: {
    fontFamily: 'var(--font-serif)',
    fontSize: '22px',
    letterSpacing: '1px',
    color: 'var(--color-warm-ivory)',
  },
  addressLineSub: {
    fontSize: '11px',
    letterSpacing: '2px',
    color: 'var(--color-dusty-rose)',
    textTransform: 'uppercase',
  },
  envelopeOpen: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    animation: 'fadeIn 0.8s ease forwards',
  },
  resetBtn: {
    backgroundColor: 'transparent',
    border: '1px solid rgba(245, 240, 232, 0.2)',
    color: 'var(--color-warm-ivory)',
    padding: '8px 16px',
    fontSize: '11px',
    letterSpacing: '1.5px',
    borderRadius: '20px',
    cursor: 'pointer',
    marginBottom: '32px',
    display: 'flex',
    alignItems: 'center',
  },
  letterPaper: {
    backgroundColor: '#f9f6f0',
    color: '#2c2520',
    width: '100%',
    borderRadius: '4px',
    padding: '60px 48px',
    boxShadow: '0 30px 90px rgba(0,0,0,0.8)',
    fontFamily: 'var(--font-sans)',
    lineHeight: '1.8',
  },
  letterHeader: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: '40px',
  },
  letterDate: {
    fontSize: '12px',
    fontStyle: 'italic',
    color: '#8c7e74',
  },
  letterBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    fontSize: '16px',
    fontWeight: '400',
  },
  greeting: {
    fontSize: '28px',
    color: '#1b1511',
    marginBottom: '12px',
  },
  signatureBlock: {
    marginTop: '40px',
    borderTop: '1px solid rgba(0,0,0,0.05)',
    paddingTop: '24px',
  },
  signature: {
    fontStyle: 'italic',
    color: '#6e5e53',
  },
  signName: {
    fontFamily: 'var(--font-serif)',
    fontSize: '32px',
    lineHeight: '1.2',
    color: 'var(--color-muted-gold)',
  },
  signLabel: {
    fontSize: '11px',
    letterSpacing: '1px',
    color: '#a39284',
    marginTop: '6px',
  }
};
