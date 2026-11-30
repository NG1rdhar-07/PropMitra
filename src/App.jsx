import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { LandingPage } from './pages/LandingPage'
import { DemoPage } from './pages/DemoPage'
import { BuyNowModal } from './components/BuyNowModal'
import { DURATION, EASE_OUT } from './motion/tokens'

export default function App() {
  const [buyNowOpen, setBuyNowOpen] = useState(false)
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: DURATION.fast + 0.1, ease: EASE_OUT }}
        >
          <Routes location={location}>
            <Route path="/" element={<LandingPage onOpenBuyNow={() => setBuyNowOpen(true)} />} />
            <Route path="/demo" element={<DemoPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>

      <BuyNowModal isOpen={buyNowOpen} onClose={() => setBuyNowOpen(false)} />
    </MotionConfig>
  )
}
