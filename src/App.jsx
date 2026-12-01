
import { useState } from 'react';
import Envelope from './components/Envelope.jsx';
import Invitation from './components/Invitation.jsx';
import { wedding } from './data/weddingData.js';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [revealing, setRevealing] = useState(false);

  function openInvitation() {
    setRevealing(true);

    window.setTimeout(() => {
      setOpened(true);
    }, 700);
  }

  return (
    <div className={revealing ? 'invitation-revealing' : ''}>
      {opened ? (
        <Invitation />
      ) : (
        <Envelope
          names={wedding.shortNames}
          onOpen={openInvitation}
        />
      )}
    </div>
  );
}
