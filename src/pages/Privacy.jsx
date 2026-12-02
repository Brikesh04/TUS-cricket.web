import React from 'react'
import Helmet from '../components/Helmet'
import PageHero from '../components/PageHero'
import { openConsentSettings } from '../consent'

export const Privacy = () => {
  return (
    <div className="page-legal" lang="de">
      <Helmet>
        <title>Datenschutzerklärung | TuS Cricket Pfarrkirchen</title>
        <link rel="canonical" href="https://tus-cricket-pfarrkirchen.de/privacy" />
      </Helmet>

      <PageHero eyebrow="Datenschutz" title="Datenschutzerklärung" />

      <main className="legal">
        <section>
          <h3>1. Verantwortlicher</h3>
          <p>
            TuS 1860 Pfarrkirchen e.V., Abteilung Cricket<br />
            Peter-Adam-Straße 54, 84347 Pfarrkirchen<br />
            Vertreten durch den 1. Vorsitzenden Horst Lackner<br />
            E-Mail: <a href="mailto:tuscricket@gmail.com">tuscricket@gmail.com</a>
          </p>
        </section>

        <section>
          <h3>2. Überblick</h3>
          <p>
            Wir setzen keine Tracking- oder Werbe-Cookies ein. Beim ersten Besuch fragen wir, ob Sie der anonymen
            Reichweitenmessung (Abschnitt 9) und dem Laden von Karten (Abschnitt 8) zustimmen. Ihre Auswahl speichern wir
            im lokalen Speicher Ihres Browsers (Eintrag „tus-consent“); das ist technisch erforderlich, damit wir Sie nicht
            bei jedem Besuch erneut fragen (§ 25 Abs. 2 Nr. 2 TDDDG). Ihre Auswahl können Sie jederzeit ändern:{' '}
            <button type="button" className="legal__link-btn" onClick={openConsentSettings}>Datenschutz-Einstellungen öffnen</button>.
          </p>
        </section>

        <section>
          <h3>3. Hosting und Server-Logfiles</h3>
          <p>
            Diese Website wird bei Netlify gehostet (Netlify, Inc., 2325 3rd Street, Suite 215, San Francisco, CA 94107, USA). Beim
            Aufruf jeder Seite verarbeitet Netlify automatisch technische Daten, die Ihr Browser übermittelt: IP-Adresse,
            Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem sowie die zuvor besuchte Seite. Das ist
            nötig, um die Website sicher und stabil auszuliefern. Rechtsgrundlage ist unser berechtigtes Interesse
            (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
          <p>
            Dabei können Daten in die USA übermittelt werden. Grundlage ist das EU-US Data Privacy Framework bzw. die
            EU-Standardvertragsklauseln (Art. 45, 46 DSGVO).
          </p>
        </section>

        <section>
          <h3>4. Anmeldeformular „Join Us“</h3>
          <p>
            Wenn Sie das Formular absenden, verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse und – falls angegeben –
            Telefonnummer, bevorzugte Rolle, Erfahrung und Ihre Nachricht, um Ihre Anfrage zu einem Probetraining bzw.
            einer Mitgliedschaft zu bearbeiten. Rechtsgrundlage sind vorvertragliche Maßnahmen auf Ihre Anfrage
            (Art. 6 Abs. 1 lit. b DSGVO) und für freiwillige Angaben Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).
          </p>
          <p>
            Die Formulardaten werden über Netlify Forms übermittelt und dort gespeichert (siehe Abschnitt 3). Wir löschen
            sie, sobald Ihre Anfrage erledigt ist, spätestens zwölf Monate nach dem letzten Kontakt – es sei denn, Sie
            werden Mitglied; dann gelten die Regeln der Mitgliederverwaltung des Vereins.
          </p>
        </section>

        <section>
          <h3>5. Kontakt per E-Mail</h3>
          <p>
            Schreiben Sie uns eine E-Mail, verarbeiten wir Ihre Angaben, um Ihre Anfrage zu beantworten
            (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). Die E-Mails löschen wir, wenn sie nicht mehr benötigt werden.
          </p>
        </section>

        <section>
          <h3>6. Kader- und Statistikdaten über Supabase</h3>
          <p>
            Kader und Spielstatistiken laden wir von Supabase (Supabase, Inc.).
            Beim Aufruf der Seite „Squad“ wird dazu Ihre IP-Adresse an Supabase übermittelt; Cookies oder Tracking werden
            dabei nicht eingesetzt. Rechtsgrundlage ist unser berechtigtes Interesse an der Darstellung aktueller
            Vereinsdaten (Art. 6 Abs. 1 lit. f DSGVO). Soweit Daten außerhalb der EU verarbeitet werden, geschieht dies
            auf Grundlage der EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).
          </p>
        </section>

        <section>
          <h3>7. Namen, Statistiken und Fotos unserer Spielerinnen und Spieler</h3>
          <p>
            Auf dieser Website zeigen wir Namen und Spielstatistiken unserer Spielerinnen und Spieler sowie Mannschaftsfotos.
            Grundlage ist die Einwilligung der Betroffenen (Art. 6 Abs. 1 lit. a DSGVO, § 22 KUG). Wer nicht mehr gezeigt
            werden möchte, kann die Einwilligung jederzeit per E-Mail an uns widerrufen; wir entfernen die Angaben dann
            umgehend.
          </p>
        </section>

        <section>
          <h3>8. Karte (OpenStreetMap)</h3>
          <p>
            Auf der Kontaktseite können Sie eine Karte von OpenStreetMap einblenden (OpenStreetMap Foundation, St John’s
            Innovation Centre, Cowley Road, Cambridge, CB4 0WS, Vereinigtes Königreich). Die Karte wird nur geladen, wenn
            Sie im Datenschutz-Hinweis zugestimmt oder auf „Show map“ geklickt haben; erst dann wird Ihre IP-Adresse an
            OpenStreetMap übermittelt. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO,
            § 25 Abs. 1 TDDDG). Für das Vereinigte Königreich besteht ein Angemessenheitsbeschluss der EU-Kommission.
          </p>
        </section>

        <section>
          <h3>9. Reichweitenmessung mit Umami</h3>
          <p>
            Wenn Sie zustimmen, messen wir mit Umami Cloud (Umami Software, Inc.), wie unsere Website genutzt wird. Umami
            setzt keine Cookies. Erfasst werden nur anonyme Angaben wie aufgerufene Seiten, Klicks auf Buttons,
            Herkunftsseite, Browser, Gerätetyp und Land; Ihre IP-Adresse wird nicht gespeichert, ein Rückschluss auf Ihre
            Person ist nicht möglich. Die Daten werden in der EU gespeichert. Rechtsgrundlage ist Ihre Einwilligung
            (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die Sie jederzeit über die Datenschutz-Einstellungen
            widerrufen können.
          </p>
        </section>

        <section>
          <h3>10. Schriftarten</h3>
          <p>
            Die verwendete Schriftart wird lokal von unserem Server geladen. Es findet keine Verbindung zu Servern von
            Google oder anderen Drittanbietern statt.
          </p>
        </section>

        <section>
          <h3>11. Ihre Rechte</h3>
          <p>
            Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
            Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Verarbeiten wir Daten aufgrund berechtigter
            Interessen, können Sie widersprechen (Art. 21). Eine Einwilligung können Sie jederzeit mit Wirkung für die
            Zukunft widerrufen (Art. 7 Abs. 3). Eine E-Mail an uns genügt.
          </p>
          <p>
            Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Bayerischen
            Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.
          </p>
        </section>

        <section>
          <p>Stand: Dezember 2026</p>
        </section>
      </main>
    </div>
  )
}

export default Privacy
