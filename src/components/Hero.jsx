import React, { useState, useEffect } from 'react'

function LiveClock() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true })
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

  return (
    /* aria-live so screen readers announce time updates, aria-atomic groups the full time string */
    <div
      style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}
      aria-live="polite"
      aria-atomic="true"
      aria-label={`Ora curentă: ${timeStr}, ${dateStr}, București`}
    >
      <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--c1)', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.01em' }} aria-hidden="true">
        {timeStr}
      </span>
      <span style={{ fontSize: '0.75rem', color: 'var(--c2)', fontWeight: 400 }} aria-hidden="true">
        {dateStr} · București
      </span>
    </div>
  )
}

export default function Hero() {
  return (
    <>
      <style>{`
        .hero-root {
          background: var(--c4);
          border-bottom: 1px solid var(--c3);
          position: relative;
          overflow: hidden;
        }
        .hero-wireframe {
          position: absolute;
          inset: 0;
          width: 100%; height: 100%;
          pointer-events: none;
          z-index: 0;
          opacity: 0.45;
        }
        .hero-main, .hero-stats-strip {
          position: relative;
          z-index: 1;
        }

        /* ── Main 2-col area ── */
        .hero-main {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: calc((100vh - 60px) * 0.65);
          padding: 3rem 4rem 2.5rem;
          gap: 4rem;
          align-items: center;
        }

        /* ── Left col ── */
        .hero-left {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .hero-chevron {
          font-size: clamp(4rem, 8vw, 7rem);
          font-weight: 900;
          color: var(--c2);
          line-height: 0.85;
          letter-spacing: -0.06em;
          font-family: 'Inter', sans-serif;
          user-select: none;
        }
        .hero-heading {
          font-size: clamp(2rem, 3.5vw, 3.5rem);
          font-weight: 800;
          color: var(--c1);
          text-transform: uppercase;
          line-height: 1.05;
          letter-spacing: -0.025em;
          margin: 0;
        }

        /* ── Right col ── */
        .hero-right {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          padding-top: 0.5rem;
        }
        .hero-desc {
          font-size: 0.95rem;
          color: var(--c1);
          line-height: 1.8;
          opacity: 0.75;
          max-width: 480px;
        }
        .hero-cta-row {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .hero-cta-btn {
          background: var(--c1);
          color: var(--c4);
          border: none;
          padding: 0.75rem 1.75rem;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          letter-spacing: 0.03em;
          transition: background 0.2s;
          border-radius: 0.375rem;
        }
        .hero-cta-btn:hover { background: var(--c2); }
        .hero-cta-link {
          font-size: 0.875rem;
          color: var(--c2);
          font-weight: 500;
          cursor: pointer;
          background: none;
          border: none;
          font-family: 'Inter', sans-serif;
          padding: 0;
        }
        .hero-clock-row {
          padding-top: 1rem;
          border-top: 1px solid var(--c3);
        }

        /* ── Stats strip ── */
        .hero-stats-strip {
          border-top: 1px solid var(--c3);
          display: grid;
          grid-template-columns: repeat(5, 1fr);
        }
        .hero-stat {
          padding: 1.5rem 2rem;
          border-right: 1px solid var(--c3);
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }
        .hero-stat:last-child { border-right: none; }
        .hero-stat-num {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--c1);
          line-height: 1;
          letter-spacing: -0.03em;
          font-variant-numeric: tabular-nums;
        }
        .hero-stat-num.accent { color: var(--c2); }
        .hero-stat-label {
          font-size: 0.62rem;
          color: var(--c2);
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          line-height: 1.4;
        }
        .hero-stat-source {
          font-size: 0.5rem;
          color: var(--c3);
          letter-spacing: 0.04em;
          margin-top: 0.1rem;
        }

        @media (max-width: 900px) {
          .hero-main { grid-template-columns: 1fr; padding: 2.5rem 1.5rem 2rem; min-height: auto; gap: 2rem; }
          .hero-stats-strip { grid-template-columns: repeat(2, 1fr); }
          .hero-stat:nth-child(2) { border-right: none; }
          .hero-stat:nth-child(3), .hero-stat:nth-child(4) { border-top: 1px solid var(--c3); }
          .hero-stat:last-child { grid-column: 1 / -1; border-top: 1px solid var(--c3); border-right: none; }
          .hero-chevron { font-size: clamp(2.5rem, 10vw, 4rem); }
          .hero-stat { padding: 1rem 1.25rem; }
          .hero-stat-num { font-size: 1.4rem; }
          .hero-cta-row { flex-wrap: wrap; }
        }
      `}</style>

      {/* ADA: section landmark with heading reference */}
      <section className="hero-root" aria-labelledby="hero-heading">

        {/* Decorative wireframe background — hidden from AT */}
        <svg className="hero-wireframe" viewBox="0 0 1400 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
          <defs>
            <style>{`
              .wf { stroke: var(--c1); fill: none; }
              .wf-lt { stroke-width: 0.4; }
              .wf-md { stroke-width: 0.6; }
              .wf-dk { stroke-width: 0.9; }
            `}</style>
          </defs>

          {/* ── Isometric grid ── */}
          {/* Right-leaning diagonals */}
          {[-200,-100,0,100,200,300,400,500,600,700,800,900,1000,1100,1200,1300,1400,1500].map((x,i) => (
            <line key={`r${i}`} className="wf wf-lt" x1={x} y1={0} x2={x+600} y2={600} />
          ))}
          {/* Left-leaning diagonals */}
          {[-200,-100,0,100,200,300,400,500,600,700,800,900,1000,1100,1200,1300,1400,1500,1600].map((x,i) => (
            <line key={`l${i}`} className="wf wf-lt" x1={x} y1={0} x2={x-600} y2={600} />
          ))}

          {/* ── Building footprints (plan view) ── */}
          <rect className="wf wf-md" x="80" y="60" width="180" height="120" />
          <rect className="wf wf-lt" x="100" y="78" width="140" height="84" />
          <line className="wf wf-lt" x1="80" y1="120" x2="260" y2="120" />
          <line className="wf wf-lt" x1="170" y1="60" x2="170" y2="180" />

          <rect className="wf wf-md" x="320" y="40" width="240" height="90" />
          <rect className="wf wf-lt" x="340" y="55" width="200" height="60" />
          <line className="wf wf-lt" x1="440" y1="40" x2="440" y2="130" />

          <rect className="wf wf-md" x="640" y="80" width="160" height="200" />
          <rect className="wf wf-lt" x="660" y="100" width="120" height="160" />
          <line className="wf wf-lt" x1="640" y1="180" x2="800" y2="180" />
          <line className="wf wf-lt" x1="720" y1="80" x2="720" y2="280" />

          <rect className="wf wf-md" x="900" y="50" width="280" height="140" />
          <rect className="wf wf-lt" x="920" y="68" width="240" height="104" />
          <line className="wf wf-lt" x1="900" y1="120" x2="1180" y2="120" />
          <line className="wf wf-lt" x1="1040" y1="50" x2="1040" y2="190" />

          <rect className="wf wf-md" x="1240" y="90" width="120" height="160" />
          <line className="wf wf-lt" x1="1300" y1="90" x2="1300" y2="250" />
          <line className="wf wf-lt" x1="1240" y1="170" x2="1360" y2="170" />

          {/* ── Elevation lines (lower zone) ── */}
          <line className="wf wf-md" x1="60" y1="380" x2="380" y2="380" />
          <line className="wf wf-lt" x1="60" y1="340" x2="60" y2="420" />
          <line className="wf wf-lt" x1="380" y1="340" x2="380" y2="420" />
          <line className="wf wf-lt" x1="80" y1="340" x2="80" y2="380" />
          <line className="wf wf-lt" x1="140" y1="310" x2="140" y2="380" />
          <line className="wf wf-lt" x1="200" y1="328" x2="200" y2="380" />
          <line className="wf wf-lt" x1="260" y1="295" x2="260" y2="380" />
          <line className="wf wf-lt" x1="320" y1="315" x2="320" y2="380" />
          <line className="wf wf-lt" x1="360" y1="350" x2="360" y2="380" />

          <line className="wf wf-md" x1="480" y1="420" x2="860" y2="420" />
          <line className="wf wf-lt" x1="480" y1="380" x2="480" y2="460" />
          <line className="wf wf-lt" x1="860" y1="380" x2="860" y2="460" />
          <line className="wf wf-lt" x1="510" y1="380" x2="510" y2="420" />
          <line className="wf wf-lt" x1="560" y1="360" x2="560" y2="420" />
          <line className="wf wf-lt" x1="620" y1="345" x2="620" y2="420" />
          <line className="wf wf-lt" x1="680" y1="375" x2="680" y2="420" />
          <line className="wf wf-lt" x1="740" y1="340" x2="740" y2="420" />
          <line className="wf wf-lt" x1="800" y1="362" x2="800" y2="420" />
          <line className="wf wf-lt" x1="840" y1="390" x2="840" y2="420" />

          <line className="wf wf-md" x1="980" y1="390" x2="1340" y2="390" />
          <line className="wf wf-lt" x1="980" y1="350" x2="980" y2="430" />
          <line className="wf wf-lt" x1="1340" y1="350" x2="1340" y2="430" />
          <line className="wf wf-lt" x1="1010" y1="355" x2="1010" y2="390" />
          <line className="wf wf-lt" x1="1070" y1="335" x2="1070" y2="390" />
          <line className="wf wf-lt" x1="1130" y1="350" x2="1130" y2="390" />
          <line className="wf wf-lt" x1="1190" y1="320" x2="1190" y2="390" />
          <line className="wf wf-lt" x1="1250" y1="345" x2="1250" y2="390" />
          <line className="wf wf-lt" x1="1310" y1="370" x2="1310" y2="390" />

          {/* ── Dimension lines with ticks ── */}
          <line className="wf wf-dk" x1="80" y1="460" x2="260" y2="460" />
          <line className="wf wf-md" x1="80" y1="454" x2="80" y2="466" />
          <line className="wf wf-md" x1="260" y1="454" x2="260" y2="466" />

          <line className="wf wf-dk" x1="640" y1="500" x2="920" y2="500" />
          <line className="wf wf-md" x1="640" y1="494" x2="640" y2="506" />
          <line className="wf wf-md" x1="920" y1="494" x2="920" y2="506" />

          <line className="wf wf-dk" x1="1100" y1="460" x2="1360" y2="460" />
          <line className="wf wf-md" x1="1100" y1="454" x2="1100" y2="466" />
          <line className="wf wf-md" x1="1360" y1="454" x2="1360" y2="466" />

          {/* ── Corner registration marks ── */}
          {[[30,20],[1370,20],[30,570],[1370,570]].map(([cx,cy],i) => (
            <g key={`c${i}`} className="wf wf-md">
              <line x1={cx-12} y1={cy} x2={cx+12} y2={cy} />
              <line x1={cx} y1={cy-12} x2={cx} y2={cy+12} />
              <circle cx={cx} cy={cy} r="3" />
            </g>
          ))}

          {/* ── Arc / radius sweep ── */}
          <path className="wf wf-lt" d="M 200 500 A 160 160 0 0 1 520 440" />
          <path className="wf wf-lt" d="M 900 520 A 220 220 0 0 1 1200 460" />
        </svg>

        <div className="hero-main">
          <div className="hero-left">
            {/* Decorative chevron — hidden from assistive tech */}
            <div className="hero-chevron" aria-hidden="true">{'>>'}</div>
            <h1 className="hero-heading" id="hero-heading">
              UII conectează inovarea urbană la nivel sistemic
            </h1>
          </div>

          <div className="hero-right">
            <p className="hero-desc">
              Fondatori, arhitecți și lideri instituționali din toată lumea au ales UII pentru
              inovare urbană sistemică — ancorată în infrastructură de integrare operațională
              și parteneriate strategice pe termen lung. Structură neutră. Independentă operațional.
            </p>
            <div className="hero-cta-row">
              <button className="hero-cta-btn" aria-label="Colaborează cu UII — deschide formularul de parteneriat">
                Colaborează <span aria-hidden="true">→</span>
              </button>
              <button className="hero-cta-link" aria-label="Află mai multe detalii despre UII">
                Află mai mult
              </button>
            </div>
          </div>
        </div>

        {/* Stats strip — marked as complementary info */}
        <div className="hero-stats-strip" role="list" aria-label="Statistici urbane globale">
          <div className="hero-stat" role="listitem">
            <span className="hero-stat-num" aria-label="70 la sută">70%</span>
            <span className="hero-stat-label">Populație urbană globală în 2050</span>
            <span className="hero-stat-source">IEA, 2024</span>
          </div>
          <div className="hero-stat" role="listitem">
            <span className="hero-stat-num" aria-label="112 orașe">112</span>
            <span className="hero-stat-label">Orașe UE spre neutralitate climatică</span>
            <span className="hero-stat-source">EC Mission, 2025</span>
          </div>
          <div className="hero-stat" role="listitem">
            <span className="hero-stat-num" aria-label="75 la sută">75%</span>
            <span className="hero-stat-label">Din energia globală consumată de orașe</span>
            <span className="hero-stat-source">IEA, 2024</span>
          </div>
          <div className="hero-stat" role="listitem">
            <span className="hero-stat-num" aria-label="80 la sută">80%</span>
            <span className="hero-stat-label">Din PIB-ul global generat în orașe</span>
            <span className="hero-stat-source">OECD, 2024</span>
          </div>
          <div className="hero-stat" role="listitem">
            <span className="hero-stat-num accent" aria-label="aproximativ 0,3 grame CO2">~0.3g</span>
            <span className="hero-stat-label">CO₂ per vizită pe acest site</span>
            <span className="hero-stat-source">Mai curat decât 74% din web</span>
          </div>
        </div>
      </section>
    </>
  )
}
