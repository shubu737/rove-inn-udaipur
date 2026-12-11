import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { rooms } from '../data/hotel.js'

function todayString() {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
}

function tomorrowString(dateString = todayString()) {
  const date = new Date(`${dateString}T12:00:00`)
  date.setDate(date.getDate() + 1)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export default function BookingModal({ booking, onClose }) {
  return <AnimatePresence>{booking && <BookingDialog key={JSON.stringify(booking)} booking={booking} onClose={onClose} />}</AnimatePresence>
}

function BookingDialog({ booking, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState(() => ({ checkIn: booking.checkIn || '', checkOut: booking.checkOut || '', guests: booking.guests || '2', roomCount: booking.roomCount || '1', room: booking.room || '', name: '', email: '', phone: '' }))

  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('modal-open')
    }
  }, [booking, onClose])

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value, ...(name === 'checkIn' && current.checkOut <= value ? { checkOut: tomorrowString(value) } : {}) }))
  }

  function submit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
        <motion.section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.25 }}>
          <button className="modal-close icon-button" type="button" onClick={onClose} aria-label="Close booking enquiry"><X size={19} /></button>
          {!submitted ? <>
            <span className="eyebrow">A note to our team</span>
            <h2 id="booking-title">Let’s plan your stay.</h2>
            <p className="modal-intro">Share a few details and the Rove Inn team can follow up with availability. This enquiry does not confirm a booking.</p>
            <form className="enquiry-form" onSubmit={submit}>
              <label>Check in<input type="date" name="checkIn" min={todayString()} value={form.checkIn} onChange={update} required /></label>
              <label>Check out<input type="date" name="checkOut" min={form.checkIn ? tomorrowString(form.checkIn) : tomorrowString()} value={form.checkOut} onChange={update} required /></label>
              <label>Guests<select name="guests" value={form.guests} onChange={update}>{[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count} {count === 1 ? 'guest' : 'guests'}</option>)}</select></label>
              <label>Rooms<select name="roomCount" value={form.roomCount} onChange={update}>{[1, 2, 3, 4].map((count) => <option key={count} value={count}>{count} {count === 1 ? 'room' : 'rooms'}</option>)}</select></label>
              <label className="form-wide">Room preference<select name="room" value={form.room} onChange={update}><option value="">No preference</option>{rooms.map((room) => <option key={room.slug} value={room.name}>{room.name}</option>)}</select></label>
              <label className="form-wide">Your name<input type="text" name="name" autoComplete="name" value={form.name} onChange={update} placeholder="Full name" required minLength="2" /></label>
              <label>Email address<input type="email" name="email" autoComplete="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
              <label>Phone number<input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={update} placeholder="Include country code" required minLength="7" /></label>
              <button className="button button-dark form-wide" type="submit">Send enquiry <ArrowRight size={17} /></button>
            </form>
            <p className="form-disclaimer">Demo form only. No personal details are transmitted or stored.</p>
          </> : <div className="booking-success" role="status">
            <span className="success-mark">R</span>
            <span className="eyebrow">Enquiry preview complete</span>
            <h2>Thank you, {form.name.split(' ')[0]}.</h2>
            <p>Your stay is not confirmed. This preview has not sent or stored your details; connect a booking service to receive real enquiries.</p>
            <button type="button" className="button button-dark" onClick={onClose}>Close <ArrowRight size={17} /></button>
          </div>}
        </motion.section>
      </motion.div>
    </AnimatePresence>
  )
}