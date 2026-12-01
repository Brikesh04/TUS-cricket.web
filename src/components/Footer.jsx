import React from 'react'
import { NavLink } from 'react-router-dom'
import { Instagram, Facebook, Mail } from 'lucide-react'
import { openConsentSettings } from '../consent'

const INSTAGRAM = 'https://www.instagram.com/pfarrkirchen_cricket/'
const FACEBOOK = 'https://www.facebook.com/profile.php?id=61572521937073'

export const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <NavLink to="/" className="site-footer__logo">
              <img src="/logo.png" alt="" />
              <span>TuS Cricket</span>
            </NavLink>
            <p>
              The cricket department of TuS 1860 Pfarrkirchen e.V. Indoor nets
              all winter, Verbandsliga T20 all summer.
            </p>
            <div className="site-footer__social">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={16} /></a>
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={16} /></a>
              <a href="mailto:tuscricket@gmail.com" aria-label="Email"><Mail size={16} /></a>
            </div>
          </div>

          <div className="site-footer__cols">
            <div>
              <h4>Club</h4>
              <NavLink to="/">Home</NavLink>
              <NavLink to="/squad">Squad</NavLink>
              <NavLink to="/join">Join us</NavLink>
            </div>
            <div>
              <h4>Training</h4>
              <span>Sat 12:00 – 16:00</span>
              <span>Sun 10:00 – 15:00</span>
              <span>First session free</span>
            </div>
            <div>
              <h4>Visit</h4>
              <NavLink to="/contact">Contact</NavLink>
              <span>Peter-Adam-Straße 52</span>
              <span>84347 Pfarrkirchen</span>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} TuS Cricket Pfarrkirchen. All rights reserved.</span>
          <div>
            <NavLink to="/impressum">Impressum</NavLink>
            <NavLink to="/privacy">Privacy</NavLink>
            <button type="button" className="site-footer__link-btn" onClick={openConsentSettings}>Privacy settings</button>
            <NavLink to="/admin">Admin</NavLink>
          </div>
        </div>
      </div>

      <div className="site-footer__wordmark" aria-hidden="true">TuS Cricket</div>
    </footer>
  )
}

export default Footer
