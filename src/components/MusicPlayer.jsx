import { useEffect, useRef, useState } from 'react';
import { Music2, Play, Pause, Volume2, Upload } from 'lucide-react';
export default function MusicPlayer() {
  const audioRef = useRef(null); const fileRef = useRef(null);
  const [source, setSource] = useState(''); const [playing, setPlaying] = useState(false); const [fileName, setFileName] = useState('Choose your song');
  useEffect(() => () => { if (source.startsWith('blob:')) URL.revokeObjectURL(source); }, [source]);
  async function toggle() {
    const audio = audioRef.current;
    if (!source) { fileRef.current?.click(); return; }
    if (playing) { audio.pause(); setPlaying(false); } else { try { await audio.play(); setPlaying(true); } catch { setPlaying(false); } }
  }
  function chooseFile(event) {
    const file = event.target.files?.[0]; if (!file) return;
    if (!file.type.startsWith('audio/')) { window.alert('Please choose an audio file.'); return; }
    if (source.startsWith('blob:')) URL.revokeObjectURL(source);
    setSource(URL.createObjectURL(file)); setFileName(file.name); setPlaying(false);
  }
  return <div className="music-widget"><audio ref={audioRef} src={source || undefined} loop onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} /><input ref={fileRef} type="file" accept="audio/*" hidden onChange={chooseFile} /><button className="music-toggle" onClick={toggle} aria-label={playing ? 'Pause music' : source ? 'Play music' : 'Choose wedding music'}>{playing ? <Pause size={17} /> : source ? <Play size={17} /> : <Music2 size={17} />}</button><div className="music-label"><strong>Our soundtrack</strong><span>{fileName}</span></div><button className="music-upload" onClick={() => fileRef.current?.click()} aria-label="Choose a music file"><Upload size={16} /></button><Volume2 className="music-volume" size={16} /></div>;
}
