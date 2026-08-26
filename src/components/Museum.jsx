import React, { useState } from 'react';
import { Play, Calendar, MapPin, X } from 'lucide-react';

const CATEGORIES = ["All", "Childhood", "Family", "Travel", "Chaos", "Best Moments"];

const MUSEUM_ITEMS = [
  {
    category: "Childhood",
    title: "The Sandbox Kingdom",
    date: "10 June 2009",
    location: "Backyard Sandbox",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop",
    desc: "A rare document of when we managed to build a sandcastle together instead of kicking each other's sandcastles down."
  },
  {
    category: "Chaos",
    title: "Cake Face Incident",
    date: "22 August 2012",
    location: "Birthday Party",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=600&auto=format&fit=crop",
    desc: "You blew out the candles and immediately shoved my face into the icing. The absolute horror."
  },
  {
    category: "Travel",
    title: "Lost in the Woods",
    date: "14 July 2018",
    location: "Pine National Park",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600&auto=format&fit=crop",
    desc: "We took a 'shortcut' recommended by me. Two hours later we were running from mosquitoes and debating who gets eaten first."
  },
  {
    category: "Family",
    title: "Matching Sweaters Day",
    date: "25 December 2019",
    location: "Living Room Hearth",
    image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?q=80&w=600&auto=format&fit=crop",
    desc: "Grandma made us wear matching green wool sweaters. Our faces speak a thousand words of mutual suffering."
  },
  {
    category: "Best Moments",
    title: "Sunset Over the Pier",
    date: "05 May 2023",
    location: "Santa Monica Pier",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop",
    desc: "A perfect afternoon of arcade games, cold drinks, and watching the sun set over the horizon. No fights, just peace."
  },
  {
    category: "Chaos",
    title: "The Unfinished Painting",
    date: "18 January 2025",
    location: "Home Studio",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=600&auto=format&fit=crop",
    desc: "We tried a DIY paint night. I got blue paint on your shirt, you threw yellow water at me. The canvas remains half blank."
  }
];

export default function Museum() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filteredItems = filter === "All" 
    ? MUSEUM_ITEMS 
    : MUSEUM_ITEMS.filter(item => item.category === filter);

  return (
    <section className="museum-section" style={styles.section} id="museum">
      <div style={styles.header}>
        <span style={styles.eyebrow}>EXHIBITION SECTION II</span>
        <h2 className="serif-heading" style={styles.title}>Memory Museum</h2>
        <p style={styles.introText}>
          A virtual gallery of key timestamps. Click on any frame to read the back-story.
        </p>

        {/* Filter Controls */}
        <div style={styles.filterBar}>
          {CATEGORIES.map((cat, idx) => (
            <button 
              key={idx} 
              style={{
                ...styles.filterBtn,
                color: filter === cat ? 'var(--color-muted-gold)' : 'rgba(245, 240, 232, 0.5)',
                borderBottom: filter === cat ? '2px solid var(--color-muted-gold)' : '2px solid transparent'
              }}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Museum Masonry Gallery */}
      <div style={styles.galleryGrid}>
        {filteredItems.map((item, idx) => (
          <div 
            key={idx} 
            className="gallery-item"
            style={styles.galleryCard}
            onClick={() => setLightbox(item)}
          >
            <div style={styles.imageBox}>
              <img src={item.image} alt={item.title} style={styles.img} />
              <div style={styles.imageOverlay}>
                <span style={styles.itemCategory}>{item.category}</span>
                <h3 className="serif-heading" style={styles.itemTitle}>{item.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div style={styles.lightboxOverlay} onClick={() => setLightbox(null)}>
          <div style={styles.lightboxContent} onClick={e => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setLightbox(null)}>
              <X size={24} />
            </button>
            <div style={styles.lightboxLayout}>
              <div style={styles.lightboxImgContainer}>
                <img src={lightbox.image} alt={lightbox.title} style={styles.lightboxImg} />
              </div>
              <div style={styles.lightboxDetails}>
                <span style={styles.lightboxTag}>{lightbox.category}</span>
                <h2 className="serif-heading" style={styles.lightboxTitle}>{lightbox.title}</h2>
                <div style={styles.metaRow}>
                  <div style={styles.metaItem}>
                    <Calendar size={14} style={{ color: 'var(--color-muted-gold)' }} />
                    <span>{lightbox.date}</span>
                  </div>
                  <div style={styles.metaItem}>
                    <MapPin size={14} style={{ color: 'var(--color-muted-gold)' }} />
                    <span>{lightbox.location}</span>
                  </div>
                </div>
                <p style={styles.lightboxDesc}>{lightbox.desc}</p>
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
    zIndex: 5,
    position: 'relative',
  },
  header: {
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
  title: {
    fontSize: 'clamp(36px, 5vw, 64px)',
    color: 'var(--color-warm-ivory)',
    marginBottom: '20px',
  },
  introText: {
    fontSize: '16px',
    color: 'var(--color-dusty-rose)',
    maxWidth: '600px',
    margin: '0 auto 40px auto',
    fontWeight: '300',
  },
  filterBar: {
    display: 'flex',
    justifyContent: 'center',
    gap: '24px',
    flexWrap: 'wrap',
    borderBottom: '1px solid rgba(245, 240, 232, 0.1)',
    paddingBottom: '12px',
  },
  filterBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '14px',
    letterSpacing: '1px',
    cursor: 'pointer',
    padding: '8px 12px',
    transition: 'all 0.3s ease',
  },
  galleryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px',
  },
  galleryCard: {
    position: 'relative',
    backgroundColor: '#121212',
    borderRadius: '4px',
    overflow: 'hidden',
    cursor: 'pointer',
    border: '1px solid rgba(245, 240, 232, 0.03)',
    transition: 'transform 0.4s ease, box-shadow 0.4s ease',
  },
  imageBox: {
    position: 'relative',
    paddingBottom: '75%', // 4:3 Aspect
    overflow: 'hidden',
  },
  img: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    filter: 'grayscale(50%) brightness(85%)',
    transition: 'transform 0.6s ease, filter 0.6s ease',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    padding: '24px',
    background: 'linear-gradient(to top, rgba(10,10,10,0.9), transparent)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
  },
  itemCategory: {
    fontSize: '9px',
    letterSpacing: '2px',
    color: 'var(--color-muted-gold)',
    fontWeight: '600',
    marginBottom: '4px',
  },
  itemTitle: {
    fontSize: '20px',
    color: 'var(--color-warm-ivory)',
  },
  lightboxOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(5, 5, 5, 0.98)',
    backdropFilter: 'blur(15px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10000,
    padding: '20px',
  },
  lightboxContent: {
    backgroundColor: '#0a0a0a',
    border: '1px solid rgba(245, 240, 232, 0.08)',
    maxWidth: '1000px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative',
    borderRadius: '8px',
    padding: '32px',
  },
  closeBtn: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'none',
    border: 'none',
    color: 'var(--color-warm-ivory)',
    cursor: 'pointer',
    opacity: 0.6,
  },
  lightboxLayout: {
    display: 'flex',
    gap: '32px',
    flexWrap: 'wrap',
  },
  lightboxImgContainer: {
    flex: '1 1 450px',
    maxHeight: '550px',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  lightboxImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  lightboxDetails: {
    flex: '1 1 350px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  lightboxTag: {
    fontSize: '10px',
    color: 'var(--color-muted-gold)',
    letterSpacing: '3px',
    fontWeight: '600',
    marginBottom: '12px',
    display: 'block',
  },
  lightboxTitle: {
    fontSize: '40px',
    color: 'var(--color-warm-ivory)',
    marginBottom: '16px',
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
  lightboxDesc: {
    fontSize: '16px',
    lineHeight: '1.7',
    color: 'var(--color-warm-ivory)',
    fontStyle: 'italic',
    fontWeight: '300',
  }
};
