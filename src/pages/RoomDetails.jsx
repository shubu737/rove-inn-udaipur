import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { rooms } from '../data/hotel.js'

export default function RoomDetails({ onBook }) {
  const { roomSlug } = useParams()
  const room = rooms.find((item) => item.slug === roomSlug)
  const [imageIndex, setImageIndex] = useState(0)
  if (!room) return <Navigate to="/" replace />

  const photos = [room.image, ...room.gallery.filter((image) => image !== room.image)]
  const moveImage = (offset) => setImageIndex((current) => (current + offset + photos.length) % photos.length)

  return <main className="room-detail-page">
    <div className="room-detail-top page-width"><Link className="back-link" to="/#rooms"><ArrowLeft size={16} /> All rooms</Link><span className="eyebrow">Rove Inn · Rooms & suites</span></div>
    <section className="room-detail-hero page-width">
      <div className="room-detail-image">
        <img src={photos[imageIndex]} alt={`Temporary image ${imageIndex + 1} of ${room.name}`} />
        <span className="room-image-label">Temporary room image</span>
        <div className="room-image-controls"><button className="icon-button" type="button" onClick={() => moveImage(-1)} aria-label="Previous room photo"><ChevronLeft /></button><span>{String(imageIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span><button className="icon-button" type="button" onClick={() => moveImage(1)} aria-label="Next room photo"><ChevronRight /></button></div>
      </div>
      <div className="room-detail-copy">
        <span className="eyebrow">{room.category}</span>
        <h1>{room.name}</h1>
        <p className="room-detail-lede">{room.longDescription}</p>
        <div className="room-specifications"><span className="eyebrow">At a glance</span>{room.details.map((detail) => <div key={detail}><Check size={16} /> {detail}</div>)}</div>
        <p className="room-availability-note">No rates or inventory are displayed; confirm details directly with the hotel team.</p>
        <button className="button button-dark" type="button" onClick={() => onBook({ room: room.name })}>Enquire about this room <ArrowRight size={17} /></button>
      </div>
    </section>
    <section className="room-other page-width">
      <div><span className="eyebrow">Find your kind of stay</span><h2>More room to explore.</h2></div>
      <div className="room-other-links">{rooms.filter((item) => item.slug !== room.slug).map((item) => <Link key={item.slug} to={`/rooms/${item.slug}`}><span>{item.name}</span><ArrowUpRight size={17} /></Link>)}</div>
    </section>
  </main>
}