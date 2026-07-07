import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AmbientOrbs from '../components/AmbientOrbs'

const CORRECT_PIN = ['0', '8', '0', '7'] 

export default function AuthPage({ onSuccess }) {
  const [values, setValues] = useState(['', '', '', ''])
  const [status, setStatus] = useState('idle') 
  const [shake, setShake] = useState(false)
  const refs = [useRef(), useRef(), useRef(), useRef()]
  const navigate = useNavigate()

  useEffect(() => {
    refs[0].current?.focus()
  }, [])

  function handleChange(i, val) {
    const digit = val.replace(/\D/g, '').slice(-1)
    const next = [...values]
    next[i] = digit
    setValues(next)
    setStatus('idle')

    if (digit && i < 3) {
      refs[i + 1].current?.focus()
    }

    const filled = [...next]
    if (filled.every(v => v !== '')) {
      if (filled.join('') === CORRECT_PIN.join('')) {
        setStatus('success')
        onSuccess()
        setTimeout(() => navigate('/welcome'), 800)
      } else {
        setStatus('error')
        setShake(true)
        setTimeout(() => {
          setValues(['', '', '', ''])
          setShake(false)
          refs[0].current?.focus()
        }, 700)
      }
    }
  }

  function handleKeyDown(i, e) {
    if (e.key === 'Backspace' && !values[i] && i > 0) {
      refs[i - 1].current?.focus()
    }
  }

  const labels = ['D', 'D', 'M', 'M']

  return (
    <div style={styles.page}>
      <AmbientOrbs variant="default" />

      <div style={styles.topLine} />

      <motion.div
        style={styles.card}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          style={styles.icon}
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          🌸
        </motion.div>

        <h1 style={styles.title} className="font-display">
          For You, Mi Amor ❤️
        </h1>
        <p style={styles.subtitle}>
          Enter your special date to unlock this space
        </p>

        <div style={styles.hint}>
          <span style={styles.hintLabel}>D</span>
          <span style={styles.hintLabel}>D</span>
          <span style={styles.hintDivider}>·</span>
          <span style={styles.hintLabel}>M</span>
          <span style={styles.hintLabel}>M</span>
        </div>

        <motion.div
          style={styles.inputRow}
          animate={shake ? { x: [-8, 8, -6, 6, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          {values.map((v, i) => (
            <React.Fragment key={i}>
              {i === 2 && <span style={styles.dot}>·</span>}
              <div style={styles.inputWrap}>
                <span style={styles.inputLabel}>{labels[i]}</span>
                <input
                  ref={refs[i]}
                  type="tel"
                  inputMode="numeric"
                  maxLength={1}
                  value={v}
                  onChange={e => handleChange(i, e.target.value)}
                  onKeyDown={e => handleKeyDown(i, e)}
                  style={{
                    ...styles.input,
                    borderColor:
                      status === 'error' ? '#E8B4C4'
                      : status === 'success' ? '#D4AF7A'
                      : v ? '#C4B5E8'
                      : 'rgba(196,181,232,0.25)',
                    background:
                      status === 'success' ? 'rgba(212,175,122,0.12)'
                      : v ? 'rgba(196,181,232,0.08)' : 'rgba(255,255,255,0.03)',
                  }}
                />
              </div>
            </React.Fragment>
          ))}
        </motion.div>

        <AnimatePresence>
          {status === 'error' && (
            <motion.p
              key="err"
              style={styles.errorMsg}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              That's not quite right — try again 🥺
            </motion.p>
          )}
          {status === 'success' && (
            <motion.p
              key="ok"
              style={styles.successMsg}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Welcome, my love ✨
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      <p style={styles.footer} className="font-display">
        Made with love, just for you
      </p>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    background: 'linear-gradient(160deg, #0A0F1E 0%, #0F1628 60%, #120A1E 100%)',
    padding: '2rem',
  },
  topLine: {
    position: 'fixed',
    top: 0, left: 0, right: 0,
    height: 2,
    background: 'linear-gradient(90deg, transparent, #C4B5E8, #D4AF7A, #E8B4C4, transparent)',
    opacity: 0.6,
    zIndex: 10,
  },
  card: {
    position: 'relative',
    zIndex: 2,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '1.25rem',
    maxWidth: 380,
    width: '100%',
    padding: '3rem 2.5rem',
    background: 'rgba(196,181,232,0.04)',
    border: '1px solid rgba(196,181,232,0.12)',
    borderRadius: 24,
    backdropFilter: 'blur(12px)',
  },
  icon: {
    fontSize: 44,
    lineHeight: 1,
    marginBottom: 4,
  },
  title: {
    fontSize: 'clamp(1.8rem, 5vw, 2.6rem)',
    fontWeight: 300,
    letterSpacing: '0.02em',
    color: '#F0EBF8',
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: '0.85rem',
    color: '#8878A8',
    letterSpacing: '0.06em',
    fontWeight: 300,
  },
  hint: {
    display: 'flex',
    gap: '0.35rem',
    alignItems: 'center',
    marginBottom: '0.25rem',
  },
  hintLabel: {
    fontSize: '0.65rem',
    letterSpacing: '0.14em',
    color: '#C4B5E8',
    fontFamily: 'Inter',
    opacity: 0.7,
  },
  hintDivider: {
    color: '#D4AF7A',
    margin: '0 0.25rem',
    opacity: 0.5,
  },
  inputRow: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    color: '#D4AF7A',
    fontSize: '1.5rem',
    opacity: 0.5,
    margin: '0 0.25rem',
  },
  inputWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
  },
  inputLabel: {
    fontSize: '0.6rem',
    letterSpacing: '0.12em',
    color: '#8878A8',
  },
  input: {
    width: 56,
    height: 64,
    textAlign: 'center',
    fontSize: '1.6rem',
    fontFamily: 'Cormorant Garamond, serif',
    fontWeight: 500,
    color: '#F0EBF8',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(196,181,232,0.25)',
    borderRadius: 12,
    outline: 'none',
    caretColor: '#C4B5E8',
    transition: 'border-color 0.2s, background 0.2s',
    cursor: 'text',
  },
  errorMsg: {
    fontSize: '0.8rem',
    color: '#E8B4C4',
    letterSpacing: '0.04em',
    marginTop: 4,
  },
  successMsg: {
    fontSize: '0.85rem',
    color: '#D4AF7A',
    letterSpacing: '0.06em',
    marginTop: 4,
  },
  footer: {
    position: 'fixed',
    bottom: '1.5rem',
    fontSize: '0.75rem',
    color: '#8878A8',
    letterSpacing: '0.08em',
    fontStyle: 'italic',
    zIndex: 2,
  },
}