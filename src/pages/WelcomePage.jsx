import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AmbientOrbs from '../components/AmbientOrbs'

const LETTER_LINES = [
  "Happy Birthday!!!",
  "✦",
  "Today the world is a little brighter",
  "because you exist in it.",
  "Your laughter, your warmth, your light —",
  "they are my favourite things.",
  "",
  "I hope this day is filled with love, laughter, and all the things that make you happiest.",
  "Your wishes, your dreams, and your heart's desires — may they all come true.",
  "And wisdom, courage, and strength to face the year ahead.",
  "",
  "May this year bring you joy, love, and endless adventures.",
  "God bless you always, Dear",
]

export default function WelcomePage() {
  const navigate = useNavigate()
  const [visibleLines, setVisibleLines] = useState(0)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      i++
      setVisibleLines(i)
      if (i >= LETTER_LINES.length) {
        clearInterval(interval)
        setTimeout(() => setShowButton(true), 600)
      }
    }, 320)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={styles.page}>
      <AmbientOrbs variant="default" />

      <div style={{ ...styles.corner, top: 28, left: 28 }}>✦</div>
      <div style={{ ...styles.corner, top: 28, right: 28 }}>✦</div>
      <div style={{ ...styles.corner, bottom: 28, left: 28 }}>✦</div>
      <div style={{ ...styles.corner, bottom: 28, right: 28 }}>✦</div>

      <motion.div
        style={styles.container}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          style={styles.nameWrap}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p style={styles.forLabel}>A letter to</p>
          <h1 style={styles.name} className="font-display">
            Inggrid Felicia
          </h1>
          <div style={styles.nameLine} />
        </motion.div>

        <div style={styles.letter}>
          {LETTER_LINES.slice(0, visibleLines).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={
                i === 0 ? styles.letterTitle
                : line === '✦' ? styles.divider
                : line === '' ? styles.spacer
                : styles.letterLine
              }
            >
              {line || '\u00A0'}
            </motion.div>
          ))}
        </div>

        {showButton && (
          <motion.div
            style={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p style={styles.cta}>
              Now let me take you somewhere special —
            </p>
            <div style={styles.btnRow}>
              <motion.button
                style={styles.btnPrimary}
                onClick={() => navigate('/gallery')}
                whileHover={{ scale: 1.03, boxShadow: '0 0 24px rgba(196,181,232,0.25)' }}
                whileTap={{ scale: 0.97 }}
              >
                See Your Moments 📷
              </motion.button>
              <motion.button
                style={styles.btnSecondary}
                onClick={() => navigate('/gift')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Skip to Gift 🎁
              </motion.button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    background: 'linear-gradient(160deg, #0A0F1E 0%, #0F1628 50%, #120A1E 100%)',
    padding: '3rem 1.5rem',
    overflow: 'hidden',
  },
  corner: {
    position: 'fixed',
    color: '#D4AF7A',
    opacity: 0.3,
    fontSize: '1rem',
    fontWeight: 300,
    zIndex: 2,
  },
  container: {
    position: 'relative',
    zIndex: 2,
    maxWidth: 560,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  nameWrap: {
    textAlign: 'center',
  },
  forLabel: {
    fontSize: '0.7rem',
    letterSpacing: '0.2em',
    color: '#8878A8',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
  },
  name: {
    fontSize: 'clamp(2.2rem, 7vw, 3.6rem)',
    fontWeight: 300,
    letterSpacing: '0.04em',
    color: '#F0EBF8',
    lineHeight: 1.1,
    fontStyle: 'italic',
  },
  nameLine: {
    margin: '1rem auto 0',
    width: 80,
    height: 1,
    background: 'linear-gradient(90deg, transparent, #D4AF7A, transparent)',
  },
  letter: {
    background: 'rgba(196,181,232,0.03)',
    border: '1px solid rgba(196,181,232,0.08)',
    borderRadius: 16,
    padding: '2rem 2.5rem',
    backdropFilter: 'blur(8px)',
    minHeight: 200,
  },
  letterTitle: {
    fontFamily: 'Cormorant Garamond, serif',
    fontSize: 'clamp(1rem, 3vw, 1.25rem)',
    color: '#C4B5E8',
    fontWeight: 500,
    marginBottom: '0.75rem',
    fontStyle: 'italic',
  },
  letterLine: {
    fontFamily: 'Cormorant Garamond, serif',
    fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
    color: '#D8CFEF',
    lineHeight: 1.9,
    fontWeight: 300,
  },
  divider: {
    textAlign: 'center',
    color: '#D4AF7A',
    fontSize: '0.9rem',
    opacity: 0.5,
    margin: '0.5rem 0',
  },
  spacer: {
    height: '0.75rem',
  },
  actions: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    alignItems: 'center',
  },
  cta: {
    fontFamily: 'Cormorant Garamond, serif',
    fontSize: '1.05rem',
    color: '#8878A8',
    fontStyle: 'italic',
  },
  btnRow: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  btnPrimary: {
    padding: '0.8rem 2rem',
    background: 'linear-gradient(135deg, rgba(196,181,232,0.15), rgba(212,175,122,0.12))',
    border: '1px solid rgba(196,181,232,0.3)',
    borderRadius: 50,
    color: '#F0EBF8',
    fontSize: '0.9rem',
    cursor: 'pointer',
    backdropFilter: 'blur(8px)',
    letterSpacing: '0.04em',
    transition: 'all 0.2s',
    fontFamily: 'Inter',
  },
  btnSecondary: {
    padding: '0.8rem 1.6rem',
    background: 'transparent',
    border: '1px solid rgba(196,181,232,0.15)',
    borderRadius: 50,
    color: '#8878A8',
    fontSize: '0.85rem',
    cursor: 'pointer',
    letterSpacing: '0.04em',
    fontFamily: 'Inter',
  },
}