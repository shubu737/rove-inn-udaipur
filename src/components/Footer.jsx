import { ArrowUpRight, Camera } from 'lucide-react'
import { Link } from 'react-router-dom'

const copyrightYear = new Date().getFullYear()

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-main page-width">
      <div className="footer-brand-block">
        <Link className="brand footer-brand" to="/" aria-label="Rove Inn Udaipur home"><span className="brand-mark">R</span><span className="brand-type"><strong>ROVE INN</strong><small>UDAIPUR · RAJASTHAN</small></span></Link>
        <p>A considered stay in a city that stays with you.</p>
      </div>
      <div className="footer-links"><span className="eyebrow">Explore</span><Link to="/#about">About us</Link><Link to="/#rooms">Rooms & suites</Link><Link to="/#amenities">Amenities</Link><Link to="/#gallery">Gallery</Link></div>
      <div className="footer-links"><span className="eyebrow">Say hello</span><Link to="/#contact">Contact the hotel <ArrowUpRight size={14} /></Link><Link to="/#location">Udaipur, Rajasthan</Link><span className="footer-note">Phone and email to be confirmed</span></div>
      <div className="footer-social"><span className="eyebrow">Follow along</span><span className="social-placeholder"><Camera size={16} /> Social profile to be confirmed</span></div>
    </div>
    <div className="footer-bottom page-width"><span>© {copyrightYear} Rove Inn Udaipur</span><span>Made for a slower kind of stay.</span><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Back to top ↑</a></div>
  </footer>
}