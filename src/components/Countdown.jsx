import { useEffect, useState } from 'react';
function getRemaining(target) {
  const distance = Math.max(0, new Date(target).getTime() - Date.now());
  return { days: Math.floor(distance / 86400000), hours: Math.floor((distance % 86400000) / 3600000), minutes: Math.floor((distance % 3600000) / 60000), seconds: Math.floor((distance % 60000) / 1000), finished: distance === 0 };
}
export default function Countdown({ target }) {
  const [time, setTime] = useState(() => getRemaining(target));
  useEffect(() => { const timer = window.setInterval(() => setTime(getRemaining(target)), 1000); return () => window.clearInterval(timer); }, [target]);
  return <div className="countdown" aria-live="polite">{[['days', 'Days'], ['hours', 'Hours'], ['minutes', 'Minutes'], ['seconds', 'Seconds']].map(([key, label]) => <div className="countdown-unit" key={key}><strong>{String(time[key]).padStart(2, '0')}</strong><span>{label}</span></div>)}</div>;
}
