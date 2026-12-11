import { useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import BookingModal from './components/BookingModal.jsx'
import Home from './pages/Home.jsx'
import RoomDetails from './pages/RoomDetails.jsx'
import './site.css'

function SiteLayout() {
  const [booking, setBooking] = useState(null)
  const location = useLocation()
  const openBooking = (details = {}) => setBooking(details)

  return (
    <>
      <Header onBook={() => openBooking()} />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home onBook={openBooking} />} />
          <Route path="/rooms/:roomSlug" element={<RoomDetails onBook={openBooking} />} />
          <Route path="*" element={<main className="not-found"><span className="eyebrow">A quiet little detour</span><h1>We can’t find that page.</h1><a className="text-link" href="/">Return to Rove Inn <span aria-hidden="true">↗</span></a></main>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <BookingModal booking={booking} onClose={() => setBooking(null)} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  )
}
