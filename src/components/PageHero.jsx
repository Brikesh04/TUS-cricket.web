import React from 'react'

// Header card at the top of the inner pages: a photo, or plain club blue when no image is given.
export const PageHero = ({ eyebrow, title, children, image, position = 'center' }) => (
  <section className={image ? 'page-hero' : 'page-hero page-hero--plain'}>
    {image && <img className="page-hero__img" src={image} alt="" style={{ objectPosition: position }} />}
    <div className="page-hero__content">
      {eyebrow && <span className="page-hero__eyebrow">{eyebrow}</span>}
      <h1 className="page-hero__title">{title}</h1>
      {children && <p className="page-hero__text">{children}</p>}
    </div>
  </section>
)

export default PageHero
