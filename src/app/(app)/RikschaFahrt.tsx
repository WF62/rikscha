'use client';
import { useEffect, useState, useRef } from 'react';

const FALLBACK = '🚲 Mertener Rikschakutscher — kostenlose Rikscha-Fahrten für alle!';

export default function RikschaFahrt() {
  const [texte, setTexte] = useState<string[]>([]);
  const [sichtbar, setSichtbar] = useState(false);
  const [textIdx, setTextIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    fetch('/api/banner').then(r => r.json()).then((d: string[]) => setTexte(d)).catch(() => {});
  }, []);

  useEffect(() => {
    // Erste Fahrt nach 8 Sekunden
    const start = setTimeout(() => fahren(), 8000);
    return () => clearTimeout(start);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texte]);

  function fahren() {
    setSichtbar(true);
    setTextIdx(i => {
      const alle = texte.length > 0 ? texte : [FALLBACK];
      return (i + 1) % alle.length;
    });
    // Animation dauert 16s, danach ausblenden und nächste Fahrt planen
    timerRef.current = setTimeout(() => {
      setSichtbar(false);
      timerRef.current = setTimeout(fahren, 60000); // alle 60s
    }, 16000);
  }

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  const alleTexte = texte.length > 0 ? texte : [FALLBACK];
  const text = alleTexte[textIdx % alleTexte.length];

  if (!sichtbar) return null;

  return (
    <>
      <style>{`
        @keyframes rikscha-fahrt {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(100vw); }
        }
        @keyframes rad-drehen {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes flagge-wehen {
          0%,100% { transform: skewX(0deg); }
          25%     { transform: skewX(-4deg); }
          75%     { transform: skewX(3deg); }
        }
        @keyframes beine-treten {
          0%,100% { transform: rotate(0deg); }
          50%     { transform: rotate(180deg); }
        }
      `}</style>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          bottom: 48,
          left: 0,
          zIndex: 998,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'flex-end',
          gap: 0,
          animation: 'rikscha-fahrt 16s linear forwards',
          willChange: 'transform',
        }}
      >
        {/* Fahne / Banner */}
        <div style={{ position: 'relative', marginRight: 2, marginBottom: 24, display: 'flex', alignItems: 'center' }}>
          {/* Fahnen-Stoff */}
          <div
            style={{
              background: 'linear-gradient(135deg, #E05020 60%, #C03010)',
              color: '#fff',
              fontSize: '0.78rem',
              fontWeight: 700,
              padding: '5px 14px 5px 10px',
              borderRadius: '4px 2px 2px 4px',
              whiteSpace: 'nowrap',
              maxWidth: '55vw',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              boxShadow: '1px 2px 6px rgba(0,0,0,0.25)',
              animation: 'flagge-wehen 1.8s ease-in-out infinite',
              transformOrigin: 'left center',
              letterSpacing: '0.02em',
            }}
          >
            📢 {text}
          </div>
          {/* Verbindungsseil */}
          <div style={{
            width: 36,
            height: 2,
            background: 'repeating-linear-gradient(90deg, #6B5C44 0px, #6B5C44 6px, transparent 6px, transparent 10px)',
            flexShrink: 0,
          }} />
        </div>

        {/* Rikscha SVG */}
        <svg
          width="150"
          height="88"
          viewBox="0 0 150 88"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block', flexShrink: 0 }}
        >
          {/* Hinterrad */}
          <g style={{ transformOrigin: '108px 68px', animation: 'rad-drehen 0.7s linear infinite' }}>
            <circle cx="108" cy="68" r="20" fill="none" stroke="#3D2B1F" strokeWidth="3.5"/>
            <line x1="108" y1="48" x2="108" y2="88" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="88" y1="68" x2="128" y2="68" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="94" y1="54" x2="122" y2="82" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="122" y1="54" x2="94" y2="82" stroke="#3D2B1F" strokeWidth="1.5"/>
            <circle cx="108" cy="68" r="4" fill="#3D2B1F"/>
          </g>

          {/* Vorderrad */}
          <g style={{ transformOrigin: '30px 70px', animation: 'rad-drehen 0.7s linear infinite' }}>
            <circle cx="30" cy="70" r="17" fill="none" stroke="#3D2B1F" strokeWidth="3"/>
            <line x1="30" y1="53" x2="30" y2="87" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="13" y1="70" x2="47" y2="70" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="19" y1="58" x2="41" y2="82" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="41" y1="58" x2="19" y2="82" stroke="#3D2B1F" strokeWidth="1.5"/>
            <circle cx="30" cy="70" r="3.5" fill="#3D2B1F"/>
          </g>

          {/* Rahmen */}
          <path d="M30 53 L50 40 L90 40 L108 48" fill="none" stroke="#2D6B1E" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="50" y1="40" x2="50" y2="70" stroke="#2D6B1E" strokeWidth="3" strokeLinecap="round"/>
          <line x1="50" y1="70" x2="30" y2="70" stroke="#2D6B1E" strokeWidth="3"/>

          {/* Kabine / Fahrgastraum */}
          <path d="M14 70 L14 32 Q14 24 22 24 L70 24 Q78 24 78 32 L78 70 Z" fill="#E05020" opacity="0.9"/>
          {/* Kabinen-Dach */}
          <rect x="12" y="22" width="68" height="6" fill="#C03010" rx="3"/>
          {/* Fenster */}
          <rect x="18" y="34" width="22" height="20" fill="rgba(255,255,255,0.35)" rx="3"/>
          <rect x="46" y="34" width="22" height="20" fill="rgba(255,255,255,0.35)" rx="3"/>
          {/* Kabine Unterkante Kontur */}
          <line x1="14" y1="70" x2="78" y2="70" stroke="#C03010" strokeWidth="2"/>

          {/* Fahrer — Kopf */}
          <circle cx="104" cy="22" r="8" fill="#6B5C44"/>
          {/* Helm */}
          <path d="M96 22 Q96 13 104 13 Q112 13 112 22" fill="#2D6B1E"/>
          {/* Fahrer — Oberkörper */}
          <line x1="104" y1="30" x2="102" y2="48" stroke="#6B5C44" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Fahrer — Lenker */}
          <path d="M78 42 Q88 36 102 42" fill="none" stroke="#3D2B1F" strokeWidth="2.5" strokeLinecap="round"/>
          {/* Fahrer — Beine / Pedale */}
          <g style={{ transformOrigin: '104px 55px', animation: 'beine-treten 0.7s linear infinite' }}>
            <circle cx="104" cy="55" r="5" fill="none" stroke="#6B5C44" strokeWidth="2.5"/>
            <line x1="104" y1="50" x2="104" y2="45" stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="104" y1="60" x2="100" y2="65" stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>
          </g>

          {/* Seilbefestigung an Rikscha */}
          <circle cx="14" cy="47" r="3" fill="#C03010"/>
        </svg>
      </div>
    </>
  );
}
