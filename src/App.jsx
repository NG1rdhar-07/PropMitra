import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LandingPage } from './pages/LandingPage'
import { DemoPage } from './pages/DemoPage'
import { BuyNowModal } from './components/BuyNowModal'

export default function App() {
  const [buyNowOpen, setBuyNowOpen] = useState(false)

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage onOpenBuyNow={() => setBuyNowOpen(true)} />} />
        <Route path="/demo" element={<DemoPage />} />
      </Routes>

      <BuyNowModal isOpen={buyNowOpen} onClose={() => setBuyNowOpen(false)} />
    </>
  )
}
