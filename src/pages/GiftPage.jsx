import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AmbientOrbs from '../components/AmbientOrbs'

const gifts = [
  {
    emoji: '🌸',
    name: 'Perfume',
    note: 'so you can carry a beautiful scent wherever you go',
  },
  {
    emoji: '⌚',
    name: 'Watch',
    note: 'a little reminder that every moment with you matters',
  },
  {
    emoji: '👟',
    name: 'Running Shoes',
    note: 'for your walks, runs, and all the journeys ahead',
  },
]

export default function GiftPage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('')

  const toggle = (name) => {
    setSelected(selected === name ? '' : name)
  }

  const sendToWhatsapp = () => {
    const msg = `Hi Jhonatan ❤️\n\nI choose:\n• ${selected}`
    window.open(`https://wa.me/6287762069943?text=${encodeURIComponent(msg)}`)
  }

  return (
    <div style={styles.page}>
      <AmbientOrbs variant="gift" />

      <motion.div
        style={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <button style={styles.backBtn} onClick={() => navigate('/gallery')}>
          ← back
        </button>

        <div style={styles.headerCenter}>
          <p style={styles.eyebrow}>a little something</p>
          <h1 style={styles.title} className="font-display">
            Choose Your Gift
          </h1>
        </div>

        <div style={{ width: 60 }} />
      </motion.div>

      <div style={styles.content}>
        <motion.p
          style={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          if you could only choose one, which would it be? ❤️
        </motion.p>

        <div style={styles.grid}>
          {gifts.map((gift, i) => {
            const isSel = selected === gift.name

            return (
              <motion.div
                key={gift.name}
                style={{
                  ...styles.card,
                  ...(isSel ? styles.cardSelected : {}),
                }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15 + i * 0.1,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
                }}
                whileTap={{ scale: 0.97 }}
                onClick={() => toggle(gift.name)}
              >
                <AnimatePresence>
                  {isSel && (
                    <motion.div
                      style={styles.checkBadge}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 20,
                      }}
                    >
                      ✓
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  style={styles.emoji}
                  animate={
                    isSel
                      ? {
                          rotate: [-4, 4, -2, 0],
                          scale: [1, 1.2, 1.1],
                        }
                      : {}
                  }
                  transition={{ duration: 0.45 }}
                >
                  {gift.emoji}
                </motion.div>

                <p style={styles.giftName} className="font-display">
                  {gift.name}
                </p>

                <p style={styles.giftNote}>{gift.note}</p>
              </motion.div>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {selected && (
            <motion.p
              style={styles.counter}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              {selected} — excellent choice ✨
            </motion.p>
          )}
        </AnimatePresence>

        <motion.div
          style={styles.ctaWrap}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <motion.button
            style={{
              ...styles.cta,
              ...(!selected ? styles.ctaDisabled : {}),
            }}
            disabled={!selected}
            onClick={sendToWhatsapp}
            whileHover={
              selected
                ? {
                    scale: 1.04,
                    boxShadow: '0 0 32px rgba(212,175,122,0.2)',
                  }
                : {}
            }
            whileTap={selected ? { scale: 0.97 } : {}}
          >
            Send to Jhonatan ❤️
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(160deg, #0A0F1E 0%, #0F1628 60%, #120A1E 100%)',
    position: 'relative',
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
  card: {
    position: 'relative',
    borderRadius: 20,
    border: '1px solid rgba(196,181,232,0.12)',
    background: 'rgba(196,181,232,0.04)',
    padding: '2rem 1.25rem 1.5rem',
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    gap: '0.6rem', cursor: 'pointer',
    transition: 'border-color 0.3s, background 0.3s',
    overflow: 'hidden',
  },
  backBtn: {
    background: 'none', border: 'none', color: '#8878A8',
    cursor: 'pointer', fontSize: '0.8rem', letterSpacing: '0.08em', fontFamily: 'Inter',
  },
  headerCenter: { textAlign: 'center' },
  eyebrow: {
    fontSize: '0.6rem', letterSpacing: '0.2em',
    color: '#8878A8', textTransform: 'uppercase',
  },
  title: {
    fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
    fontWeight: 300, color: '#F0EBF8', fontStyle: 'italic',
  },
  content: {
    maxWidth: 600, margin: '0 auto', padding: '2rem 1.5rem 4rem',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem',
    position: 'relative', zIndex: 2,
  },
  subtitle: {
    fontSize: '0.8rem', color: '#8878A8', letterSpacing: '0.06em',
    fontStyle: 'italic',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1rem',
    width: '100%',
  },
  cardSelected: {
  borderColor: 'rgba(212,175,122,0.55)',
  background: 'rgba(212,175,122,0.07)',
},
  cardDisabled: {
    opacity: 0.35, cursor: 'not-allowed',
  },
  checkBadge: {
    position: 'absolute', top: 12, right: 12,
    width: 22, height: 22, borderRadius: '50%',
    background: 'rgba(212,175,122,0.85)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '0.65rem', color: '#120A1E', fontWeight: 700,
  },
  emoji: {
    fontSize: '3rem', lineHeight: 1,
  },
  giftName: {
    fontSize: '1.1rem', fontWeight: 300, fontStyle: 'italic', color: '#D8CFEF',
  },
  giftNote: {
    fontSize: '0.68rem', color: '#8878A8',
    letterSpacing: '0.05em', textAlign: 'center', lineHeight: 1.5,
  },
  counter: {
    fontSize: '0.75rem', color: '#C4B5E8',
    letterSpacing: '0.06em', fontStyle: 'italic',
  },
  counterFull: {
    color: '#E8CC9A',
  },
  ctaWrap: { paddingTop: '0.5rem' },
  cta: {
    padding: '1rem 2.8rem',
    background: 'linear-gradient(135deg, rgba(212,175,122,0.18), rgba(196,181,232,0.14))',
    border: '1px solid rgba(212,175,122,0.35)',
    borderRadius: 50, color: '#E8CC9A',
    fontSize: '0.9rem', cursor: 'pointer',
    letterSpacing: '0.07em', fontFamily: 'Inter',
    transition: 'opacity 0.3s',
  },
  ctaDisabled: {
    opacity: 0.3, cursor: 'not-allowed',
  },
}