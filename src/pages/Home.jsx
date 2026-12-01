import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Quote } from 'lucide-react'
import Helmet from '../components/Helmet'

const FAQS = [
  {
    q: 'What is TuS Cricket?',
    a: 'We are the cricket department of TuS 1860 Pfarrkirchen e.V., a multi-sport club with a long history in the town. We train all year and play league cricket in the Verbandsliga T20.',
  },
  {
    q: 'How do I join the club?',
    a: 'Fill in the form on the Join Us page and we will get back to you with the next session. Your first session is free, so you can try it before you commit.',
  },
  {
    q: 'Do I need to have played before?',
    a: 'No. Beginners and students are welcome. Come to a free session and see how it feels.',
  },
  {
    q: 'When and where is training?',
    a: 'Winter training is indoors on Saturdays from 12:00 to 16:00 and Sundays from 10:00 to 15:00. Our home ground is at Peter-Adam-Straße 52, 84347 Pfarrkirchen.',
  },
]

export const Home = () => (
  <div className="hm">
    <Helmet>
      <title>TuS Cricket | Cricket Club in Pfarrkirchen</title>
      <meta name="description" content="Official cricket department of TuS 1860 Pfarrkirchen e.V. Indoor winter training and Verbandsliga T20 in summer. Beginners and students welcome, first session free." />
      <link rel="canonical" href="https://tus-cricket-pfarrkirchen.de/" />
      <meta property="og:title" content="TuS Cricket Pfarrkirchen | Cricket Club in Pfarrkirchen" />
      <meta property="og:description" content="Official cricket department of TuS 1860 Pfarrkirchen e.V. Indoor winter training and Verbandsliga T20 in summer." />
      <meta property="og:image" content="https://tus-cricket-pfarrkirchen.de/logo.png" />
      <meta property="og:url" content="https://tus-cricket-pfarrkirchen.de/" />
      <meta property="og:type" content="website" />
    </Helmet>

    {/* Hero */}
    <section className="hm-hero">
      {/* Photo: Sefton Marks on Unsplash (free Unsplash License, no credit required). Not our club, so keep the alt text neutral. */}
      <img className="hm-hero__img" src="/hero-bg.jpg" alt="A cricket match on a grass ground" />
      <div className="hm-hero__main">
        <h1 className="hm-hero__wordmark">TuS Cricket</h1>
        <p className="hm-hero__lead">
          League cricket and weekend training in Pfarrkirchen. Part of TuS 1860
          Pfarrkirchen e.V. — beginners and students welcome.
        </p>
        <Link to="/join" className="hm-btn hm-btn--light" data-umami-event="Book session: home hero">
          Book your free session <ArrowUpRight size={16} />
        </Link>
      </div>
      <ul className="hm-hero__chips">
        <li>Verbandsliga T20</li>
        <li>Indoor winter nets</li>
        <li>First session free</li>
      </ul>
    </section>

    {/* Mission */}
    <section className="hm-mission">
      <p className="hm-statement">
        At <b>TuS Cricket</b> we believe cricket is more than <b>a sport</b>. It&rsquo;s a weekend
        of <b>practice</b>, teamwork and friendship — and a club that <b>welcomes</b> players
        of every level.
      </p>
      <div className="hm-divider" aria-hidden="true"><img src="/logo.png" alt="" /></div>
      <p className="hm-statement hm-statement--small">
        Indoor nets all winter, the <b>Verbandsliga T20</b> all summer, and <b>your first session is free.</b>
      </p>
    </section>

    {/* Club overview */}
    <section className="hm-section">
      <div className="hm-head">
        <h2 className="hm-h2">Your Home Of<br />Cricket In Pfarrkirchen</h2>
        <Link to="/join" className="hm-btn hm-btn--dark" data-umami-event="Book session: home mission">Join now</Link>
      </div>
      <div className="hm-overview">
        <figure className="hm-overview__feature">
          <img src="/team/team-lineup.jpg" alt="The TuS Cricket squad in club kit" />
          <figcaption>
            <strong>Part of TuS 1860 e.V. Pfarrkirchen</strong>
            One of the town&rsquo;s oldest sports clubs, now with its own cricket department.
          </figcaption>
        </figure>
        <div className="hm-stat">
          <span className="hm-stat__num">1860</span>
          <span>The year TuS Pfarrkirchen was founded. Cricket wears the same badge.</span>
        </div>
        <div className="hm-stat">
          <span className="hm-stat__num">T20</span>
          <span>Verbandsliga cricket every summer, with home games in Pfarrkirchen.</span>
        </div>
      </div>
    </section>

    {/* Training */}
    <section className="hm-section">
      <h2 className="hm-h2 hm-center">Choose How You Start<br />Your Cricket Season</h2>
      <div className="hm-plans">
        <article className="hm-plan">
          <span className="hm-tag">Indoor · Winter</span>
          <div>
            <h3>Winter Training</h3>
            <p>Weekend net sessions to build your technique, whatever your level.</p>
          </div>
          <Link to="/join" className="hm-btn hm-btn--dark" data-umami-event="Book session: winter plan">Sat 12–16 · Sun 10–15 <ArrowUpRight size={16} /></Link>
        </article>
        <article className="hm-plan hm-plan--navy">
          <span className="hm-tag">Outdoor · Summer</span>
          <div>
            <h3>Verbandsliga T20</h3>
            <p>Represent TuS 1860 e.V. in league matches across the summer season.</p>
          </div>
          <Link to="/join" className="hm-btn hm-btn--light" data-umami-event="Book session: summer plan">First session free <ArrowUpRight size={16} /></Link>
        </article>
      </div>
    </section>

    {/* Club */}
    <section className="hm-section">
      <h2 className="hm-h2">What The Club Stands For</h2>
      <div className="hm-story">
        <img src="/team/team-dinner-portrait.jpg" alt="TuS Cricket players at a team dinner" />
        <blockquote>
          <Quote size={36} strokeWidth={2.5} aria-hidden="true" />
          <p>
            TuS 1860 e.V. Pfarrkirchen is a historic multi-sport club rooted in the local community.
            As one of its departments we keep its values — discipline, respect and teamwork — while
            building a competitive cricket culture in Pfarrkirchen.
          </p>
          <footer><b>TuS 1860 e.V. Pfarrkirchen</b> Est. 1860</footer>
        </blockquote>
      </div>
    </section>

    {/* FAQ */}
    <section className="hm-section">
      <div className="hm-head">
        <h2 className="hm-h2">Everything You Need To<br />Know About TuS Cricket</h2>
        <Link to="/contact" className="hm-btn hm-btn--dark">Contact us <ArrowUpRight size={16} /></Link>
      </div>
      <div className="hm-faq">
        <div className="hm-faq__card">
          <strong>Still have a question?</strong>
          <a href="mailto:tuscricket@gmail.com">tuscricket@gmail.com</a>
          <a href="https://www.instagram.com/pfarrkirchen_cricket/" target="_blank" rel="noopener noreferrer">@pfarrkirchen_cricket</a>
        </div>
        <div>
          {FAQS.map((f, i) => (
            <details key={f.q} className="hm-faq__item" open={i === 0}>
              <summary>{f.q}<ChevronDown size={18} aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </div>
)

export default Home
