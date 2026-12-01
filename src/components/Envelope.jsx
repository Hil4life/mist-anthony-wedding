
import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function Envelope({ onOpen, names }) {
  const [opening, setOpening] = useState(false);

  function openInvite() {
    if (opening) return;

    setOpening(true);
    window.setTimeout(onOpen, 1350);
  }

  return (
    <main className={`envelope-screen ${opening ? 'is-opening' : ''}`}>

      <div className="envelope-intro">
        <span className="eyebrow">Together with our families</span>

        <h1>
          You are<br />
          <em>cordially invited</em>
        </h1>

        <p>
          To celebrate the love and upcoming marriage of
        </p>
      </div>

      <button
        className="envelope-button"
        onClick={openInvite}
        aria-label="Open Mist and Anthony's wedding invitation"
        disabled={opening}
      >
        <div className="envelope-shadow" />

        <div className="envelope-card">
          <span className="card-monogram">{names}</span>
          <span className="card-caption">
            Together with our families
          </span>
          <span className="card-caption">
            Request the pleasure of your company
          </span>
        </div>

        <div className="envelope-back" />
        <div className="envelope-flap" />

        <div className="envelope-front-left" />
        <div className="envelope-front-right" />
        <div className="envelope-front-bottom" />

        <span className="wax-seal">
          <Heart
            size={23}
            fill="currentColor"
            strokeWidth={1.2}
          />
        </span>
      </button>

      <p className="open-hint">
        {opening
          ? 'With love…'
          : 'Touch the wax seal to open your invitation'}
      </p>

      <div className="envelope-footer">
        MIST & ANTHONY · 2027
      </div>

    </main>
  );
}
