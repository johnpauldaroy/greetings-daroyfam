import { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';

const BURST_LIFETIME = 1400;

const photos = [
  {
    src: '/661a9c9f-89ea-463c-a636-32ae976c08e8.jfif',
    alt: 'ICT team member sitting outdoors',
  },
  {
    src: '/66a5475f-e5ae-4e53-9108-359494ba7f5d.jfif',
    alt: 'ICT team member smiling indoors',
  },
  {
    src: '/75c532a0-2473-452e-bb5a-95c72eeb0c53.jfif',
    alt: 'ICT team member in graduation attire',
  },
  {
    src: '/f5e11412-cdca-4317-95bc-48cbc11331d0.jfif',
    alt: 'ICT team member on a scenic balcony',
  },
];

function App() {
  const [bursts, setBursts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);
  const counterRef = useRef(0);
  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: -(Math.random() * 6),
        duration: 6 + Math.random() * 4,
        size: 6 + Math.random() * 8,
        hue: Math.floor(Math.random() * 360),
      })),
    [],
  );

  const spawnBurst = (x, y, scale = 1) => {
    const id = counterRef.current++;
    const hue = Math.floor(Math.random() * 360);

    setBursts((prev) => [...prev, { id, x, y, hue, scale }]);

    setTimeout(() => {
      setBursts((prev) => prev.filter((burst) => burst.id !== id));
    }, BURST_LIFETIME);
  };

  const launchRandom = () => {
    spawnBurst(20 + Math.random() * 60, 20 + Math.random() * 50, 0.9 + Math.random() * 0.9);
  };

  const handleLaunch = () => {
    launchRandom();
    setConfettiActive(true);
    setIsModalOpen(true);
  };

  const handleStageClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    spawnBurst(x, y);
  };

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
      return undefined;
    }

    const interval = setInterval(() => {
      const baseX = 10 + Math.random() * 80;
      const baseY = 12 + Math.random() * 55;
      spawnBurst(baseX, baseY, 0.8 + Math.random() * 1.2);
      if (Math.random() > 0.45) {
        spawnBurst(8 + Math.random() * 84, 12 + Math.random() * 55, 0.6 + Math.random() * 1.6);
      }
      if (Math.random() > 0.2) {
        spawnBurst(6 + Math.random() * 14, 18 + Math.random() * 45, 0.9 + Math.random() * 1.3);
        spawnBurst(80 + Math.random() * 14, 18 + Math.random() * 45, 0.9 + Math.random() * 1.3);
      }
    }, 900);

    return () => clearInterval(interval);
  }, []);

  const nextYear = new Date().getFullYear() + 1;

  return (
    <div className="App">
      <div className="sky" onClick={handleStageClick} role="presentation">
        {confettiActive ? (
          <div className="confetti" aria-hidden="true">
            {confettiPieces.map((piece) => (
              <span
                key={piece.id}
                className="confetti-piece"
                style={{
                  left: `${piece.left}%`,
                  '--delay': `${piece.delay}s`,
                  '--duration': `${piece.duration}s`,
                  '--size': `${piece.size}px`,
                  '--hue': piece.hue,
                }}
              />
            ))}
          </div>
        ) : null}
        {bursts.map((burst) => (
          <span
            key={burst.id}
            className="firework"
            style={{
              left: `${burst.x}%`,
              top: `${burst.y}%`,
              '--hue': burst.hue,
              '--scale': burst.scale,
            }}
          />
        ))}
        <div className="content">
          <p className="eyebrow">Greetings from Daroy Family</p>
          <h1 className="title">Happy New Year {nextYear}</h1>
          <p className="subtitle">
            Wishing you bright ideas, bold goals, and a year of shared success.
          </p>
          <div className="actions">
            <div className="button-row">
              <button className="launch-button" onClick={handleLaunch}>
                Launch Fireworks
              </button>
            </div>
            <span className="hint">Tap or click the sky to celebrate.</span>
          </div>
        </div>
        {isModalOpen ? (
          <div className="modal-overlay" onClick={() => setIsModalOpen(false)} role="presentation">
            <div className="modal" onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setIsModalOpen(false)} type="button">
                Close
              </button>
              <div className="modal-fireworks">
                {bursts.map((burst) => (
                  <span
                    key={`modal-${burst.id}`}
                    className="firework"
                    style={{
                      left: `${burst.x}%`,
                      top: `${burst.y}%`,
                      '--hue': burst.hue,
                      '--scale': burst.scale,
                    }}
                  />
                ))}
              </div>
              <div className="modal-content">
                <p className="gallery-title">Daroy Family</p>
                <div className="gallery-grid">
                  {photos.map((photo) => (
                    <figure key={`modal-${photo.src}`} className="photo-card">
                      <img src={photo.src} alt={photo.alt} />
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default App;
