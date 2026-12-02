import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Helmet from '../components/Helmet'
import PageHero from '../components/PageHero'
import { useConsent } from '../consent'

const MAPS_DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=Peter-Adam-Straße+52,+84347+Pfarrkirchen'
// OpenStreetMap: loads only with consent (banner "Accept", or clicking "Show map").
const LAT = 48.42569, LON = 12.93340
const MAP_EMBED = `https://www.openstreetmap.org/export/embed.html?bbox=${LON - 0.009}%2C${LAT - 0.0038}%2C${LON + 0.009}%2C${LAT + 0.0038}&layer=mapnik&marker=${LAT}%2C${LON}`

const ROWS = [
  { label: 'Email', value: 'tuscricket@gmail.com', href: 'mailto:tuscricket@gmail.com' },
  { label: 'Instagram', value: '@pfarrkirchen_cricket', href: 'https://www.instagram.com/pfarrkirchen_cricket/', external: true },
  { label: 'Facebook', value: 'TuS Cricket Pfarrkirchen', href: 'https://www.facebook.com/profile.php?id=61572521937073', external: true },
  { label: 'Home ground', value: 'Peter-Adam-Straße 52, 84347 Pfarrkirchen', href: MAPS_DIRECTIONS, external: true },
  { label: 'Winter training', value: 'Sat 12:00–16:00 · Sun 10:00–15:00' },
]

export const Contact = () => {
  const [clicked, setClicked] = useState(false)
  const consent = useConsent()
  const showMap = clicked || consent === 'all'

  return (
  <div className="page-contact">
    <Helmet>
      <title>Contact Us | TuS Cricket Pfarrkirchen</title>
      <meta name="description" content="Get in touch with TuS Cricket Pfarrkirchen. Contact us for training inquiries, friendly matches, or sponsorship." />
      <link rel="canonical" href="https://tus-cricket-pfarrkirchen.de/contact" />
    </Helmet>

    <PageHero eyebrow="Peter-Adam-Straße 52, Pfarrkirchen" title="Get In Touch">
      Questions? Friendly matches? We&rsquo;d love to hear from you.
    </PageHero>

    <main className="ct">
      <div className="ct-info">
        <h2 className="hm-h2">Say hello.</h2>
        <p className="ct-lead">Training, a free trial session or a friendly match — reach us whichever way suits you.</p>

        <dl className="ct-list">
          {ROWS.map(({ label, value, href, external }) => (
            <div key={label} className="ct-row">
              <dt>{label}</dt>
              <dd>
                {href ? (
                  <a href={href} data-umami-event={`Contact: ${label}`} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {value} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : value}
              </dd>
            </div>
          ))}
        </dl>

        <Link to="/join" className="hm-btn hm-btn--dark" data-umami-event="Book session: contact">Book a free session <ArrowUpRight size={16} /></Link>
      </div>

      <div className="ct-map">
        {showMap ? (
          <iframe title="Map of Peter-Adam-Straße 52, Pfarrkirchen" src={MAP_EMBED} />
        ) : (
          <div className="ct-map__placeholder">
            <MapPin size={28} aria-hidden="true" />
            <strong>Peter-Adam-Straße 52, Pfarrkirchen</strong>
            <button type="button" className="hm-btn hm-btn--light" data-umami-event="Show map" onClick={() => setClicked(true)}>Show map</button>
            <small>Loads a map from OpenStreetMap, which receives your IP address.</small>
          </div>
        )}
        <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="hm-btn hm-btn--dark ct-map__btn" data-umami-event="Get directions">
          Get directions <ArrowUpRight size={16} />
        </a>
      </div>
    </main>
  </div>
  )
}

export default Contact
