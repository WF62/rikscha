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
          0%   { transform: translateY(0px) rotate(0deg); }
          15%  { transform: translateY(-6px) rotate(-2deg); }
          30%  { transform: translateY(-2px) rotate(1.5deg); }
          50%  { transform: translateY(6px) rotate(-1.5deg); }
          70%  { transform: translateY(2px) rotate(2deg); }
          85%  { transform: translateY(-5px) rotate(-1.5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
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
              animation: 'flagge-wehen 1.4s ease-in-out infinite',
              transformOrigin: 'right center',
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

        {/* Rikscha SVG — Fahrtrichtung RECHTS: Gäste vorne (rechts), Kutscher hinten erhöht (links) */}
        <svg
          width="165"
          height="90"
          viewBox="0 0 165 90"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block', flexShrink: 0 }}
        >
          {/* Hinterrad (links = hinten beim Kutscher) */}
          <g style={{ transformOrigin: '30px 68px', animation: 'rad-drehen 0.7s linear infinite' }}>
            <circle cx="30" cy="68" r="21" fill="none" stroke="#3D2B1F" strokeWidth="3.5"/>
            <line x1="30" y1="47" x2="30" y2="89" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="9" y1="68" x2="51" y2="68" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="15" y1="53" x2="45" y2="83" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="45" y1="53" x2="15" y2="83" stroke="#3D2B1F" strokeWidth="1.5"/>
            <circle cx="30" cy="68" r="4" fill="#3D2B1F"/>
          </g>

          {/* Vorderrad (rechts = vorne bei den Gästen) */}
          <g style={{ transformOrigin: '138px 70px', animation: 'rad-drehen 0.7s linear infinite' }}>
            <circle cx="138" cy="70" r="19" fill="none" stroke="#3D2B1F" strokeWidth="3"/>
            <line x1="138" y1="51" x2="138" y2="89" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="119" y1="70" x2="157" y2="70" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="125" y1="56" x2="151" y2="84" stroke="#3D2B1F" strokeWidth="1.5"/>
            <line x1="151" y1="56" x2="125" y2="84" stroke="#3D2B1F" strokeWidth="1.5"/>
            <circle cx="138" cy="70" r="3.5" fill="#3D2B1F"/>
          </g>

          {/* Hauptrahmen: Hinterachse → vorne zur Kabine */}
          <path d="M30 52 L44 42 L88 42 L105 48" fill="none" stroke="#2D6B1E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          {/* Erhöhter Sattelaufsatz (Kutscher sitzt höher) */}
          <path d="M38 52 L44 26 L60 24" fill="none" stroke="#2D6B1E" strokeWidth="3" strokeLinecap="round"/>
          {/* Sattel */}
          <line x1="38" y1="25" x2="58" y2="23" stroke="#3D2B1F" strokeWidth="3" strokeLinecap="round"/>

          {/* Pedale / Kurbel */}
          <g style={{ transformOrigin: '30px 50px', animation: 'beine-treten 0.7s linear infinite' }}>
            <circle cx="30" cy="50" r="5" fill="none" stroke="#6B5C44" strokeWidth="2.5"/>
            <line x1="30" y1="45" x2="27" y2="40" stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="30" y1="55" x2="33" y2="60" stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>
          </g>

          {/* Lenker (von Kutscher nach vorne) */}
          <path d="M56 30 L82 40" fill="none" stroke="#3D2B1F" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="78" y1="36" x2="90" y2="44" stroke="#3D2B1F" strokeWidth="2.5" strokeLinecap="round"/>

          {/* Kutscher (hinten links, ERHÖHT) */}
          <circle cx="54" cy="12" r="8" fill="#6B5C44"/>
          <path d="M46 12 Q46 3 54 3 Q62 3 62 12" fill="#2D6B1E"/>
          <line x1="44" y1="12" x2="64" y2="12" stroke="#2D6B1E" strokeWidth="2"/>
          <path d="M54 20 L52 36 L48 50" fill="none" stroke="#6B5C44" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M52 30 L78 38" fill="none" stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>

          {/* Fahrgastkabine (vorne rechts, BREITER und TIEFER als Kutscher) */}
          <path d="M90 48 L90 20 Q90 14 96 14 L152 14 Q158 14 158 20 L158 70 L90 70 Z" fill="#E05020" opacity="0.92"/>
          {/* Kabinen-Dach */}
          <path d="M88 16 L88 12 Q88 8 94 8 L154 8 Q160 8 160 12 L160 16 Z" fill="#C03010"/>
          {/* Fenster Gast 1 */}
          <rect x="94" y="22" width="27" height="22" fill="rgba(255,255,255,0.3)" rx="3"/>
          {/* Fenster Gast 2 */}
          <rect x="127" y="22" width="27" height="22" fill="rgba(255,255,255,0.3)" rx="3"/>
          {/* Gast 1 Silhouette */}
          <circle cx="107" cy="20" r="6" fill="rgba(90,70,50,0.65)"/>
          <path d="M102 26 Q102 22 107 22 Q112 22 112 26" fill="rgba(90,70,50,0.45)"/>
          {/* Gast 2 Silhouette */}
          <circle cx="140" cy="20" r="6" fill="rgba(90,70,50,0.65)"/>
          <path d="M135 26 Q135 22 140 22 Q145 22 145 26" fill="rgba(90,70,50,0.45)"/>
          <line x1="90" y1="70" x2="158" y2="70" stroke="#C03010" strokeWidth="2"/>

          {/* Seilbefestigung hinten an der Rikscha */}
          <circle cx="8" cy="42" r="3" fill="#C03010"/>
        </svg>
      </div>
    </>
  );
}
