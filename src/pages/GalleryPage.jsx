import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AmbientOrbs from '../components/AmbientOrbs'

import photo1 from '../assets/galery/photo1.jpeg'
import photo2 from '../assets/galery/photo2.jpeg'
import photo3 from '../assets/galery/photo3.jpeg'
import photo4 from '../assets/galery/photo4.jpeg'
import photo5 from '../assets/galery/photo5.jpeg'
import photo6 from '../assets/galery/photo6.jpeg'
import photo7 from '../assets/galery/photo7.jpeg'
import photo8 from '../assets/galery/photo8.jpeg'
import photo9 from '../assets/galery/photo9.jpeg'
import photo10 from '../assets/galery/photo10.jpeg'
import photo11 from '../assets/galery/photo11.jpeg'
import photo12 from '../assets/galery/photo1.jpeg'


const CAPTIONS = [
  "Every picture tells our story 🌸",
  "A moment I want to keep forever",
  "You, always you",
  "This smile — my favourite thing",
  "Time stops when I'm with you",
  "Our little universe",
  "Soft mornings & warm hearts",
  "I'd choose this moment every time",
  "Together is my favourite place",
  "You make everything brighter ✨",
]

const PHOTOS = [
  { id: '1', url: photo1 },
  { id: '2', url: photo2 },
  { id: '3', url: photo3 },
  { id: '4', url: photo4 },
  { id: '5', url: photo5 },
  { id: '6', url: photo6 },
  { id: '7', url: photo12 },
  { id: '8', url: photo8 },
  { id: '9', url: photo9 },
  { id: '10', url: photo7 },
  { id: '11', url: photo11 },
  { id: '12', url: photo10 },

]

function getCaption(i) {
  return CAPTIONS[i % CAPTIONS.length]
}

export default function GalleryPage() {
  const navigate = useNavigate()
  const [lightbox, setLightbox] = useState(null)

  const colCount = 3

  return (
    <div style={styles.page}>
      <AmbientOrbs variant="gallery" />

      <motion.div
        style={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <button style={styles.backBtn} onClick={() => navigate('/welcome')}>← back</button>
        <div style={styles.headerCenter}>
          <p style={styles.headerEyebrow}>Your story</p>
          <h1 style={styles.headerTitle} className="font-display">Moments</h1>
        </div>
        <button style={styles.nextBtn} onClick={() => navigate('/gift')}>gift 🎁</button>
      </motion.div>

      <div style={styles.content}>
        <motion.div
          style={{ ...styles.grid, gridTemplateColumns: `repeat(${colCount}, 1fr)` }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          layout
        >
          {PHOTOS.map((photo, i) => {
            const tall = i % 5 === 0 || i % 7 === 2 || i === 11
            return (
              <motion.div
                key={photo.id}
                style={{ ...styles.photoCard, gridRow: tall ? 'span 2' : 'span 1' }}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                layout
                whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,0,0,0.4)' }}
                onClick={() => setLightbox(photo)}
              >
                <div style={styles.photoInner}>
                  <img
                    src={photo.url}
                    alt=""
                    style={{
                      ...styles.photoImg,
                      height: tall ? 320 : 200,
                    }}
                  />
                  <div style={styles.photoOverlay}>
                    <p style={styles.photoCaption} className="font-display">
                      {getCaption(i)}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          style={styles.ctaWrap}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            style={styles.ctaBtn}
            onClick={() => navigate('/gift')}
            whileHover={{ scale: 1.03, boxShadow: '0 0 28px rgba(212,175,122,0.2)' }}
            whileTap={{ scale: 0.97 }}
          >
            Next — Choose a Gift 🎁
          </motion.button>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            style={styles.lightboxBg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              style={styles.lightboxContent}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
            >
              <img src={lightbox.url} alt="" style={styles.lightboxImg} />
              <button style={styles.lightboxClose} onClick={() => setLightbox(null)}>×</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(160deg, #0A0F1E 0%, #0F1628 60%, #120A1E 100%)',
    position: 'relative',
    paddingBottom: '4rem',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.5rem 2rem',
    position: 'sticky',
    top: 0,
    background: 'rgba(10,15,30,0.85)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(196,181,232,0.08)',
    zIndex: 10,
  },
  backBtn: {
    background: 'none', border: 'none', color: '#8878A8',
    cursor: 'pointer', fontSize: '0.8rem', letterSpacing: '0.08em', fontFamily: 'Inter',
  },
  headerCenter: { textAlign: 'center' },
  headerEyebrow: {
    fontSize: '0.6rem', letterSpacing: '0.2em',
    color: '#8878A8', textTransform: 'uppercase',
  },
  headerTitle: {
    fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
    fontWeight: 300, color: '#F0EBF8', fontStyle: 'italic',
  },
  nextBtn: {
    background: 'none', border: 'none', color: '#C4B5E8',
    cursor: 'pointer', fontSize: '0.8rem', letterSpacing: '0.06em', fontFamily: 'Inter',
  },
  content: {
    maxWidth: 1000, margin: '0 auto', padding: '2rem 1.5rem',
    position: 'relative', zIndex: 2,
    display: 'flex', flexDirection: 'column', gap: '2rem',
  },
  grid: {
    display: 'grid', gap: '0.75rem', gridAutoRows: '160px',
  },
  photoCard: {
    position: 'relative', borderRadius: 14,
    overflow: 'hidden', cursor: 'pointer',
  },
  photoInner: {
    width: '100%', height: '100%',
    position: 'relative', overflow: 'hidden',
  },
  photoImg: {
    width: '100%', objectFit: 'cover',
    display: 'block', transition: 'transform 0.4s ease',
  },
  photoOverlay: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    background: 'linear-gradient(to top, rgba(10,15,30,0.85) 0%, transparent 100%)',
    padding: '1.5rem 1rem 0.75rem',
    transform: 'translateY(100%)',
    transition: 'transform 0.3s ease',
  },
  photoCaption: {
    color: '#D8CFEF', fontSize: '0.85rem',
    fontStyle: 'italic', fontWeight: 300,
  },
  ctaWrap: { display: 'flex', justifyContent: 'center', paddingTop: '1rem' },
  ctaBtn: {
    padding: '0.9rem 2.5rem',
    background: 'linear-gradient(135deg, rgba(212,175,122,0.15), rgba(196,181,232,0.12))',
    border: '1px solid rgba(212,175,122,0.3)',
    borderRadius: 50, color: '#E8CC9A', fontSize: '0.9rem',
    cursor: 'pointer', letterSpacing: '0.06em', fontFamily: 'Inter',
  },
  lightboxBg: {
    position: 'fixed', inset: 0, background: 'rgba(5,8,18,0.92)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 100, padding: '1.5rem', backdropFilter: 'blur(8px)',
  },
  lightboxContent: { position: 'relative', maxWidth: '90vw', maxHeight: '85vh' },
  lightboxImg: {
    maxWidth: '100%', maxHeight: '85vh', objectFit: 'contain',
    borderRadius: 12, boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
  },
  lightboxClose: {
    position: 'absolute', top: -14, right: -14,
    width: 36, height: 36, borderRadius: '50%',
    background: 'rgba(10,15,30,0.9)',
    border: '1px solid rgba(196,181,232,0.25)',
    color: '#D8CFEF', fontSize: '1.3rem', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
}

const styleTag = document.createElement('style')
styleTag.textContent = `
  .photo-card:hover img { transform: scale(1.04); }
  .photo-card:hover .photo-overlay { transform: translateY(0) !important; }
`
document.head.appendChild(styleTag)