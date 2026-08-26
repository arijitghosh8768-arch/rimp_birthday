import React, { useState } from 'react';
import { X, Calendar, MapPin, Film, Heart } from 'lucide-react';

const CHAPTERS_DATA = [
  {
    num: "01",
    title: "The Little One",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=600&auto=format&fit=crop",
    date: "August 2005",
    location: "Home Town Hospital",
    caption: "The day you arrived. Red-faced, crying, and immediately taking over the household. I went from being an only child to having a shadow.",
    details: "I remember looking at you in that cot. You were so small, and I had no idea you'd turn into the loud, chaotic force of nature you are today. 21 years later, you're still hogging all the attention."
  },
  {
    num: "02",
    title: "Professional Annoyer",
    image: "https://images.unsplash.com/photo-1484820540004-14229fe36ca4?q=80&w=600&auto=format&fit=crop",
    date: "July 2010",
    location: "Living Room Floor",
    caption: "Your secret talent was perfected early: clicking pens, repeating what I said, and breaking my Lego sets with perfect timing.",
    details: "There was a phase where your entire mission in life was to bug me while I was trying to play video games or read. You would sit exactly two inches from me, breathing loudly. Classic."
  },
  {
    num: "03",
    title: "Partner in Crime",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
    date: "December 2014",
    location: "Grandma's Kitchen",
    caption: "Who stole the chocolate cookies? Sibling alliance protocol was simple: deny everything, blame the dog.",
    details: "We developed a silent sign language to coordinate sneaking snacks out of the pantry. We had the dog blamed for so many missing pastries it's a wonder they didn't put him on a diet."
  },
  {
    num: "04",
    title: "Our First Big Fight",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&auto=format&fit=crop",
    date: "April 2016",
    location: "Backyard Garden",
    caption: "The legendary Battle of the Garden Hose. We didn't speak for two days over who gets to water the plants first.",
    details: "It seems hilarious now, but back then it was war. I soaked your entire bedroom window, you threw a plastic bucket at me. We were both crying but absolutely refused to back down."
  },
  {
    num: "05",
    title: "The Family Chaos",
    image: "https://images.unsplash.com/photo-1543807535-eceef0bc6599?q=80&w=600&auto=format&fit=crop",
    date: "October 2018",
    location: "Annual Reunion Trip",
    caption: "Surviving the extended family road trip together. Shared eye rolls are the glue of sibling bonds.",
    details: "Six hours in the backseat of a loaded SUV listening to Uncle Jack's political views. Without you there to exchange glances of utter dread with, I wouldn't have survived."
  },
  {
    num: "06",
    title: "The Shared Laughs",
    image: "https://images.unsplash.com/photo-1516624683217-bf02fc6b6b7c?q=80&w=600&auto=format&fit=crop",
    date: "March 2021",
    location: "Midnight Drive",
    caption: "Laughing until our stomachs hurt over an inside joke that makes absolutely zero sense to anyone else.",
    details: "We were listening to some terrible 90s pop song in the driveway and started mimicking the singer. We laughed for 30 minutes straight. Mom thought we had completely lost our minds."
  },
  {
    num: "07",
    title: "The Big Move",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop",
    date: "September 2024",
    location: "College Dorm",
    caption: "Watching you load your life into cardboard boxes. Suddenly the house was very quiet.",
    details: "Packing up your room made it hit home that we were actually growing up. I missed the noise, the clutter, and even the annoying habits. The house felt empty without you."
  },
  {
    num: "21",
    title: "YOU",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop",
    date: "August 27, 2026",
    location: "Here & Now",
    caption: "Happy 21st Birthday, Sis. You've grown into an incredible person, and I'm lucky to have shared this story with you.",
    details: "Here you are at 21. Stronger, wiser, and still the same kid who stole my Legos. Keep conquering the world. I'll always have your back."
  }
];

export default function Chapters() {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <section className="chapters-section" style={styles.section} id="chapters">
      <div style={styles.header}>
        <span style={styles.eyebrow}>EXHIBITION SECTION I</span>
        <h2 className="serif-heading" style={styles.title}>21 Chapters of Us</h2>
        <p style={styles.introText}>
          A curated selection of defining themes, fights, trips, and memories from our shared lifetime.
        </p>
      </div>

      <div style={styles.grid}>
        {CHAPTERS_DATA.map((ch, idx) => (
          <div 
            key={idx} 
            className="chapter-card" 
            style={styles.card}
            onClick={() => setActiveModal(ch)}
          >
            <div style={styles.cardImageWrapper}>
              <img src={ch.image} alt={ch.title} style={styles.cardImage} />
              <div style={styles.cardOverlay} />
              <span style={styles.chapterNum}>{ch.num}</span>
            </div>
            <div style={styles.cardContent}>
              <h3 className="serif-heading" style={styles.cardTitle}>{ch.title}</h3>
              <p style={styles.cardCaption}>{ch.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {activeModal && (
        <div style={styles.modalOverlay} onClick={() => setActiveModal(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setActiveModal(null)}>
              <X size={20} />
            </button>
            <div style={styles.modalLayout}>
              <div style={styles.modalMedia}>
                <img src={activeModal.image} alt={activeModal.title} style={styles.modalImage} />
              </div>
              <div style={styles.modalInfo}>
                <span style={styles.modalLabel}>CHAPTER {activeModal.num}</span>
                <h2 className="serif-heading" style={styles.modalTitle}>{activeModal.title}</h2>
                
                <div style={styles.metaRow}>
                  <div style={styles.metaItem}>
                    <Calendar size={14} style={{ color: 'var(--color-muted-gold)' }} />
                    <span>{activeModal.date}</span>
                  </div>
                  <div style={styles.metaItem}>
                    <MapPin size={14} style={{ color: 'var(--color-muted-gold)' }} />
                    <span>{activeModal.location}</span>
                  </div>
                </div>

                <p style={styles.modalCaption}>{activeModal.caption}</p>
                <div style={styles.divider} />
                <p style={styles.modalDetails}>{activeModal.details}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const styles = {
  section: {
    padding: '120px 24px',
    maxWidth: '1200px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 5,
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
    lineHeight: '1.6',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '32px',
  },
  card: {
    backgroundColor: '#121212',
    border: '1px solid rgba(245, 240, 232, 0.05)',
    borderRadius: '4px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    display: 'flex',
    flexDirection: 'column',
  },
  cardImageWrapper: {
    position: 'relative',
    paddingBottom: '120%', // tall aspect ratio
    overflow: 'hidden',
  },
  cardImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    filter: 'grayscale(30%) brightness(85%)',
    transition: 'transform 0.8s ease',
  },
  cardOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to top, rgba(18, 18, 18, 0.95) 10%, transparent 80%)',
  },
  chapterNum: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    fontFamily: 'var(--font-serif)',
    fontSize: '32px',
    color: 'var(--color-muted-gold)',
    lineHeight: 1,
  },
  cardContent: {
    padding: '24px',
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: '#121212',
  },
  cardTitle: {
    fontSize: '22px',
    color: 'var(--color-warm-ivory)',
    marginBottom: '8px',
  },
  cardCaption: {
    fontSize: '13px',
    color: 'var(--color-dusty-rose)',
    lineHeight: '1.5',
    fontWeight: '300',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(5, 5, 5, 0.95)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    padding: '20px',
  },
  modalContent: {
    backgroundColor: '#0c0c0c',
    border: '1px solid rgba(245, 240, 232, 0.1)',
    maxWidth: '900px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    borderRadius: '8px',
    position: 'relative',
    padding: '40px',
    animation: 'modalReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  },
  closeBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'none',
    border: 'none',
    color: 'var(--color-warm-ivory)',
    cursor: 'pointer',
    opacity: 0.6,
    transition: 'opacity 0.3s ease',
  },
  modalLayout: {
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap',
  },
  modalMedia: {
    flex: '1 1 350px',
    maxHeight: '500px',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  modalImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  modalInfo: {
    flex: '1.2 1 350px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  modalLabel: {
    fontSize: '10px',
    letterSpacing: '3px',
    color: 'var(--color-muted-gold)',
    fontWeight: '600',
    marginBottom: '8px',
    display: 'block',
  },
  modalTitle: {
    fontSize: '44px',
    color: 'var(--color-warm-ivory)',
    marginBottom: '16px',
    lineHeight: '1.1',
  },
  metaRow: {
    display: 'flex',
    gap: '24px',
    marginBottom: '24px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    color: 'rgba(245, 240, 232, 0.6)',
  },
  modalCaption: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: 'var(--color-warm-ivory)',
    fontStyle: 'italic',
    marginBottom: '20px',
    fontWeight: '300',
  },
  divider: {
    height: '1px',
    backgroundColor: 'rgba(245, 240, 232, 0.1)',
    marginBottom: '20px',
  },
  modalDetails: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: 'var(--color-dusty-rose)',
    fontWeight: '300',
  }
};
