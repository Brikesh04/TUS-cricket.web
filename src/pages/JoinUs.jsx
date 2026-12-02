import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Helmet from '../components/Helmet'
import { track } from '../analytics'
import PageHero from '../components/PageHero'

const JoinForm = () => {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Local simulation for sandbox/localhost
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      console.log('Localhost detected - Simulating successful Netlify submission')
      setTimeout(() => {
        navigate('/success')
      }, 800)
      return
    }

    // Prepare Netlify form parameters
    const formData = new FormData(e.target)
    const urlSearchParams = new URLSearchParams(formData).toString()

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: urlSearchParams
      })

      if (response.ok) {
        track('Join form sent')
        navigate('/success')
      } else {
        alert(`Something went wrong. (Error ${response.status})`)
        setIsSubmitting(false)
      }
    } catch (err) {
      console.error('Form submission error:', err)
      alert('Submission error. Please check your internet connection.')
      setIsSubmitting(false)
    }
  }

  return (
    <form
      className="jn-form"
      name="join-form"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="join-form" />
      <input type="hidden" name="subject" value="New Player Application via Website" />
      <p hidden>
        <label>Don’t fill this out if you’re human: <input name="bot-field" /></label>
      </p>

      <label className="jn-field">
        <span>Full name</span>
        <input type="text" name="name" required placeholder="John Doe" autoComplete="name" />
      </label>
      <label className="jn-field">
        <span>Email</span>
        <input type="email" name="email" required placeholder="john@example.com" autoComplete="email" />
      </label>
      <label className="jn-field">
        <span>Phone <em>(optional)</em></span>
        <input type="tel" name="phone" placeholder="+49 123 45678" autoComplete="tel" />
      </label>
      <label className="jn-field">
        <span>Preferred role</span>
        <select name="role">
          <option>Batsman</option>
          <option>Bowler (Fast)</option>
          <option>Bowler (Spin)</option>
          <option>All-Rounder</option>
          <option>Wicket Keeper</option>
        </select>
      </label>
      <label className="jn-field">
        <span>Experience</span>
        <select name="experience">
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Pro</option>
        </select>
      </label>
      <label className="jn-field jn-field--wide">
        <span>Anything else? <em>(optional)</em></span>
        <textarea name="message" rows="3" placeholder="Where you've played, when you can train…" />
      </label>

      <label className="jn-check">
        <input type="checkbox" name="privacy-agreement" required />
        <span>I agree to the <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</span>
      </label>

      <button type="submit" className="hm-btn hm-btn--dark jn-submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send application'} <ArrowUpRight size={16} />
      </button>
    </form>
  )
}

export const JoinUs = () => {
  return (
    <div className="page-join">
      <Helmet>
        <title>Join Us | TuS Cricket</title>
        <meta name="description" content="Join TuS Cricket Pfarrkirchen in Pfarrkirchen, Bavaria. Beginners, students, and experienced players welcome." />
        <link rel="canonical" href="https://tus-cricket-pfarrkirchen.de/join" />
        <meta property="og:title" content="Join Us | TuS Cricket Pfarrkirchen" />
        <meta property="og:description" content="Join TuS Cricket Pfarrkirchen in Pfarrkirchen, Bavaria. Beginners welcome!" />
        <meta property="og:image" content="https://tus-cricket-pfarrkirchen.de/logo.png" />
        <meta property="og:url" content="https://tus-cricket-pfarrkirchen.de/join" />
      </Helmet>

      <PageHero eyebrow="Beginners and students welcome" title="Join The Squad" image="/team/team-group.jpg" position="50% 12%">
        Tell us a little about yourself and we will get back to you with the next training session.
      </PageHero>

      <main className="jn">
        <div className="jn-info">
          <h2 className="hm-h2">Your first session<br />is on us.</h2>
          <p className="ct-lead">New to cricket or played for years — fill in the form and we&rsquo;ll be in touch.</p>
          <ol className="jn-steps">
            <li><b>01</b> Send the form</li>
            <li><b>02</b> We email you the next training time</li>
            <li><b>03</b> Come along and play — free</li>
          </ol>
        </div>
        <JoinForm />
      </main>
    </div>
  )
}

export default JoinUs
