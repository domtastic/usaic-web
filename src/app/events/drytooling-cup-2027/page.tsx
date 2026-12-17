import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Barlow_Condensed, Inter } from 'next/font/google'
import { SERIES, MEMBER_SAVINGS } from './series'
import s from './cup.module.css'

// Brand font is Komo A. Until a web font is available, Barlow Condensed stands
// in for headings. Swap it here and in cup.module.css (--display).
const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-cup-display',
})
const body = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cup-body',
})

const PAGE_URL = 'https://usaiceclimbing.org/events/drytooling-cup-2027'
const OG_IMAGE = 'https://usaiceclimbing.org/events/drytooling-cup-2027/og-image.jpg'
const DESCRIPTION = `${SERIES.subtitle}. ${SERIES.tagline} ${SERIES.stops
  .map((stop) => `${stop.city} · ${stop.shortDate}`)
  .join(', ')}.`

export const metadata: Metadata = {
  title: 'North American Drytooling Cup Series 2027',
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: 'USA Ice Climbing',
    title: SERIES.title,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'A U.S. athlete in a USA team kit drytooling on an overhanging competition wall',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SERIES.title,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
}

export default function DrytoolingCupPage() {
  return (
    <div className={`${s.page} ${display.variable} ${body.variable}`}>
      {/* 1. Hero */}
      <section className={s.hero} aria-labelledby="cup-title">
        <div className={s.heroPhoto}>
          <Image
            src="/events/drytooling-cup-2027/hero-drytooling.jpg"
            alt="A U.S. athlete in a USA team kit drytooling across a steep overhanging competition wall"
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            quality={80}
          />
        </div>
        <div className={s.wrap}>
          <div className={s.copy}>
            <p className={`${s.eyebrow} ${s.rise} ${s.d1}`}>{SERIES.subtitle}</p>
            <h1 id="cup-title" className={`${s.display} ${s.title} ${s.rise} ${s.d2}`}>
              <span className={s.usaic}>USAIC</span>
              North American
              <br />
              <span className={s.hl}>Drytooling Cup Series</span>
            </h1>
            <p className={`${s.tag} ${s.rise} ${s.d3}`}>{SERIES.tagline}</p>
            <a href="#stops" className={`${s.btn} ${s.btnRed} ${s.rise} ${s.d4}`}>
              See the stops <span className={s.arrow} aria-hidden="true">↓</span>
            </a>
            <div className={`${s.stopsStrip} ${s.rise} ${s.d5}`} aria-hidden="true">
              {SERIES.stops.map((stop) => (
                <span key={stop.number}>
                  <b>{stop.number}</b> {stop.city} · {stop.shortDate}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Series calendar */}
      <section id="stops" className={s.sec} aria-labelledby="stops-h">
        <div className={s.wrap}>
          <div className={s.secHead}>
            <p className={s.eyebrow}>The Series</p>
            <h2 id="stops-h" className={s.display}>
              Three stops. One Cup.
            </h2>
          </div>
          <ol className={s.stops}>
            {SERIES.stops.map((stop) => (
              <li key={stop.number} className={s.stop}>
                <span className={s.num} aria-hidden="true">
                  {stop.number}
                </span>
                <span className={s.label}>Stop {stop.number}</span>
                <p className={s.date}>
                  <small>{stop.weekday}</small>
                  {stop.date}
                </p>
                <div>
                  <p className={s.venue}>{stop.venue}</p>
                  <p className={s.city}>{stop.city}</p>
                </div>
                {stop.registrationOpen && stop.zeffyUrl ? (
                  <a
                    href={stop.zeffyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${s.btn} ${s.btnRed}`}
                  >
                    Register <span className={s.arrow} aria-hidden="true">↗</span>
                    <span className={s.srOnly}>
                      for Stop {stop.number}, {stop.city} (opens in a new tab)
                    </span>
                  </a>
                ) : (
                  <button type="button" className={s.btn} disabled>
                    Registration opens soon
                  </button>
                )}
                {stop.spectatorUrl && (
                  <a
                    href={stop.spectatorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${s.btn} ${s.btnGhost}`}
                  >
                    Spectator tickets <span className={s.arrow} aria-hidden="true">↗</span>
                    <span className={s.srOnly}>
                      for Stop {stop.number}, {stop.city} (opens in a new tab)
                    </span>
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. About */}
      <section className={`${s.sec} ${s.about} ${s.tinted}`} aria-labelledby="about-h">
        <div className={s.wrap}>
          <div className={s.secHead}>
            <p className={s.eyebrow}>About the Series</p>
            <h2 id="about-h" className={s.display}>
              {SERIES.aboutHeading}
            </h2>
          </div>
          {SERIES.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 4. Registration & pricing */}
      <section className={s.sec} aria-labelledby="price-h">
        <div className={s.wrap}>
          <div className={s.secHead}>
            <p className={s.eyebrow}>Registration</p>
            <h2 id="price-h" className={s.display}>
              Entry per event
            </h2>
          </div>
          <div className={s.prices}>
            <div className={`${s.price} ${s.member}`}>
              <p className={s.who}>USAIC Members</p>
              <p className={s.amt}>
                <sup>$</sup>
                {SERIES.memberPrice}
              </p>
              <p className={s.per}>per event</p>
              <span className={s.save}>Members save ${MEMBER_SAVINGS} per event</span>
            </div>
            <div className={s.price}>
              <p className={s.who}>Non-members</p>
              <p className={s.amt}>
                <sup>$</sup>
                {SERIES.nonMemberPrice}
              </p>
              <p className={s.per}>per event</p>
            </div>
          </div>
          {SERIES.lateFee > 0 && (
            <p className={s.lateNote}>
              <strong>${SERIES.lateFee} late fee</strong> {SERIES.lateFeeNote}
            </p>
          )}
          <div className={s.join}>
            <div>
              <h3>Not a member yet?</h3>
              <p>Join USA Ice Climbing and save ${MEMBER_SAVINGS} on every stop.</p>
            </div>
            <a
              href={SERIES.membershipUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${s.btn} ${s.btnGhost}`}
            >
              Become a member <span className={s.arrow} aria-hidden="true">→</span>
              <span className={s.srOnly}>(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. Contact */}
      <section className={s.contact} aria-labelledby="contact-h">
        <div className={s.wrap}>
          <h2 id="contact-h" className={s.display}>
            Questions about the series?
          </h2>
          <Link href={SERIES.contactPath} className={s.btn}>
            Contact us <span className={s.arrow} aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
