
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { weddingConfig as wedding } from "../config/wedding";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

function FloralDecoration({ side }: { side: string }) {
  return (
    <svg
      className={`floral floral-${side}`}
      viewBox="0 0 200 280"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d="M20 0 Q120 60 55 260" />
      <path d="M40 0 Q155 45 98 180" />
      <path d="M15 0 Q45 95 15 210" />

      {[
        [76, 42],
        [83, 82],
        [76, 124],
        [62, 173],
        [112, 83],
        [56, 219],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path
            d="M0 0 Q40 -25 34 16 Q15 28 0 0Z"
            fill="currentColor"
            fillOpacity=".12"
            transform={`rotate(${i % 2 ? 160 : 0})`}
          />
        </g>
      ))}

      {[[64, 25], [102, 153], [45, 240]].map(
        ([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse rx="7" ry="18" />
            <ellipse rx="7" ry="18" transform="rotate(60)" />
            <ellipse rx="7" ry="18" transform="rotate(120)" />
            <circle r="4" fill="currentColor" />
          </g>
        )
      )}
    </svg>
  );
}

export default function WeddingPage() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState("");

  const audioRef = useRef<HTMLAudioElement>(null);
  const photoDialog = useRef<HTMLDialogElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const weddingTime = Date.parse(wedding.weddingDate);
  const hasDate = Number.isFinite(weddingTime);

  useEffect(() => {
    if (!hasDate) return;

    const update = () => {
      setRemaining(Math.max(0, weddingTime - Date.now()));
    };

    const timer = window.setInterval(update, 1000);

    return () => window.clearInterval(timer);
  }, [hasDate, weddingTime]);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  useEffect(() => {
    return () => {
      if (openTimer.current) clearTimeout(openTimer.current);
    };
  }, []);

  function openInvitation() {
    if (opening || opened) return;

    setOpening(true);

    if (wedding.music && audioRef.current) {
      audioRef.current.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }

    openTimer.current = setTimeout(() => {
      setOpened(true);
      window.scrollTo(0, 0);
      document.getElementById("home")?.focus();
    }, 1100);
  }

  async function toggleMusic() {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  }

  function openPhoto(photo: string) {
    setSelectedPhoto(photo);
    photoDialog.current?.showModal();
  }


  const seconds = Math.floor((remaining ?? 0) / 1000);

  const countdown = [
    { label: "Days", value: Math.floor(seconds / 86400) },
    { label: "Hours", value: Math.floor(seconds / 3600) % 24 },
    { label: "Minutes", value: Math.floor(seconds / 60) % 60 },
    { label: "Seconds", value: seconds % 60 },
  ];

  return (
    <>
      {/* Animated invitation envelope */}
      {!opened && (
        <div
          className={`intro ${opening ? "intro-opening" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation"
        >
          <p className="eyebrow">You are cordially invited</p>

          <div className={`envelope ${opening ? "is-open" : ""}`}>
            <div className="envelope-letter">
              <span>U & P</span>
              <p>Our Wedding</p>
              <span className="letter-heart">♡</span>
            </div>

            <div className="envelope-front" />
            <div className="envelope-flap" />

            <button
              className="wax-seal"
              onClick={openInvitation}
              disabled={opening}
              aria-label="Open envelope"
            >
              U&P
            </button>
          </div>

          <h2>A little invitation to our forever</h2>

          <button
            className="btn btn-gold"
            onClick={openInvitation}
            disabled={opening}
            autoFocus
          >
            {opening ? "Opening..." : "Open Invitation"}
          </button>

          <p className="intro-hint">With love, Uday & Pooja</p>
        </div>
      )}

      <main inert={!opened}>
        {/* Falling petals */}
        <div className="petals" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 17 + 5) % 100}%`,
                animationDelay: `${-i * 1.3}s`,
                animationDuration: `${10 + (i % 7)}s`,
                fontSize: `${10 + (i % 5) * 3}px`,
              }}
            >
              {i % 2 === 0 ? "❀" : "✿"}
            </span>
          ))}
        </div>

        {/* Navigation */}
        <nav className="navbar">
          <a href="#home" className="monogram">U & P</a>

          <div className="nav-links">
            <a href="#story">Our Story</a>
            <a href="#events">Events</a>
            <a href="#gallery">Gallery</a>
          </div>
        </nav>

        {/* Wedding invitation */}
        <header className="hero" id="home" tabIndex={-1} style={{backgroundImage: `url('${basePath}${wedding.backgroundImage}')`}}>
          {wedding.backgroundImage && (
            <div className="hero-bg" aria-hidden="true">
              <Image
                src={`${basePath}${wedding.backgroundImage}`}
                alt=""
                fill
                priority
                unoptimized
                className="hero-bg-image"
              />
              <div className="hero-bg-overlay" />
            </div>
          )}

          <FloralDecoration side="left" />
          <FloralDecoration side="right" />

          <div className="royal-arch">
            <p className="sanskrit">॥ श्री गणेशाय नमः ॥</p>

            <p className="eyebrow">Together with our families</p>

            <p className="invitation-text">
              We invite you to celebrate the wedding of
            </p>

            <div className="ornament">── ❦ ──</div>

            <h1 className="couple-names">
              <span>{wedding.groom}</span>
              <small>&</small>
              <span>{wedding.bride}</span>
            </h1>

            <div className="ornament">── ❦ ──</div>

            {hasDate && (
              <p className="wedding-date">
                {new Intl.DateTimeFormat("en-IN", {
                  dateStyle: "long",
                  timeZone: "Asia/Kolkata",
                }).format(new Date(weddingTime))}
              </p>
            )}

            <p className="eyebrow">The beginning of forever</p>

            <p className="hero-message">
              Two hearts. One journey.
              <br />
              A lifetime of love awaits.
            </p>

            <a className="btn" href="#story">
              Explore Invitation ↓
            </a>
          </div>
        </header>

        {/* Countdown */}
        {hasDate && (
          <section className="section countdown-section">
            <p className="eyebrow">Counting every moment</p>
            <h2>Until We Say I Do</h2>

            {remaining === 0 ? (
              <p className="description">Our forever has begun!</p>
            ) : (
              <div className="countdown">
                {countdown.map((item) => (
                  <div className="countdown-card" key={item.label}>
                    <strong>
                      {remaining === null
                        ? "--"
                        : String(item.value).padStart(2, "0")}
                    </strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Love Story */}
        <section className="section" id="story">
          <p className="eyebrow">Chapter one of forever</p>
          <h2>Our Love Story</h2>
          <div className="divider" />

          <p className="description">
            Every love story is beautiful, but ours will
            always be our favourite.
          </p>

          <div className="story-grid">
            {wedding.story.map((item) => (
              <article className="story-card" key={item.title}>
                <div className="event-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Romantic Quote */}
        <section className="quote-section">
          <p className="eyebrow">A promise for eternity</p>

          <blockquote>
            In you, I found my today,
            <br />
            my tomorrow, and my forever.
          </blockquote>

          <div className="ornament">❦</div>
        </section>

        {/* Wedding Festivities */}
        <section className="section" id="events">
          <p className="eyebrow">Let the celebrations begin</p>
          <h2>The Wedding Festivities</h2>
          <div className="divider" />

          <p className="description">
            Join us as we celebrate love, laughter and new beginnings.
          </p>

          <div className="event-grid">
            {wedding.events.map((event) => (
              <article className="event-card" key={event.name}>
                <div className="event-icon">{event.icon}</div>
                <h3>{event.name}</h3>
                <p>{event.description}</p>
                <div className="divider" />

                {event.date && <p>{event.date}</p>}
                {event.time && <p>{event.time}</p>}
                {event.venue && <p>{event.venue}</p>}
              </article>
            ))}
          </div>

          {wedding.events.some(
            (event) => !event.date || !event.time || !event.venue
          ) && (
              <p className="small-note">
                ✧ Formal event details to follow ✧
              </p>
            )}
        </section>

        {/* Photo Gallery */}
        <section className="section gallery-section" id="gallery">
          <p className="eyebrow">Moments worth remembering</p>
          <h2>Our Memories</h2>
          <div className="divider" />

          <div className="gallery-grid">
            {wedding.photos.length > 0
              ? wedding.photos.map((photo, index) => (
                <button
                  className="photo-frame"
                  key={photo}
                  onClick={() => openPhoto(photo)}
                >
                  <Image
                    src={`${basePath}${photo}`}
                    alt={`Uday and Pooja — Memory ${index + 1}`}
                    width={600}
                    height={800}
                    unoptimized
                  />
                </button>
              ))
              : ["Where it all began", "Beautiful moments", "Together forever"]
                .map((text, index) => (
                  <div className="photo-frame placeholder" key={text}>
                    <span>{["♡", "❦", "∞"][index]}</span>
                    <p>{text}</p>
                  </div>
                ))}
          </div>
        </section>

        {/* Venue */}
        <section className="section" id="venue">
          <p className="eyebrow">Where forever begins</p>
          <h2>Wedding Venue</h2>
          <div className="divider" />

          <div className="venue-card">
            <div className="event-icon">♜</div>

            <h3>{wedding.venue.name || "To Be Announced"}</h3>

            <p>
              {wedding.venue.address || "Venue details will be shared soon."}
            </p>

            {wedding.venue.googleMapsUrl && (
              <a
                href={wedding.venue.googleMapsUrl}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </a>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer>
          <div className="footer-monogram">U & P</div>
          <p>With love, Uday & Pooja</p>
          <div className="ornament">── ❦ ──</div>
          <p className="eyebrow">Made for a lifetime of memories</p>
          <p className="hashtag">{wedding.hashtag}</p>
        </footer>
      </main>

      {/* Background Music */}
      {wedding.music && (
        <>
          <audio
            ref={audioRef}
            src={`${basePath}${wedding.music}`}
            loop
            preload="none"
          />

          {opened && (
            <button
              className={`music-button ${playing ? "music-playing" : ""}`}
              onClick={toggleMusic}
              aria-label={playing ? "Pause music" : "Play music"}
              aria-pressed={playing}
            >
              {playing ? "Ⅱ" : "♫"}
            </button>
          )}
        </>
      )}

      {/* Full-screen photo viewer */}
      <dialog ref={photoDialog} className="lightbox">
        <button
          className="close-lightbox"
          onClick={() => photoDialog.current?.close()}
          aria-label="Close photo"
        >
          ×
        </button>

        {selectedPhoto && (
          <Image
            src={`${basePath}${selectedPhoto}`}
            alt="Our wedding memories"
            width={1000}
            height={1200}
            unoptimized
          />
        )}
      </dialog>
    </>
  );
}
