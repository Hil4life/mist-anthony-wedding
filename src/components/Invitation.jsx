
import { useEffect } from 'react';
import { Heart, Sparkles, ArrowDown } from 'lucide-react';
import { wedding } from '../data/weddingData.js';

import Countdown from './Countdown.jsx';
import Gallery from './Gallery.jsx';
import LoveStory from './LoveStory.jsx';
import WeddingDetails from './WeddingDetails.jsx';
import RSVP from './RSVP.jsx';
import MusicPlayer from './MusicPlayer.jsx';

export default function Invitation() {
  useEffect(() => {
    document.title = `${wedding.partnerOne} & ${wedding.partnerTwo} — Wedding Invitation`;
  }, []);

  return (
    <main className="invitation-page">

      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Back to top">
          {wedding.shortNames}
        </a>

        <nav>
          <a href="#story">Our story</a>
          <a href="#details">The day</a>
          <a href="#rsvp">RSVP</a>
        </nav>

        <a className="header-rsvp" href="#rsvp">
          Reply with love <Heart size={14} />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-frame">

          <div
          className="hero-image"
         role="img"
        aria-label={`Romantic pre-wedding portrait of ${wedding.partnerOne} and ${wedding.partnerTwo}`}
        style={{
         backgroundImage: `url("${wedding.gallery[0].src}")`
       }}
       />

          <div className="hero-shade" />

          <div className="hero-content">
            <span className="eyebrow light">
              Together with our families
            </span>

            <p className="hero-script">We are getting married</p>

            <h1>
              {wedding.partnerOne}
              <span>&</span>
              {wedding.partnerTwo}
            </h1>

            <div className="hero-rule">
              <i />
              <Heart size={14} fill="currentColor" />
              <i />
            </div>

            <p className="hero-date">{wedding.dateLabel}</p>

            <a className="hero-scroll" href="#welcome">
              <span>Discover our day</span>
              <ArrowDown size={16} />
            </a>
          </div>

          <div className="hero-side-note">
            A DAY TO REMEMBER · A LOVE TO KEEP
          </div>
        </div>

        <div className="hero-bottom-note">
          <span>ABOVE ALL, LOVE</span>
          <span>01 — 06</span>
        </div>
      </section>

      <section className="welcome section-pad" id="welcome">
        <div className="ornament">
          <span>{wedding.partnerOne.charAt(0)}</span>
          <Heart size={12} />
          <span>{wedding.partnerTwo.charAt(0)}</span>
        </div>

        <span className="eyebrow">A note from the two of us</span>

        <h2>
          Our favourite story
          <br />
          <em>is the one we share.</em>
        </h2>

        <p className="welcome-text">
          With hearts full of joy and gratitude, we invite you
          to witness the beginning of our forever. Your love and
          presence would make our day truly unforgettable.
        </p>

        <div className="signature">
          With love,
          <span>{wedding.partnerOne} & {wedding.partnerTwo}</span>
        </div>
      </section>

      <section className="countdown-section">
        <div className="countdown-heading">
          <Sparkles size={16} />
          <span>Counting down to forever</span>
          <Sparkles size={16} />
        </div>

        <Countdown target={wedding.dateISO} />

        <p className="countdown-foot">Until we say “I do”</p>
      </section>

      <section className="story-section section-pad" id="story">
        <div className="section-heading">
          <span className="eyebrow">The chapters of us</span>
          <h2>A little <em>love story</em></h2>
          <p>
            Every great love has a beginning, and ours is a story
            we are so grateful to live.
          </p>
        </div>

        <LoveStory story={wedding.story} />

        <div className="story-end-mark">
          <Heart size={18} fill="currentColor" />
        </div>
      </section>

      <section className="gallery-section section-pad">
        <div className="section-heading">
          <span className="eyebrow">Our pre-wedding photoshoot</span>
          <h2>Two hearts, <em>one story</em></h2>
          <p>
            A glimpse of the love, laughter and beautiful moments
            we share as we prepare for our forever.
          </p>
        </div>

        <Gallery images={wedding.gallery} />
      </section>

      <section className="details-section section-pad" id="details">
        <div className="section-heading">
          <span className="eyebrow">The day we've been dreaming of</span>
          <h2>Join us <em>for the magic</em></h2>
          <p>
            One beautiful day, two celebrations, and all our
            favourite people.
          </p>
        </div>

        <WeddingDetails wedding={wedding} />

        <div className="dress-code">
          <span className="eyebrow">A little style note</span>
          <h3>Dress to <em>celebrate</em></h3>
          <p>{wedding.dressCode}</p>

          <div className="palette">
            <span title="Ivory" />
            <span title="Champagne" />
            <span title="Burgundy" />
            <span title="Wine" />
            <span title="Warm rose" />
          </div>

          <small>Ivory · Champagne · Burgundy · Wine</small>
        </div>
      </section>

      <section className="rsvp-section section-pad" id="rsvp">
        <div className="section-heading">
          <span className="eyebrow">We saved you a seat</span>
          <h2>Kindly <em>reply</em></h2>
          <p>Let us know if you will be joining us.</p>
        </div>

        <RSVP deadline={wedding.rsvpDeadline} />
      </section>

      <footer className="site-footer">
        <div className="footer-monogram">{wedding.shortNames}</div>

        <p>And so, our forever begins.</p>

        <span>
          {wedding.partnerOne} & {wedding.partnerTwo} ·
          {' '}{new Date(wedding.dateISO).getFullYear()}
        </span>

        <div className="footer-heart">
          <Heart size={15} fill="currentColor" />
        </div>
      </footer>

      <MusicPlayer />

    </main>
  );
}
