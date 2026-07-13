import React, { useState } from "react";
import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";

const D = {"fractalHourly": [{"hour": 0, "p10": 72.9, "p25": 243.9, "median": 430.2, "p75": 635.7, "p90": 865.7, "mean": 456.9}, {"hour": 1, "p10": 99.3, "p25": 210.4, "median": 341.2, "p75": 577.5, "p90": 784.0, "mean": 406.7}, {"hour": 2, "p10": 59.7, "p25": 162.1, "median": 298.9, "p75": 514.3, "p90": 784.1, "mean": 361.9}, {"hour": 3, "p10": 28.7, "p25": 126.4, "median": 260.4, "p75": 532.4, "p90": 777.8, "mean": 343.4}, {"hour": 4, "p10": 6.8, "p25": 92.3, "median": 217.0, "p75": 459.3, "p90": 700.3, "mean": 306.0}, {"hour": 5, "p10": 1.6, "p25": 72.5, "median": 193.9, "p75": 439.0, "p90": 699.1, "mean": 287.8}, {"hour": 6, "p10": 0.0, "p25": 63.7, "median": 189.0, "p75": 406.6, "p90": 668.0, "mean": 275.1}, {"hour": 7, "p10": 0.0, "p25": 44.0, "median": 156.0, "p75": 342.3, "p90": 678.3, "mean": 245.2}, {"hour": 8, "p10": 0.0, "p25": 28.0, "median": 134.6, "p75": 386.8, "p90": 735.6, "mean": 261.2}, {"hour": 9, "p10": 0.2, "p25": 45.1, "median": 183.5, "p75": 471.4, "p90": 835.9, "mean": 301.7}, {"hour": 10, "p10": 0.5, "p25": 52.2, "median": 187.4, "p75": 431.3, "p90": 830.5, "mean": 298.8}, {"hour": 11, "p10": 0.5, "p25": 47.3, "median": 156.6, "p75": 418.7, "p90": 801.8, "mean": 289.1}, {"hour": 12, "p10": 0.0, "p25": 49.4, "median": 142.3, "p75": 414.8, "p90": 862.8, "mean": 279.0}, {"hour": 13, "p10": 2.4, "p25": 40.1, "median": 147.8, "p75": 393.4, "p90": 895.8, "mean": 279.6}, {"hour": 14, "p10": 1.3, "p25": 36.8, "median": 159.3, "p75": 393.4, "p90": 864.8, "mean": 284.1}, {"hour": 15, "p10": 1.1, "p25": 44.5, "median": 174.2, "p75": 401.1, "p90": 922.2, "mean": 301.7}, {"hour": 16, "p10": 1.1, "p25": 60.4, "median": 191.2, "p75": 427.5, "p90": 936.7, "mean": 319.2}, {"hour": 17, "p10": 1.8, "p25": 72.5, "median": 215.4, "p75": 469.2, "p90": 985.8, "mean": 340.0}, {"hour": 18, "p10": 0.0, "p25": 105.5, "median": 221.4, "p75": 517.0, "p90": 1012.7, "mean": 361.9}, {"hour": 19, "p10": 20.4, "p25": 128.0, "median": 272.0, "p75": 610.4, "p90": 1046.6, "mean": 400.2}, {"hour": 20, "p10": 43.5, "p25": 149.4, "median": 348.9, "p75": 726.3, "p90": 1056.4, "mean": 458.7}, {"hour": 21, "p10": 37.8, "p25": 183.5, "median": 478.0, "p75": 809.3, "p90": 1059.4, "mean": 507.6}, {"hour": 22, "p10": 32.3, "p25": 209.3, "median": 529.7, "p75": 825.2, "p90": 1038.1, "mean": 527.6}, {"hour": 23, "p10": 69.1, "p25": 238.5, "median": 494.5, "p75": 748.3, "p90": 975.3, "mean": 506.7}],
"fractalMonthly": [{"month_label": "Apr-Y1", "p10": 0.0, "p25": 25.1, "median": 133.0, "p75": 284.3, "p90": 512.9, "mean": 199.3}, {"month_label": "May-Y1", "p10": 0.0, "p25": 32.8, "median": 157.4, "p75": 415.2, "p90": 718.3, "mean": 265.7}, {"month_label": "Jun-Y1", "p10": 196.5, "p25": 372.2, "median": 620.3, "p75": 885.5, "p90": 1092.5, "mean": 625.8}, {"month_label": "Jul-Y1", "p10": 320.8, "p25": 594.3, "median": 893.6, "p75": 1092.3, "p90": 1167.5, "mean": 806.5}, {"month_label": "Aug-Y1", "p10": 161.0, "p25": 264.8, "median": 493.1, "p75": 783.1, "p90": 1055.3, "mean": 545.1}, {"month_label": "Sep-Y1", "p10": 86.3, "p25": 225.1, "median": 488.2, "p75": 756.2, "p90": 949.5, "mean": 500.4}, {"month_label": "Oct-Y1", "p10": 0.0, "p25": 43.8, "median": 123.9, "p75": 229.8, "p90": 414.5, "mean": 184.1}, {"month_label": "Nov-Y1", "p10": 0.0, "p25": 72.0, "median": 162.4, "p75": 301.1, "p90": 475.4, "mean": 210.8}, {"month_label": "Dec-Y1", "p10": 29.3, "p25": 100.5, "median": 198.6, "p75": 311.3, "p90": 469.5, "mean": 228.2}, {"month_label": "Jan-Y2", "p10": 3.5, "p25": 68.0, "median": 179.1, "p75": 326.6, "p90": 524.8, "mean": 223.2}, {"month_label": "Feb-Y2", "p10": 0.0, "p25": 48.8, "median": 158.8, "p75": 294.2, "p90": 553.2, "mean": 225.2}, {"month_label": "Mar-Y2", "p10": 0.0, "p25": 20.9, "median": 129.9, "p75": 237.6, "p90": 449.7, "mean": 178.0}],
"benchmarkHourly": [{"hour": 0, "p10": 29.0, "p25": 2838.0, "median": 9912.0, "p75": 15266.0, "p90": 18331.0, "mean": 9503.0}, {"hour": 1, "p10": 30.0, "p25": 3750.0, "median": 9990.0, "p75": 15082.0, "p90": 17870.0, "mean": 9536.0}, {"hour": 2, "p10": 32.0, "p25": 4168.0, "median": 10299.0, "p75": 14980.0, "p90": 17705.0, "mean": 9650.0}, {"hour": 3, "p10": 34.0, "p25": 3865.0, "median": 9629.0, "p75": 14708.0, "p90": 17945.0, "mean": 9389.0}, {"hour": 4, "p10": 354.0, "p25": 3433.0, "median": 8230.0, "p75": 13621.0, "p90": 17036.0, "mean": 8621.0}, {"hour": 5, "p10": 138.0, "p25": 2806.0, "median": 7669.0, "p75": 12859.0, "p90": 16194.0, "mean": 8054.0}, {"hour": 6, "p10": -41.0, "p25": 1943.0, "median": 6777.0, "p75": 11824.0, "p90": 15395.0, "mean": 7319.0}, {"hour": 7, "p10": -33.0, "p25": 1479.0, "median": 5820.0, "p75": 10947.0, "p90": 15165.0, "mean": 6704.0}, {"hour": 8, "p10": -89.0, "p25": 489.0, "median": 4131.0, "p75": 10470.0, "p90": 16281.0, "mean": 6084.0}, {"hour": 9, "p10": -104.0, "p25": 37.0, "median": 2937.0, "p75": 9246.0, "p90": 15594.0, "mean": 5369.0}, {"hour": 10, "p10": -86.0, "p25": 36.0, "median": 2735.0, "p75": 8302.0, "p90": 15355.0, "mean": 5065.0}, {"hour": 11, "p10": -72.0, "p25": 31.0, "median": 2367.0, "p75": 7721.0, "p90": 14489.0, "mean": 4809.0}, {"hour": 12, "p10": -43.0, "p25": 33.0, "median": 1659.0, "p75": 6810.0, "p90": 14428.0, "mean": 4468.0}, {"hour": 13, "p10": 12.0, "p25": 51.0, "median": 1773.0, "p75": 7224.0, "p90": 14390.0, "mean": 4509.0}, {"hour": 14, "p10": 23.0, "p25": 154.0, "median": 2098.0, "p75": 7134.0, "p90": 13508.0, "mean": 4522.0}, {"hour": 15, "p10": 27.0, "p25": 262.0, "median": 2730.0, "p75": 7651.0, "p90": 13328.0, "mean": 4765.0}, {"hour": 16, "p10": 27.0, "p25": 370.0, "median": 2911.0, "p75": 7772.0, "p90": 14009.0, "mean": 4946.0}, {"hour": 17, "p10": 27.0, "p25": 232.0, "median": 3334.0, "p75": 7850.0, "p90": 13300.0, "mean": 4979.0}, {"hour": 18, "p10": 28.0, "p25": 536.0, "median": 4281.0, "p75": 8782.0, "p90": 13983.0, "mean": 5521.0}, {"hour": 19, "p10": -5.0, "p25": 408.0, "median": 5018.0, "p75": 10101.0, "p90": 15324.0, "mean": 6099.0}, {"hour": 20, "p10": 20.0, "p25": 741.0, "median": 5513.0, "p75": 12260.0, "p90": 16419.0, "mean": 6901.0}, {"hour": 21, "p10": -18.0, "p25": 874.0, "median": 5904.0, "p75": 12402.0, "p90": 16807.0, "mean": 7109.0}, {"hour": 22, "p10": 27.0, "p25": 1476.0, "median": 7384.0, "p75": 14268.0, "p90": 17386.0, "mean": 8138.0}, {"hour": 23, "p10": 29.0, "p25": 2082.0, "median": 10020.0, "p75": 15170.0, "p90": 17888.0, "mean": 9209.0}],
"benchmarkMonthly": [{"ym": "2024-01", "p10": 28.0, "p25": 40.0, "median": 5096.0, "p75": 12251.0, "p90": 17111.0, "mean": 6732.0}, {"ym": "2024-02", "p10": 29.0, "p25": 948.0, "median": 5342.0, "p75": 13199.0, "p90": 17381.0, "mean": 7236.0}, {"ym": "2024-03", "p10": 29.0, "p25": 1649.0, "median": 6887.0, "p75": 13685.0, "p90": 18447.0, "mean": 8151.0}, {"ym": "2024-04", "p10": 29.0, "p25": 517.0, "median": 3500.0, "p75": 9812.0, "p90": 15321.0, "mean": 5741.0}, {"ym": "2024-05", "p10": 51.0, "p25": 2193.0, "median": 7020.0, "p75": 13690.0, "p90": 17511.0, "mean": 8003.0}, {"ym": "2024-06", "p10": 29.0, "p25": 1380.0, "median": 8909.0, "p75": 15055.0, "p90": 18307.0, "mean": 8853.0}, {"ym": "2024-07", "p10": 29.0, "p25": 36.0, "median": 1982.0, "p75": 9198.0, "p90": 15388.0, "mean": 5045.0}, {"ym": "2024-08", "p10": -103.0, "p25": 361.0, "median": 5242.0, "p75": 13651.0, "p90": 17884.0, "mean": 7332.0}, {"ym": "2024-09", "p10": 191.0, "p25": 3823.0, "median": 9836.0, "p75": 15272.0, "p90": 18372.0, "mean": 9680.0}, {"ym": "2024-10", "p10": -105.0, "p25": -44.0, "median": 1883.0, "p75": 6742.0, "p90": 13401.0, "mean": 4319.0}, {"ym": "2024-11", "p10": 30.0, "p25": 1962.0, "median": 5432.0, "p75": 10309.0, "p90": 15069.0, "mean": 6585.0}, {"ym": "2024-12", "p10": -102.0, "p25": 596.0, "median": 4512.0, "p75": 10163.0, "p90": 15676.0, "mean": 6167.0}, {"ym": "2025-01", "p10": 527.0, "p25": 2714.0, "median": 7116.0, "p75": 12901.0, "p90": 16791.0, "mean": 8003.0}, {"ym": "2025-02", "p10": 70.0, "p25": 1728.0, "median": 7385.0, "p75": 11846.0, "p90": 15521.0, "mean": 7392.0}, {"ym": "2025-03", "p10": -59.0, "p25": 913.0, "median": 4218.0, "p75": 9918.0, "p90": 14309.0, "mean": 5778.0}, {"ym": "2025-04", "p10": -117.0, "p25": 59.0, "median": 1910.0, "p75": 6406.0, "p90": 12259.0, "mean": 4031.0}, {"ym": "2025-05", "p10": 24.0, "p25": 555.0, "median": 3687.0, "p75": 10415.0, "p90": 15516.0, "mean": 5833.0}, {"ym": "2025-06", "p10": 27.0, "p25": 31.0, "median": 3007.0, "p75": 11390.0, "p90": 15863.0, "mean": 5921.0}, {"ym": "2025-07", "p10": 674.0, "p25": 2877.0, "median": 7510.0, "p75": 12924.0, "p90": 16942.0, "mean": 8184.0}, {"ym": "2025-08", "p10": 191.0, "p25": 2775.0, "median": 6856.0, "p75": 12036.0, "p90": 15799.0, "mean": 7475.0}, {"ym": "2025-09", "p10": 28.0, "p25": 1112.0, "median": 6587.0, "p75": 13369.0, "p90": 16993.0, "mean": 7560.0}, {"ym": "2025-10", "p10": 725.0, "p25": 3240.0, "median": 9304.0, "p75": 14859.0, "p90": 18321.0, "mean": 9342.0}, {"ym": "2025-11", "p10": 527.0, "p25": 3193.0, "median": 8151.0, "p75": 14364.0, "p90": 17966.0, "mean": 8816.0}, {"ym": "2025-12", "p10": 36.0, "p25": 1537.0, "median": 5315.0, "p75": 11855.0, "p90": 16179.0, "mean": 7030.0}]};

const INK = "#1b2432";
const PAPER = "#f3efe6";
const AMBER = "#c17817";
const TEAL = "#2c6e6b";
const RUST = "#a13a2c";
const LINE = "#d8d0bd";

// build stacked-area band values: base (invisible), band1 = p25-p75 height, band2a/b = p10-p25 and p75-p90
function prep(rows, xKey) {
  return rows.map(r => ({
    ...r,
    _base: r.p10,
    _lowBand: Math.max(r.p25 - r.p10, 0),
    _midBand: Math.max(r.p75 - r.p25, 0),
    _highBand: Math.max(r.p90 - r.p75, 0),
  }));
}

function Card({ children, style }) {
  return (
    <div style={{ background: "#fffdf8", border: `1px solid ${LINE}`, borderRadius: 3, padding: "20px 22px", ...style }}>
      {children}
    </div>
  );
}

function SectionLabel({ n, children }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: AMBER, letterSpacing: 1 }}>{n}</span>
      <h2 style={{ fontFamily: "'Fraunces', Georgia, serif", fontWeight: 600, fontSize: 20, color: INK, margin: 0 }}>{children}</h2>
    </div>
  );
}

function CustomTooltip({ active, payload, label, unit }) {
  if (!active || !payload || !payload.length) return null;
  const row = payload[0] && payload[0].payload;
  if (!row) return null;
  return (
    <div style={{ background: INK, color: PAPER, padding: "10px 13px", fontSize: 12, fontFamily: "'JetBrains Mono', monospace", borderRadius: 2, lineHeight: 1.6 }}>
      <div style={{ opacity: 0.6, marginBottom: 4 }}>{label}</div>
      <div>p90: {row.p90}{unit}</div>
      <div>p75: {row.p75}{unit}</div>
      <div style={{ color: AMBER }}>median: {row.median}{unit}</div>
      <div style={{ color: TEAL }}>mean: {row.mean}{unit}</div>
      <div>p25: {row.p25}{unit}</div>
      <div>p10: {row.p10}{unit}</div>
    </div>
  );
}

function DistChart({ data, xKey, unit, angled }) {
  const prepped = prep(data);
  return (
    <ResponsiveContainer width="100%" height={320}>
      <ComposedChart data={prepped} margin={{ top: 5, right: 10, left: -10, bottom: angled ? 40 : 0 }}>
        <CartesianGrid stroke={LINE} strokeDasharray="2 4" vertical={false} />
        <XAxis dataKey={xKey} tick={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", fill: "#7a7060" }}
          axisLine={{ stroke: LINE }} tickLine={false}
          angle={angled ? -45 : 0} textAnchor={angled ? "end" : "middle"} interval={0} />
        <YAxis tick={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", fill: "#7a7060" }}
          axisLine={false} tickLine={false} label={{ value: unit, position: "insideTopLeft", offset: -5, fontSize: 10, fill: "#7a7060" }} />
        <Tooltip content={<CustomTooltip unit={" " + unit} />} />
        <Area dataKey="_base" stackId="a" stroke="none" fill="transparent" isAnimationActive={false} />
        <Area dataKey="_lowBand" stackId="a" stroke="none" fill={TEAL} fillOpacity={0.12} isAnimationActive={false} name="p10\u2013p25" />
        <Area dataKey="_midBand" stackId="a" stroke="none" fill={TEAL} fillOpacity={0.30} isAnimationActive={false} name="p25\u2013p75 (IQR)" />
        <Area dataKey="_highBand" stackId="a" stroke="none" fill={TEAL} fillOpacity={0.12} isAnimationActive={false} name="p75\u2013p90" />
        <Line dataKey="median" stroke={AMBER} strokeWidth={2.5} dot={false} name="Median" />
        <Line dataKey="mean" stroke={INK} strokeWidth={1.5} strokeDasharray="4 3" dot={false} name="Mean" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

export default function Dashboard() {
  const [site, setSite] = useState("fractal");

  return (
    <div style={{ background: PAPER, minHeight: "100vh", padding: "36px 28px 60px", fontFamily: "'Inter', -apple-system, sans-serif", color: INK }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        .toggle-btn { transition: all .15s ease; cursor: pointer; }
      `}</style>

      <div style={{ maxWidth: 1080, margin: "0 auto" }}>

        <div style={{ marginBottom: 30, borderBottom: `2px solid ${INK}`, paddingBottom: 18 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: AMBER, letterSpacing: 2, marginBottom: 6 }}>
            WIND GENERATION — FULL DISTRIBUTION VIEW
          </div>
          
          <p style={{ fontSize: 14, color: "#5a5145", marginTop: 8, maxWidth: 700 }}>
            Each band shows p10–p90 (light) and the interquartile range p25–p75 (dark), with median (amber) and mean (dashed) lines.
            Benchmark site is now one combined total, summed across whichever of the 29 turbines actually reported at each 15-min mark.
          </p>
        </div>

        {/* NULL HANDLING NOTE */}
        <Card style={{ marginBottom: 20, borderLeft: `4px solid ${RUST}` }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: RUST, marginBottom: 6 }}>HOW MISSING DATA WAS HANDLED</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>
            No zero-filling anywhere. Where a turbine has no reading at a given timestamp, that cell is left empty (NaN) rather than treated as 0 kW.
            The combined site total = sum of whichever turbines actually reported at that moment. On average <b>27.8 of 29</b> turbines report per timestamp,
            but it ranges as low as 1. This means the combined total can dip slightly whenever a turbine or two drops out of reporting — that dip
            reflects a reporting gap, not necessarily a real drop in wind. Worth keeping in mind when reading the bands below, especially the p10 line
            near-zero at midday — some of that is genuine low wind, some is a period with very few turbines reporting.
          </p>
        </Card>

        {/* SITE TOGGLE */}
        <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
          {[["fractal","Fractal site"],["benchmark","Benchmark site (29 turbines combined)"]].map(([v,l]) => (
            <div key={v} onClick={() => setSite(v)} className="toggle-btn" style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 11, padding: "7px 14px",
              border: `1px solid ${INK}`, borderRadius: 2,
              background: site === v ? INK : "transparent", color: site === v ? PAPER : INK
            }}>{l}</div>
          ))}
        </div>

        {site === "fractal" ? (
          <>
            <Card style={{ marginBottom: 20 }}>
              <SectionLabel n="01">Fractal — hourly distribution (kW)</SectionLabel>
              <p style={{ fontSize: 13, color: "#5a5145", margin: "6px 0 14px" }}>
                All 365 days' hour-0 readings pooled into one box, hour-1 into another, etc. Single turbine/site — no combining needed.
              </p>
              <DistChart data={D.fractalHourly} xKey="hour" unit="kW" />
            </Card>
            <Card>
              <SectionLabel n="02">Fractal — monthly distribution (kW)</SectionLabel>
              <p style={{ fontSize: 13, color: "#5a5145", margin: "6px 0 14px" }}>
                Labeled Y1/Y2 since the file has no calendar year — the fiscal year runs Apr(Y1) through Mar(Y2).
              </p>
              <DistChart data={D.fractalMonthly} xKey="month_label" unit="kW" angled />
            </Card>
          </>
        ) : (
          <>
            <Card style={{ marginBottom: 20 }}>
              <SectionLabel n="01">Benchmark — hourly distribution, combined site total (kW)</SectionLabel>
              <p style={{ fontSize: 13, color: "#5a5145", margin: "6px 0 14px" }}>
                29 turbines summed per 15-min timestamp (missing turbines excluded, not zero-filled), then pooled by hour of day across both years.
              </p>
              <DistChart data={D.benchmarkHourly} xKey="hour" unit="kW" />
            </Card>
            <Card>
              <SectionLabel n="02">Benchmark — monthly distribution, combined site total (kW)</SectionLabel>
              <p style={{ fontSize: 13, color: "#5a5145", margin: "6px 0 14px" }}>
                Real Year-Month labels (2024-01 → 2025-12), since this file has actual dates.
              </p>
              <DistChart data={D.benchmarkMonthly} xKey="ym" unit="kW" angled />
            </Card>
          </>
        )}

      </div>
    </div>
  );
}
