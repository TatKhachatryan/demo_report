import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  ReferenceLine,
  Legend,
} from 'recharts';

const C = {
  navy: '#136f63',
  lavender: '#bfd7ea',
  teal: '#136f63',
  pink: '#f34213',
  purple: '#1a9687',
  amber: '#b8d430',
  coral: '#f34213',
  bg: '#fefffe',
  card: '#ffffff',
  border: '#d6e2e0',
  muted: '#5a7a74',
  light: '#eef4f2',
  accent: '#e0ff4f',
};

const PRODUCTS = [
  'Alpine Sweater',
  'Ember Dress',
  'Riviera Blazer',
  'Sienna Trousers',
  'Luna Blouse',
];
const PROD_COLORS = {
  'Alpine Sweater': '#136f63',
  'Ember Dress': '#f34213',
  'Riviera Blazer': '#6aafc7',
  'Sienna Trousers': '#b8d430',
  'Luna Blouse': '#1a9687',
};

const SANKEY_FLOWS = [
  { s: 0, t: 0, v: 350 },
  { s: 0, t: 1, v: 95 },
  { s: 0, t: 3, v: 80 },
  { s: 0, t: 2, v: 60 },
  { s: 0, t: 4, v: 45 },
  { s: 1, t: 1, v: 310 },
  { s: 1, t: 0, v: 105 },
  { s: 1, t: 4, v: 70 },
  { s: 1, t: 3, v: 55 },
  { s: 1, t: 2, v: 45 },
  { s: 2, t: 2, v: 240 },
  { s: 2, t: 3, v: 75 },
  { s: 2, t: 0, v: 55 },
  { s: 2, t: 1, v: 50 },
  { s: 2, t: 4, v: 30 },
  { s: 3, t: 3, v: 200 },
  { s: 3, t: 0, v: 70 },
  { s: 3, t: 1, v: 40 },
  { s: 3, t: 2, v: 35 },
  { s: 3, t: 4, v: 25 },
  { s: 4, t: 4, v: 150 },
  { s: 4, t: 1, v: 55 },
  { s: 4, t: 0, v: 50 },
  { s: 4, t: 2, v: 25 },
  { s: 4, t: 3, v: 20 },
];

const PERCENTILE_DATA = [
  { p: 'p10', online: 4, omni: 3, instore: 5 },
  { p: 'p20', online: 8, omni: 5, instore: 9 },
  { p: 'p30', online: 16, omni: 9, instore: 18 },
  { p: 'p40', online: 30, omni: 15, instore: 32 },
  { p: 'p50', online: 58, omni: 28, instore: 62 },
  { p: 'p60', online: 98, omni: 52, instore: 105 },
  { p: 'p70', online: 160, omni: 95, instore: 170 },
  { p: 'p80', online: 248, omni: 162, instore: 255 },
  { p: 'p90', online: 380, omni: 290, instore: 375 },
  { p: 'p99', online: 590, omni: 510, instore: 595 },
];

const REPEAT_RATES = [
  { step: '1st → 2nd', client: 28, peer: 20, label: 'First repeat' },
  { step: '2nd → 3rd', client: 42, peer: 33, label: 'Second repeat' },
  { step: '3rd → 4th', client: 52, peer: 43, label: 'Third repeat' },
  { step: '4th → 5th', client: 61, peer: 50, label: 'Fourth repeat' },
];

const CATEGORY_DATA = [
  { cat: 'Dresses', p1: 24.5, p2: 22.1 },
  { cat: 'Knitwear', p1: 21.8, p2: 20.3 },
  { cat: 'Trousers', p1: 15.2, p2: 16.8 },
  { cat: 'Outerwear', p1: 13.5, p2: 14.2 },
  { cat: 'Tops', p1: 12.1, p2: 11.5 },
  { cat: 'Footwear', p1: 7.8, p2: 8.5 },
  { cat: 'Accessories', p1: 5.4, p2: 6.1 },
  { cat: 'Bags', p1: 4.2, p2: 4.8 },
];

const TABS = [
  { id: 'journey', label: 'Product journeys', icon: '→' },
  { id: 'time', label: 'Time to repeat', icon: '◷' },
  { id: 'funnel', label: 'Repeat funnel', icon: '▽' },
  { id: 'categories', label: 'Category mix', icon: '▤' },
];

function SankeyChart() {
  const [hover, setHover] = useState(null);
  const W = 700,
    H = 380,
    barW = 24,
    gap = 6;
  const leftX = 140,
    rightX = W - 140;

  const layout = useMemo(() => {
    const srcTotals = PRODUCTS.map((_, i) =>
      SANKEY_FLOWS.filter((f) => f.s === i).reduce((a, f) => a + f.v, 0)
    );
    const tgtTotals = PRODUCTS.map((_, i) =>
      SANKEY_FLOWS.filter((f) => f.t === i).reduce((a, f) => a + f.v, 0)
    );
    const totalFlow = srcTotals.reduce((a, v) => a + v, 0);
    const avail = H - (PRODUCTS.length - 1) * gap;

    let ly = 0;
    const leftBars = PRODUCTS.map((p, i) => {
      const h = Math.max((srcTotals[i] / totalFlow) * avail, 2);
      const bar = { product: p, idx: i, y: ly, h };
      ly += h + gap;
      return bar;
    });

    let ry = 0;
    const rightBars = PRODUCTS.map((p, i) => {
      const h = Math.max((tgtTotals[i] / totalFlow) * avail, 2);
      const bar = { product: p, idx: i, y: ry, h };
      ry += h + gap;
      return bar;
    });

    const srcOff = srcTotals.map(() => 0);
    const tgtOff = tgtTotals.map(() => 0);

    const paths = SANKEY_FLOWS.map((f) => {
      const sb = leftBars[f.s],
        tb = rightBars[f.t];
      const fh = (f.v / totalFlow) * avail;
      const sy = sb.y + (srcOff[f.s] / srcTotals[f.s]) * sb.h;
      const ty = tb.y + (tgtOff[f.t] / tgtTotals[f.t]) * tb.h;
      const sh = (f.v / srcTotals[f.s]) * sb.h;
      const th = (f.v / tgtTotals[f.t]) * tb.h;
      srcOff[f.s] += f.v;
      tgtOff[f.t] += f.v;

      const x1 = leftX + barW,
        x2 = rightX;
      const cx = (x1 + x2) / 2;
      const d = `M${x1},${sy} C${cx},${sy} ${cx},${ty} ${x2},${ty} L${x2},${
        ty + th
      } C${cx},${ty + th} ${cx},${sy + sh} ${x1},${sy + sh} Z`;

      return { ...f, d, sy, sh, ty, th, color: PROD_COLORS[PRODUCTS[f.s]] };
    });

    return { leftBars, rightBars, paths };
  }, []);

  return (
    <div>
      <div
        style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}
      >
        {PRODUCTS.map((p) => (
          <div
            key={p}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: C.muted,
              cursor: 'pointer',
              opacity: hover && hover !== p ? 0.4 : 1,
              transition: 'opacity 0.3s',
            }}
            onMouseEnter={() => setHover(p)}
            onMouseLeave={() => setHover(null)}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 2,
                background: PROD_COLORS[p],
              }}
            />
            {p}
          </div>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        style={{ overflow: 'visible' }}
      >
        {layout.paths.map((p, i) => (
          <path
            key={i}
            d={p.d}
            fill={p.color}
            opacity={
              hover
                ? hover === PRODUCTS[p.s] || hover === PRODUCTS[p.t]
                  ? 0.55
                  : 0.06
                : 0.3
            }
            style={{ transition: 'opacity 0.3s', cursor: 'pointer' }}
            onMouseEnter={() => setHover(PRODUCTS[p.s])}
            onMouseLeave={() => setHover(null)}
          />
        ))}
        {layout.leftBars.map((b) => (
          <g key={'l' + b.idx}>
            <rect
              x={leftX}
              y={b.y}
              width={barW}
              height={b.h}
              rx={4}
              fill={PROD_COLORS[b.product]}
              opacity={hover ? (hover === b.product ? 1 : 0.25) : 0.85}
              style={{ transition: 'opacity 0.3s', cursor: 'pointer' }}
              onMouseEnter={() => setHover(b.product)}
              onMouseLeave={() => setHover(null)}
            />
            <text
              x={leftX - 10}
              y={b.y + b.h / 2}
              textAnchor="end"
              dominantBaseline="central"
              style={{
                fontSize: 12,
                fill: hover === b.product ? C.navy : C.muted,
                fontWeight: hover === b.product ? 500 : 400,
                transition: 'fill 0.3s',
              }}
            >
              {b.product}
            </text>
          </g>
        ))}
        {layout.rightBars.map((b) => (
          <g key={'r' + b.idx}>
            <rect
              x={rightX}
              y={b.y}
              width={barW}
              height={b.h}
              rx={4}
              fill={PROD_COLORS[b.product]}
              opacity={hover ? (hover === b.product ? 1 : 0.25) : 0.85}
              style={{ transition: 'opacity 0.3s', cursor: 'pointer' }}
              onMouseEnter={() => setHover(b.product)}
              onMouseLeave={() => setHover(null)}
            />
            <text
              x={rightX + barW + 10}
              y={b.y + b.h / 2}
              textAnchor="start"
              dominantBaseline="central"
              style={{
                fontSize: 12,
                fill: hover === b.product ? C.navy : C.muted,
                fontWeight: hover === b.product ? 500 : 400,
                transition: 'fill 0.3s',
              }}
            >
              {b.product}
            </text>
          </g>
        ))}
        <text
          x={leftX + barW / 2}
          y={H + 20}
          textAnchor="middle"
          style={{ fontSize: 11, fill: C.muted, fontWeight: 500 }}
        >
          1st order
        </text>
        <text
          x={rightX + barW / 2}
          y={H + 20}
          textAnchor="middle"
          style={{ fontSize: 11, fill: C.muted, fontWeight: 500 }}
        >
          2nd order
        </text>
      </svg>
      <p
        style={{ fontSize: 13, color: C.muted, marginTop: 20, lineHeight: 1.6 }}
      >
        Hover over a product to trace where customers go next. Repeat purchases
        of the same product dominate across all categories, with Alpine Sweater
        and Ember Dress showing the strongest cross-selling patterns.
      </p>
    </div>
  );
}

function TimeToRepeat() {
  const [channels, setChannels] = useState({
    online: true,
    omni: true,
    instore: true,
  });
  const channelConfig = [
    { key: 'online', label: 'Online', color: C.amber },
    { key: 'omni', label: 'Omnichannel', color: C.coral },
    { key: 'instore', label: 'In-store', color: C.navy },
  ];

  return (
    <div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
        {channelConfig.map((ch) => (
          <label
            key={ch.key}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              color: channels[ch.key] ? C.navy : C.muted,
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <div
              onClick={() =>
                setChannels((prev) => ({ ...prev, [ch.key]: !prev[ch.key] }))
              }
              style={{
                width: 16,
                height: 16,
                borderRadius: 4,
                border: `2px solid ${ch.color}`,
                background: channels[ch.key] ? ch.color : 'transparent',
                transition: 'background 0.2s',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {channels[ch.key] && (
                <span style={{ color: '#fff', fontSize: 10, fontWeight: 700 }}>
                  ✓
                </span>
              )}
            </div>
            {ch.label}
          </label>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={340}>
        <LineChart
          data={PERCENTILE_DATA}
          margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
          <XAxis
            dataKey="p"
            tick={{ fontSize: 12, fill: C.muted }}
            axisLine={{ stroke: C.border }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: C.muted }}
            axisLine={{ stroke: C.border }}
            tickLine={false}
            label={{
              value: 'Days',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: 12, fill: C.muted },
            }}
          />
          <Tooltip
            contentStyle={{
              fontSize: 12,
              borderRadius: 8,
              border: `1px solid ${C.border}`,
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
            formatter={(val, name) => [
              `${val} days`,
              name === 'online'
                ? 'Online'
                : name === 'omni'
                ? 'Omnichannel'
                : 'In-store',
            ]}
          />
          {channelConfig.map(
            (ch) =>
              channels[ch.key] && (
                <Line
                  key={ch.key}
                  type="monotone"
                  dataKey={ch.key}
                  stroke={ch.color}
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: ch.color, stroke: '#fff', strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              )
          )}
        </LineChart>
      </ResponsiveContainer>
      <p
        style={{ fontSize: 13, color: C.muted, marginTop: 12, lineHeight: 1.6 }}
      >
        Omnichannel customers consistently convert faster across all percentiles
        — the median omnichannel customer makes their second purchase in 28 days
        vs. 58 days for online-only. This gap widens dramatically at the upper
        percentiles.
      </p>
    </div>
  );
}

function RepeatFunnel() {
  const maxWidth = 100;
  return (
    <div>
      <div style={{ display: 'flex', gap: 24, marginBottom: 16 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 2,
              background: C.navy,
            }}
          />{' '}
          Brand
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 2,
              background: C.lavender,
            }}
          />{' '}
          Brand's Peer group
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {REPEAT_RATES.map((r, i) => (
          <div key={i}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 6,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 500, color: C.navy }}>
                {r.step}
              </span>
              <span style={{ fontSize: 12, color: C.muted }}>{r.label}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div
                style={{
                  position: 'relative',
                  height: 32,
                  background: C.light,
                  borderRadius: 6,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${r.client}%`,
                    background: C.navy,
                    borderRadius: 6,
                    transition: 'width 0.8s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: 10,
                  }}
                >
                  <span
                    style={{ fontSize: 13, fontWeight: 500, color: '#fff' }}
                  >
                    {r.client}%
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: 'relative',
                  height: 24,
                  background: C.light,
                  borderRadius: 5,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${r.peer}%`,
                    background: C.lavender,
                    borderRadius: 5,
                    transition: 'width 0.8s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: 10,
                  }}
                >
                  <span
                    style={{ fontSize: 12, fontWeight: 500, color: C.navy }}
                  >
                    {r.peer}%
                  </span>
                </div>
              </div>
            </div>
            {i < REPEAT_RATES.length - 1 && (
              <div
                style={{
                  textAlign: 'center',
                  margin: '4px 0',
                  color: C.border,
                }}
              >
                ↓
              </div>
            )}
          </div>
        ))}
      </div>
      <p
        style={{ fontSize: 13, color: C.muted, marginTop: 20, lineHeight: 1.6 }}
      >
        The brand consistently outperforms peers at every stage. The gap is
        widest at first repeat (+8pp), suggesting stronger acquisition quality.
        Rates improve with each subsequent order for both — loyal customers
        become increasingly likely to return.
      </p>
    </div>
  );
}

function CategoryMix() {
  return (
    <div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 2,
              background: C.lavender,
            }}
          />{' '}
          2024
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 2,
              background: C.navy,
            }}
          />{' '}
          2025
        </div>
      </div>
      <ResponsiveContainer width="100%" height={360}>
        <BarChart
          data={CATEGORY_DATA}
          margin={{ top: 10, right: 10, bottom: 40, left: 10 }}
          barGap={2}
          barCategoryGap="20%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={C.border}
            vertical={false}
          />
          <XAxis
            dataKey="cat"
            tick={{ fontSize: 12, fill: C.muted }}
            axisLine={{ stroke: C.border }}
            tickLine={false}
            angle={-25}
            textAnchor="end"
          />
          <YAxis
            tick={{ fontSize: 12, fill: C.muted }}
            axisLine={{ stroke: C.border }}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
            label={{
              value: 'Share of first orders',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: 12, fill: C.muted },
              offset: -5,
            }}
          />
          <Tooltip
            contentStyle={{
              fontSize: 12,
              borderRadius: 8,
              border: `1px solid ${C.border}`,
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
            formatter={(val) => [`${val}%`]}
          />
          <Bar
            dataKey="p1"
            name="2024"
            fill={C.lavender}
            radius={[3, 3, 0, 0]}
          />
          <Bar dataKey="p2" name="2025" fill={C.navy} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p
        style={{ fontSize: 13, color: C.muted, marginTop: 12, lineHeight: 1.6 }}
      >
        Dresses and Knitwear remain the dominant first-order categories but show
        slight year-over-year decline, while Trousers, Outerwear, and
        Accessories are gaining share — suggesting a diversifying acquisition
        base.
      </p>
    </div>
  );
}

const CONTENT = {
  journey: SankeyChart,
  time: TimeToRepeat,
  funnel: RepeatFunnel,
  categories: CategoryMix,
};

export default function ProductJourneyDashboard() {
  const [tab, setTab] = useState('journey');
  const ActivePanel = CONTENT[tab];

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap');`}</style>
      <div
        style={{
          fontFamily: "'Outfit', sans-serif",
          background: C.bg,
          minHeight: '100vh',
          padding: '32px 24px',
          color: C.navy,
        }}
      >
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 3,
                  borderRadius: 2,
                  background: C.pink,
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: C.muted,
                  letterSpacing: 1.5,
                  textTransform: 'uppercase',
                }}
              >
                Tatevik Khachatryan Portfolio Demo
              </span>
            </div>
            <h1
              style={{
                fontSize: 28,
                fontWeight: 600,
                margin: '0 0 8px',
                letterSpacing: -0.5,
                color: C.navy,
              }}
            >
              Product Journey Analytics
            </h1>
            <p
              style={{
                fontSize: 15,
                color: C.muted,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Interactive dashboard exploring customer purchase patterns, repeat
              behavior, and category trends for a fictional fashion retailer
              (built with synthetic data).
            </p>
          </div>

          {/* Tabs */}
          <div
            style={{
              display: 'flex',
              gap: 4,
              marginBottom: 28,
              borderBottom: `1px solid ${C.border}`,
              paddingBottom: 0,
            }}
          >
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  padding: '10px 16px',
                  fontSize: 13,
                  fontWeight: tab === t.id ? 500 : 400,
                  fontFamily: 'inherit',
                  color: tab === t.id ? C.navy : C.muted,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  borderBottom:
                    tab === t.id
                      ? `2px solid ${C.pink}`
                      : '2px solid transparent',
                  marginBottom: -1,
                  transition: 'all 0.2s',
                }}
              >
                <span style={{ marginRight: 6 }}>{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>

          {/* Content card */}
          <div
            style={{
              background: C.card,
              borderRadius: 12,
              padding: '28px 28px 24px',
              border: `1px solid ${C.border}`,
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            <h2
              style={{
                fontSize: 16,
                fontWeight: 500,
                margin: '0 0 20px',
                color: C.navy,
              }}
            >
              {TABS.find((t) => t.id === tab)?.label}
            </h2>
            <ActivePanel />
          </div>

          {/* Footer */}
          <div
            style={{
              marginTop: 24,
              fontSize: 12,
              color: C.muted,
              textAlign: 'center',
            }}
          >
            Built with React and Recharts - synthetic data, example for real CRM
            analysis project
          </div>
        </div>
      </div>
    </>
  );
}
