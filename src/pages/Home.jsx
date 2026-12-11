import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BedDouble, ChevronLeft, ChevronRight, Clock3, Coffee, HeartHandshake, MapPin, ParkingCircle, ShieldCheck, Sparkles, Wifi, X } from 'lucide-react'
import BookingWidget from '../components/BookingWidget.jsx'
import { amenities, galleryImages, rooms } from '../data/hotel.js'

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

const reasons = [
  { icon: BedDouble, title: 'Room to unwind', text: 'Restful spaces to make your own, with the finer details confirmed by our team.' },
  { icon: HeartHandshake, title: 'A warmer welcome', text: 'A thoughtful stay begins with people who care about the little things.' },
  { icon: MapPin, title: 'Udaipur, at your pace', text: 'A base for finding your own way through the City of Lakes.' },
]

const amenityIcons = [Wifi, Sparkles, ParkingCircle, Coffee, Clock3, ShieldCheck]

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return <motion.div className={`section-heading ${light ? 'heading-light' : ''}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </motion.div>
}

function GalleryLightbox({ activeIndex, setActiveIndex, onClose }) {
  const active = galleryImages[activeIndex]
  const move = (offset) => setActiveIndex((activeIndex + offset + galleryImages.length) % galleryImages.length)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') setActiveIndex((current) => (current + 1) % galleryImages.length)
      if (event.key === 'ArrowLeft') setActiveIndex((current) => (current - 1 + galleryImages.length) % galleryImages.length)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('modal-open')
    }
  }, [activeIndex, onClose, setActiveIndex])

  return <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Hotel image gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <button className="lightbox-close icon-button" type="button" onClick={onClose} aria-label="Close gallery"><X /></button>
    <button className="lightbox-arrow lightbox-prev icon-button" type="button" onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></button>
    <motion.figure key={active.src} initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }}>
      <img src={active.src} alt={active.alt} />
      <figcaption>{active.alt} <span>{String(activeIndex + 1).padStart(2, '0')} / {String(galleryImages.length).padStart(2, '0')}</span></figcaption>
    </motion.figure>
    <button className="lightbox-arrow lightbox-next icon-button" type="button" onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></button>
  </motion.div>
}

export default function Home({ onBook }) {
  const [activeImage, setActiveImage] = useState(null)
  const [contactSent, setContactSent] = useState(false)

  
return <main className="home-page">
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero-photo" src="/Images/Rove%20inn.jpeg" />
      <div className="hero-shade" />
      <div className="hero-content page-width">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } }}>
          <motion.span className="hero-kicker" variants={reveal}><span className="kicker-line" /> A stay to remember in Rajasthan</motion.span>
          <motion.h1 id="hero-title" variants={reveal}>Discover comfort<br />in the heart of <em>Udaipur.</em></motion.h1>
          <motion.p variants={reveal}>A refined stay, thoughtful hospitality, and memorable experiences await you at Rove Inn.</motion.p>
          <motion.div className="hero-actions" variants={reveal}>
            <a className="button button-light" href="#rooms">Explore rooms <ArrowRight size={17} /></a>
            <button className="hero-text-link" type="button" onClick={() => onBook()}>Book your stay <ArrowUpRight size={16} /></button>
          </motion.div>
        </motion.div>
        <motion.div className="hero-caption" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}><span>ROVE INN UDAIPUR</span><span>CITY OF LAKES · RAJASTHAN</span></motion.div>
        <a className="scroll-cue" href="#booking" aria-label="Scroll to booking"><ArrowDown size={16} /><span>Scroll to discover</span></a>
      </div>
      <div className="image-placeholder-note">Temporary hotel imagery · replace with Rove Inn photography</div>
    </section>


    <section id="booking" className="booking-section page-width" aria-label="Search your stay">
      <div className="booking-label"><span className="eyebrow">Make it yours</span><span className="booking-note">A few details, then we’ll take it from here.</span></div>
      <BookingWidget onCheck={onBook} />
    </section>

    <section id="about" className="about-section section-pad page-width">
      <motion.div className="about-image-wrap" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85" alt="A calm, sunlit lounge with thoughtfully arranged furnishings" loading="lazy" />
        <span className="image-index">01 <i /> A PLACE TO PAUSE</span>
        <span className="photo-credit-note">Temporary image</span>
      </motion.div>
      <div className="about-copy">
        <span className="eyebrow">A gentler kind of getaway</span>
        <motion.h2 variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>Your comfortable<br />escape in <em>Udaipur.</em></motion.h2>
        <motion.p variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>Some places invite you to slow down. Rove Inn is imagined as a welcoming pause between the city’s colour and your own quiet corner: thoughtful hospitality, easy comfort, and space to make the journey yours.</motion.p>
        <motion.p className="small-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>Hotel story and service details to be confirmed by the Rove Inn team.</motion.p>
        <Link className="text-link" to="/#about">Discover Rove Inn <ArrowUpRight size={16} /></Link>
      </div>
      <div className="about-seal" aria-hidden="true"><span>STAY A LITTLE</span><b>R</b><span>LONGER</span></div>
    </section>

    <section id="rooms" className="rooms-section section-pad">
      <div className="page-width">
        <div className="rooms-heading-row">
          <SectionHeading eyebrow="Rest, your way" title={<>Rooms for a<br /><em>softer landing.</em></>} copy="Three distinct ways to settle in. Choose a room to see more and send an availability enquiry." />
          <span className="section-side-note">01 — 03<br />ROOMS & SUITES</span>
        </div>
        <div className="rooms-grid">
          {rooms.map((room, index) => <motion.article className="room-card" key={room.slug} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.08 }}>
            <Link to={`/rooms/${room.slug}`} className="room-image-link" aria-label={`View ${room.name} details`}>
              <img src={room.image} alt={`Temporary room photography for ${room.name}`} loading="lazy" />
              <span className="room-image-label">Image placeholder</span>
              <span className="room-image-arrow"><ArrowUpRight size={18} /></span>
            </Link>
            <div className="room-card-copy">
              <span className="room-category">{room.category}</span>
              <h3>{room.name}</h3>
              <p>{room.description}</p>
              <div className="room-card-bottom">
                <Link className="text-link" to={`/rooms/${room.slug}`}>View details <ArrowRight size={15} /></Link>
                <button className="room-book-link" type="button" onClick={() => onBook({ room: room.name })}>Enquire <ArrowUpRight size={15} /></button>
              </div>
            </div>
          </motion.article>)}
        </div>
        <p className="asset-disclaimer">Room photography and exact room specifications are placeholders until client assets and verified details are supplied. Rates are intentionally not shown.</p>
      </div>
    </section>

    <section id="amenities" className="amenities-section section-pad page-width">
      <div className="amenities-intro">
        <span className="eyebrow">The details matter</span>
        <h2>Comfort is in<br /><em>the little things.</em></h2>
        <p>Every stay should feel considered. Confirmed hotel facilities will be listed here once shared by the Rove Inn team.</p>
        <span className="pending-pill"><span /> Amenity details pending confirmation</span>
      </div>
      <div className="amenities-list">
        {amenities.map((item, index) => {
          const Icon = amenityIcons[index]
          return <div className="amenity-row" key={item}><span className="amenity-icon"><Icon size={20} strokeWidth={1.4} /></span><span>{item}</span><small>TO CONFIRM</small></div>
        })}
      </div>
    </section>

    <section className="why-section">
      <div className="why-image">
        <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85" alt="Soft afternoon light across a welcoming living space" loading="lazy" />
        <span className="photo-credit-note">Temporary image</span>
      </div>
      <div className="why-content">
        <span className="eyebrow">A feeling, not a checklist</span>
        <h2>Come for Udaipur.<br /><em>Stay for the feeling.</em></h2>
        <p className="why-lede">Let the city set the pace. We’ll take care of the welcome.</p>
        <div className="reason-list">
          {reasons.map(({ icon: Icon, title, text }, index) => <motion.div className="reason-item" key={title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.1 }}>
            <span className="reason-icon"><Icon size={19} strokeWidth={1.4} /></span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </motion.div>)}
        </div>
      </div>
    </section>

    <section id="gallery" className="gallery-section section-pad page-width">
      <div className="gallery-heading">
        <SectionHeading eyebrow="A glimpse of the stay" title={<>Room for <em>daydreaming.</em></>} copy="A first look at the atmosphere. We look forward to replacing these temporary images with the real Rove Inn gallery." />
        <span className="section-side-note">A VISUAL NOTE<br />IMAGES TO REPLACE</span>
      </div>
      <div className="gallery-grid">
        {galleryImages.map((image, index) => <button className={`gallery-tile gallery-tile-${index + 1}`} type="button" key={image.src} onClick={() => setActiveImage(index)} aria-label={`Open photo: ${image.alt}`}>
          <img src={image.src} alt={image.alt} loading="lazy" />
          <span className="gallery-hover"><span>View image</span><ArrowUpRight size={18} /></span>
        </button>)}
      </div>
      <p className="asset-disclaimer">All gallery images are temporary editorial placeholders and do not depict verified Rove Inn spaces.</p>
    </section>

    <section className="testimonial-section">
      <div className="testimonial-inner page-width">
        <span className="eyebrow">A guestbook, in time</span>
        <div className="quote-mark">“</div>
        <h2>Good stays are remembered<br />in the <em>small things.</em></h2>
        <p>Verified guest testimonials will appear here once provided by the hotel.</p>
        <span className="testimonial-source">GUEST NOTE · PLACEHOLDER</span>
      </div>
    </section>

    <section id="location" className="location-section section-pad page-width">
      <div className="location-copy">
        <span className="eyebrow">Find your way here</span>
        <h2>Meet us in<br /><em>the City of Lakes.</em></h2>
        <p>Rove Inn is in Udaipur, Rajasthan, India. The exact street address and hotel map pin are awaiting confirmation.</p>
        <div className="location-address"><MapPin size={19} /><div><strong>Rove Inn Udaipur</strong><span>Udaipur, Rajasthan, India</span><small>Exact address to be confirmed</small></div></div>
        <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Udaipur%2C%20Rajasthan%2C%20India" target="_blank" rel="noreferrer">Explore Udaipur <ArrowUpRight size={16} /></a>
      </div>
      <div className="map-frame">
        <iframe title="Map of Udaipur, Rajasthan" src="https://maps.google.com/maps?q=Udaipur%2C%20Rajasthan%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <span className="map-caption"><MapPin size={14} /> CITY-LEVEL MAP · HOTEL PIN PENDING</span>
      </div>
    </section>

    <section id="contact" className="contact-section section-pad">
      <div className="contact-inner page-width">
        <div className="contact-copy">
          <span className="eyebrow">We’re here to help</span>
          <h2>Let’s make your<br /><em>stay feel easy.</em></h2>
          <p>For a booking enquiry or a little more information, send us a note. Contact details below are placeholders until confirmed.</p>
          <div className="contact-detail"><span>PHONE / WHATSAPP</span><strong>To be provided by the hotel</strong></div>
          <div className="contact-detail"><span>EMAIL</span><strong>To be provided by the hotel</strong></div>
          <div className="contact-detail"><span>ADDRESS</span><strong>Udaipur, Rajasthan, India</strong></div>
        </div>
        <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setContactSent(true) }}>
          <span className="eyebrow">A quick note</span>
          {contactSent ? <div className="contact-success" role="status"><h3>Thank you for reaching out.</h3><p>This is a demo form; your message has not been sent. A verified hotel email is needed to connect enquiries.</p><button className="text-link" type="button" onClick={() => setContactSent(false)}>Write another note <ArrowRight size={15} /></button></div> : <>
            <label>Your name<input name="contactName" autoComplete="name" placeholder="Name" required minLength="2" /></label>
            <label>Email address<input name="contactEmail" type="email" autoComplete="email" placeholder="Email" required /></label>
            <label>Your message<textarea name="message" placeholder="How can we help?" rows="3" required minLength="8" /></label>
            <button className="button button-dark" type="submit">Prepare enquiry <ArrowRight size={17} /></button>
            <small className="form-disclaimer">Demo form only. No message is sent or stored.</small>
          </>}
        </form>
      </div>
    </section>
    <AnimatePresence>{activeImage !== null && <GalleryLightbox activeIndex={activeImage} setActiveIndex={setActiveImage} onClose={() => setActiveImage(null)} />}</AnimatePresence>
  </main>
}