import { useState } from 'react'
import { ArrowRight, CalendarDays, Users, BedDouble } from 'lucide-react'

function localDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function tomorrow() {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return localDate(date)
}

function nextDay(value) {
  const date = new Date(`${value}T12:00:00`)
  date.setDate(date.getDate() + 1)
  return localDate(date)
}

export default function BookingWidget({ onCheck }) {
  const [checkIn, setCheckIn] = useState(tomorrow())
  const [checkOut, setCheckOut] = useState(nextDay(tomorrow()))
  const [guests, setGuests] = useState('2')
  const [roomCount, setRoomCount] = useState('1')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    if (checkOut <= checkIn) {
      setError('Check-out must be after check-in.')
      return
    }
    setError('')
    onCheck({ checkIn, checkOut, guests, roomCount })
  }

  return (
    <form className="booking-widget" onSubmit={submit}>
      <label className="booking-field">
        <span className="field-icon"><CalendarDays size={17} /></span>
        <span className="field-copy"><small>Check in</small><input type="date" aria-label="Check-in date" min={tomorrow()} value={checkIn} onChange={(event) => { setCheckIn(event.target.value); if (checkOut <= event.target.value) setCheckOut(nextDay(event.target.value)); setError('') }} required /></span>
      </label>
      <label className="booking-field">
        <span className="field-icon"><CalendarDays size={17} /></span>
        <span className="field-copy"><small>Check out</small><input type="date" aria-label="Check-out date" min={nextDay(checkIn)} value={checkOut} onChange={(event) => { setCheckOut(event.target.value); setError('') }} required /></span>
      </label>
      <label className="booking-field compact-field">
        <span className="field-icon"><Users size={17} /></span>
        <span className="field-copy"><small>Guests</small><select aria-label="Number of guests" value={guests} onChange={(event) => setGuests(event.target.value)}>{[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count} {count === 1 ? 'guest' : 'guests'}</option>)}</select></span>
      </label>
      <label className="booking-field compact-field">
        <span className="field-icon"><BedDouble size={17} /></span>
        <span className="field-copy"><small>Rooms</small><select aria-label="Number of rooms" value={roomCount} onChange={(event) => setRoomCount(event.target.value)}>{[1, 2, 3, 4].map((count) => <option key={count} value={count}>{count} {count === 1 ? 'room' : 'rooms'}</option>)}</select></span>
      </label>
      <button className="booking-submit" type="submit">Check availability <ArrowRight size={17} /></button>
      {error && <span className="booking-error" role="alert">{error}</span>}
    </form>
  )
}