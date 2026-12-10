import { site } from '../../data/site.js';
import SectionHead, { Icon } from '../ui/SectionHead.jsx';
import Reveal from '../ui/Reveal.jsx';
import useCountUp from '../../hooks/useCountUp.js';

function Stat({ prefix, value, dec = 0, suffix, label }) {
  const [ref, v] = useCountUp(value);
  return (
    <div ref={ref} className="rstat">
      <strong>
        {prefix}
        {v.toFixed(dec)}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

/* ---------- chart panels ---------- */
const RANKS = [18.5, 17, 16, 13, 10.5, 8, 5.5, 3, 1.5, 1];

function RankChart() {
  const W = 420;
  const H = 230;
  const L = 44;
  const T = 16;
  const B = 28;
  const R = 16;
  const x = (i) => L + (i * (W - L - R)) / (RANKS.length - 1);
  const y = (r) => T + ((r - 1) / 19) * (H - T - B);
  const pts = RANKS.map((r, i) => [x(i), y(r)]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${x(RANKS.length - 1)} ${H - B} L${L} ${H - B} Z`;
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Rank climbing to position one">
      <defs>
        <linearGradient id="rk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a3e35c" stopOpacity=".45" />
          <stop offset="1" stopColor="#a3e35c" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[1, 5, 10, 15, 20].map((r) => (
        <g key={r}>
          <line x1={L} x2={W - R} y1={y(r)} y2={y(r)} className="chart__grid" />
          <text x={L - 10} y={y(r) + 4} textAnchor="end" className="chart__ax">
            #{r}
          </text>
        </g>
      ))}
      <path d={area} fill="url(#rk)" className="chart__area" />
      <path d={line} className="chart__line" pathLength="1" />
      <circle cx={last[0]} cy={last[1]} r="9" className="chart__halo" />
      <circle cx={last[0]} cy={last[1]} r="5" className="chart__dot" />
    </svg>
  );
}

const PINS = [
  [70, 60, 3],
  [130, 100, 2],
  [200, 55, 3],
  [250, 120, 2],
  [310, 75, 3],
  [160, 160, 3],
  [95, 150, 2],
  [285, 170, 3],
  [225, 90, 1],
  [350, 130, 2],
];

function MapChart() {
  return (
    <svg viewBox="0 0 420 230" className="chart" role="img" aria-label="Map pack pins">
      <g className="chart__mapgrid">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 52} x2={i * 52} y1="0" y2="230" />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`h${i}`} x1="0" x2="420" y1={i * 52} y2={i * 52} />
        ))}
      </g>
      <path d="M0 190 C90 150 150 210 240 160 S380 120 420 150" className="chart__road" />
      {PINS.map(([cx, cy, rank], i) => (
        <g key={i} className={`pin ${rank === 1 ? 'is-top' : ''}`} style={{ '--d': `${i * 90}ms` }}>
          <circle cx={cx} cy={cy} r={rank === 1 ? 15 : 11} />
          <text x={cx} y={cy + 4} textAnchor="middle">
            {rank}
          </text>
        </g>
      ))}
    </svg>
  );
}

function FunnelChart() {
  const bars = [
    ['Sessions', 100, ''],
    ['View item', 72, ''],
    ['Add to cart', 41, ''],
    ['Checkout', 30, ''],
    ['Purchase', 22, 'is-orange'],
  ];
  return (
    <div className="funnel" role="img" aria-label="Ecommerce funnel">
      {bars.map(([l, w, c], i) => (
        <div key={l} className="funnel__row" style={{ '--d': `${i * 110}ms` }}>
          <span>{l}</span>
          <i className={c} style={{ '--w': `${w}%` }} />
        </div>
      ))}
      <p className="funnel__lost">25% lost at checkout</p>
    </div>
  );
}

function CompareChart({ bars }) {
  return (
    <div className="funnel" role="img" aria-label="Before and after">
      {bars.map(([l, a, b], i) => {
        const max = Math.max(a, b);
        return (
          <div key={l} className="cmp">
            <p className="mono">{l}</p>
            <div className="funnel__row" style={{ '--d': `${i * 120}ms` }}>
              <span>Before · {a.toLocaleString()}</span>
              <i style={{ '--w': `${(a / max) * 100}%`, opacity: 0.55 }} />
            </div>
            <div className="funnel__row" style={{ '--d': `${i * 120 + 160}ms` }}>
              <span>After · {b.toLocaleString()}</span>
              <i style={{ '--w': `${(b / max) * 100}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Case({ c, flip }) {
  return (
    <Reveal className={`case ${flip ? 'is-flip' : ''}`}>
      <div className="case__chart dots-bg">
        <div className="case__top">
          <span>{c.chartLabel}</span>
          <strong>{c.chartBig}</strong>
        </div>
        {c.kind === 'rank' && <RankChart />}
        {c.kind === 'map' && <MapChart />}
        {c.kind === 'funnel' && <FunnelChart />}
        {c.kind === 'compare' && <CompareChart bars={c.bars} />}
        {c.kind === 'soon' && <p className="case__soon mono">Metrics to be added</p>}
        {c.chartNote && <p className="case__note">{c.chartNote}</p>}
      </div>

      <div className="case__text">
        <span className="pill-tag pill-tag--soft">{c.tag}</span>
        <h3 className="h3">{c.title}</h3>
        <h4 className="mono">The challenge</h4>
        <p>{c.challenge}</p>
        <h4 className="mono">The strategy</h4>
        <p>{c.strategy}</p>
        <ul className="wins">
          {c.wins.map((w) => (
            <li key={w}>
              <b>
                <Icon name="check" size={13} stroke={3} />
              </b>
              {w}
            </li>
          ))}
        </ul>
        <p className="case__client mono">{c.client}</p>
      </div>
    </Reveal>
  );
}

export default function Results() {
  const r = site.results;
  return (
    <section id="results" className="section">
      <div className="container">
        <SectionHead num="03" eyebrow={r.eyebrow} title={r.title} lead={r.lead} />

        <Reveal className="terms">
          {r.headTerms.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </Reveal>

        <div className="rstats">
          {r.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>

        <div className="cases">
          {r.cases.map((c, i) => (
            <Case key={c.title} c={c} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}