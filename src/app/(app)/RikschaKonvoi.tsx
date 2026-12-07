'use client';
import { useEffect, useState, useRef } from 'react';

const FLOTTE = [
  { name: 'Flotte Lotte',           tandem: false, neu: false },
  { name: 'Flinker Flitzer',         tandem: true,  neu: false },
  { name: 'Jruuse Piter',            tandem: true,  neu: false },
  { name: 'Gib mir einen Namen!',    tandem: false, neu: true  },
  { name: 'Wie soll ich heißen?',    tandem: true,  neu: true  },
];

function Speichen({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const angles = [0, 45, 90, 135];
  return (
    <>
      {angles.map(a => {
        const rad = (a * Math.PI) / 180;
        return (
          <line key={a}
            x1={cx - Math.cos(rad) * r} y1={cy - Math.sin(rad) * r}
            x2={cx + Math.cos(rad) * r} y2={cy + Math.sin(rad) * r}
            stroke="#3D2B1F" strokeWidth="1.5"
          />
        );
      })}
    </>
  );
}

function Rad({ cx, cy, r, cls }: { cx: number; cy: number; r: number; cls: string }) {
  return (
    <g className={cls}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#3D2B1F" strokeWidth="3.5"/>
      <Speichen cx={cx} cy={cy} r={r}/>
      <circle cx={cx} cy={cy} r={4} fill="#3D2B1F"/>
    </g>
  );
}

function KlassischeRikscha({ neu }: { neu: boolean }) {
  const kab = neu ? '#397b9d' : '#E05020';
  const kab2 = neu ? '#25485d' : '#C03010';
  const rahmen = neu ? '#1A5C8E' : '#2D6B1E';
  return (
    <svg width="162" height="88" viewBox="0 0 162 88" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', flexShrink: 0 }}>
      <Rad cx={28} cy={68} r={20} cls="kk-hr"/>
      <Rad cx={135} cy={70} r={18} cls="kk-vr"/>
      {/* Rahmen */}
      <path d="M28 52 L42 42 L86 42 L102 48" fill="none" stroke={rahmen} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M36 52 L42 26 L58 24" fill="none" stroke={rahmen} strokeWidth="3" strokeLinecap="round"/>
      <line x1="36" y1="25" x2="56" y2="23" stroke="#3D2B1F" strokeWidth="3" strokeLinecap="round"/>
      {/* Pedale */}
      <g className="kk-ped">
        <circle cx={28} cy={50} r={5} fill="none" stroke="#6B5C44" strokeWidth="2.5"/>
        <line x1={28} y1={45} x2={25} y2={40} stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1={28} y1={55} x2={31} y2={60} stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>
      </g>
      {/* Lenker */}
      <path d="M54 29 L80 40" fill="none" stroke="#3D2B1F" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="76" y1="36" x2="88" y2="44" stroke="#3D2B1F" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Kutscher */}
      <circle cx={52} cy={12} r={8} fill="#6B5C44"/>
      <path d={`M44 12 Q44 3 52 3 Q60 3 60 12`} fill={rahmen}/>
      <line x1={42} y1={12} x2={62} y2={12} stroke={rahmen} strokeWidth="2"/>
      <path d="M52 20 L50 36 L46 50" fill="none" stroke="#6B5C44" strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M50 29 L76 38" fill="none" stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Kabine */}
      <path d={`M88 48 L88 20 Q88 14 94 14 L149 14 Q155 14 155 20 L155 68 L88 68 Z`} fill={kab} opacity="0.92"/>
      <path d={`M86 16 L86 12 Q86 8 92 8 L151 8 Q157 8 157 12 L157 16 Z`} fill={kab2}/>
      <rect x={92} y={22} width={25} height={20} fill="rgba(255,255,255,0.3)" rx={3}/>
      <rect x={123} y={22} width={25} height={20} fill="rgba(255,255,255,0.3)" rx={3}/>
      <circle cx={104} cy={20} r={6} fill="rgba(90,70,50,0.65)"/>
      <circle cx={135} cy={20} r={6} fill="rgba(90,70,50,0.65)"/>
      <line x1={88} y1={68} x2={155} y2={68} stroke={kab2} strokeWidth="2"/>
      <circle cx={8} cy={40} r={3} fill={kab2}/>
    </svg>
  );
}

function TandemRikscha({ neu }: { neu: boolean }) {
  const kab = neu ? '#397b9d' : '#E05020';
  const kab2 = neu ? '#25485d' : '#C03010';
  const rahmen = neu ? '#1A5C8E' : '#2D6B1E';
  return (
    <svg width="162" height="88" viewBox="0 0 162 88" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', flexShrink: 0 }}>
      <Rad cx={28} cy={68} r={20} cls="kk-hr"/>
      <Rad cx={135} cy={70} r={18} cls="kk-vr"/>
      {/* Rahmen — flach (Tandem sitzt gleichhoch) */}
      <line x1={28} y1={52} x2={135} y2={54} stroke={rahmen} strokeWidth="3.5" strokeLinecap="round"/>
      <line x1={48} y1={52} x2={48} y2={22} stroke={rahmen} strokeWidth="3" strokeLinecap="round"/>
      <line x1={128} y1={54} x2={128} y2={22} stroke={rahmen} strokeWidth="3" strokeLinecap="round"/>
      <line x1={48} y1={22} x2={128} y2={22} stroke={rahmen} strokeWidth="2.5" strokeLinecap="round"/>
      {/* Dach */}
      <path d={`M44 20 L44 16 Q44 10 50 10 L128 10 Q134 10 134 16 L134 20 Z`} fill={kab2}/>
      {/* Seitenverkleidung offen (Tandem = offener) */}
      <path d={`M48 22 L48 68 L128 68 L128 22`} fill={kab} opacity="0.75"/>
      {/* Sitzbank */}
      <rect x={50} y={40} width={78} height={7} fill={kab2} rx={2}/>
      {/* Pedale */}
      <g className="kk-ped">
        <circle cx={28} cy={50} r={5} fill="none" stroke="#6B5C44" strokeWidth="2.5"/>
        <line x1={28} y1={45} x2={25} y2={40} stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1={28} y1={55} x2={31} y2={60} stroke="#6B5C44" strokeWidth="2.5" strokeLinecap="round"/>
      </g>
      {/* Figur links */}
      <circle cx={72} cy={22} r={8} fill="#6B5C44"/>
      <path d={`M64 22 Q64 13 72 13 Q80 13 80 22`} fill={rahmen}/>
      <path d="M72 30 L70 47" fill="none" stroke="#6B5C44" strokeWidth="3" strokeLinecap="round"/>
      {/* Figur rechts */}
      <circle cx={105} cy={22} r={8} fill="#6B5C44"/>
      <path d={`M97 22 Q97 13 105 13 Q113 13 113 22`} fill={rahmen}/>
      <path d="M105 30 L103 47" fill="none" stroke="#6B5C44" strokeWidth="3" strokeLinecap="round"/>
      {/* Lenker */}
      <path d="M50 32 L38 44" fill="none" stroke="#3D2B1F" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1={48} y1={68} x2={128} y2={68} stroke={kab2} strokeWidth="2"/>
      <circle cx={8} cy={40} r={3} fill={kab2}/>
    </svg>
  );
}

export default function RikschaKonvoi() {
  const [sichtbar, setSichtbar] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const start = setTimeout(fahren, 40000); // 40s nach Laden
    return () => clearTimeout(start);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function fahren() {
    setSichtbar(true);
    timerRef.current = setTimeout(() => {
      setSichtbar(false);
      timerRef.current = setTimeout(fahren, 120000); // alle 2 Minuten
    }, 26000);
  }

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  if (!sichtbar) return null;

  return (
    <>
      <style>{`
        @keyframes konvoi-fahrt {
          0%   { transform: translateX(-2000px); }
          100% { transform: translateX(100vw); }
        }
        @keyframes kk-rad-drehen {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes kk-ped-drehen {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes kk-fahne-wehen {
          0%   { transform: translateY(0px) rotate(0deg); }
          15%  { transform: translateY(-5px) rotate(-2deg); }
          30%  { transform: translateY(-2px) rotate(1.5deg); }
          50%  { transform: translateY(5px) rotate(-1.5deg); }
          70%  { transform: translateY(2px) rotate(2deg); }
          85%  { transform: translateY(-4px) rotate(-1.5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        .kk-hr { transform-origin: 28px 68px; animation: kk-rad-drehen 0.65s linear infinite; }
        .kk-vr { transform-origin: 135px 70px; animation: kk-rad-drehen 0.65s linear infinite; }
        .kk-ped { transform-origin: 28px 50px; animation: kk-ped-drehen 0.65s linear infinite; }
      `}</style>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 70,
          left: 0,
          zIndex: 998,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'flex-end',
          gap: 0,
          animation: 'konvoi-fahrt 26s linear forwards',
          willChange: 'transform',
        }}
      >
        {FLOTTE.map((f, i) => {
          const fahnenFarbe = f.neu ? '#25485d' : '#C03010';
          const fahnenBg = f.neu
            ? 'linear-gradient(135deg, #397b9d 60%, #25485d)'
            : 'linear-gradient(135deg, #E05020 60%, #C03010)';
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-end', gap: 0 }}>
              {/* Namensfahne */}
              <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center' }}>
                <div style={{
                  background: fahnenBg,
                  color: '#fff',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  padding: '4px 12px 4px 8px',
                  borderRadius: '4px 2px 2px 4px',
                  whiteSpace: 'nowrap',
                  boxShadow: '1px 2px 5px rgba(0,0,0,0.25)',
                  animation: 'kk-fahne-wehen 1.3s ease-in-out infinite',
                  animationDelay: `${i * 0.2}s`,
                  transformOrigin: 'right center',
                  letterSpacing: '0.02em',
                }}>
                  {f.neu ? '✨ ' : ''}{f.name}
                </div>
                <div style={{
                  width: 28,
                  height: 2,
                  background: `repeating-linear-gradient(90deg, #6B5C44 0px, #6B5C44 5px, transparent 5px, transparent 9px)`,
                  flexShrink: 0,
                }}/>
              </div>
              {/* Fahrzeug */}
              {f.tandem
                ? <TandemRikscha neu={f.neu} />
                : <KlassischeRikscha neu={f.neu} />
              }
              {/* Abstand zwischen Fahrzeugen */}
              {i < FLOTTE.length - 1 && <div style={{ width: 20 }}/>}
            </div>
          );
        })}
      </div>
    </>
  );
}
