import React from 'react'
import Helmet from '../components/Helmet'
import PageHero from '../components/PageHero'

export const Impressum = () => {
  return (
    <div className="page-legal" lang="de">
      <Helmet>
        <title>Impressum | TuS Cricket Pfarrkirchen</title>
        <link rel="canonical" href="https://tus-cricket-pfarrkirchen.de/impressum" />
      </Helmet>

      <PageHero eyebrow="Rechtliche Angaben" title="Impressum" />

      <main className="legal">
          <section>
            <h3>Angaben gemäß § 5 DDG</h3>
            <p>
              TuS 1860 Pfarrkirchen e.V. <br />
              Abteilung Cricket <br />
              Peter-Adam-Straße 54 <br />
              84347 Pfarrkirchen
            </p>
          </section>

          <section>
            <h3>Vertreten durch</h3>
            <p>
              1. Vorsitzender: Horst Lackner <br />
              Abteilungsleiter Cricket: Ashwini Balaji
            </p>
          </section>

          <section>
            <h3>Kontakt</h3>
            <p>
              E-Mail:{' '}
              <a href="mailto:tuscricket@gmail.com">
                tuscricket@gmail.com
              </a>
            </p>
          </section>

          <section>
            <h3>Registereintrag</h3>
            <p>
              Eintragung im Vereinsregister. <br />
              Registergericht: Amtsgericht Landshut <br />
              Registernummer: VR 10087
            </p>
          </section>

          <section>
            <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
            <p>
              Ashwini Balaji <br />
              Peter-Adam-Straße 54 <br />
              84347 Pfarrkirchen
            </p>
          </section>

          <section>
            <h3>Verbraucherstreitbeilegung</h3>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h3>Bildnachweis</h3>
            <p>
              Titelbild der Startseite: Sefton Marks auf{' '}
              <a href="https://unsplash.com/photos/xEvYH8fiCWk" target="_blank" rel="noopener noreferrer">Unsplash</a>{' '}
              (Unsplash-Lizenz). Alle weiteren Fotos: TuS 1860 Pfarrkirchen e.V.
            </p>
          </section>
      </main>
    </div>
  )
}

export default Impressum
