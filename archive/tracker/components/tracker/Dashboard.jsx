import { useMemo } from 'react'
import { useTracker, computeStats, fmtDollar, fmtPct } from '../../lib/tracker'

function StatBlock({ label, value, sub, colored }) {
  const isNeg = typeof value === 'string' && value.startsWith('-')
  return (
    <div className="rounded-xl border border-rule p-4">
      <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-1">{label}</p>
      <p className={`text-xl font-bold font-mono ${colored ? (isNeg ? 'text-coral' : 'text-teal') : 'text-ink'}`}>{value}</p>
      {sub && <p className="text-[11px] text-ink-3 mt-0.5">{sub}</p>}
    </div>
  )
}

function SectionTitle({ children }) {
  return <h2 className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-3">{children}</h2>
}

export default function Dashboard() {
  const { sessions } = useTracker()
  const stats = useMemo(() => computeStats(sessions), [sessions])

  if (!stats) {
    return (
      <div className="text-center py-20 text-ink-3">
        <p className="text-sm">No sessions logged yet.</p>
        <p className="text-xs mt-1">Switch to Session Log and add your first session.</p>
      </div>
    )
  }

  const { totalSessions, totalHours, totalProfit, avgPerSession, avgPerHour, winPct, sorted, liveS, onlineS, byStakes, prepBuckets } = stats
  const chartData = sorted.map(s => s.cumulProfit)
  const min = Math.min(0, ...chartData)
  const max = Math.max(1, ...chartData)
  const range = max - min

  function yPos(v) { return ((max - v) / range * 100).toFixed(2) }

  const linePoints = chartData.map((v, i) => `${(i / Math.max(chartData.length - 1, 1) * 400).toFixed(1)},${yPos(v)}`).join(' ')
  const areaPath = `M 0,${yPos(chartData[0])} ${chartData.map((v, i) => `L ${(i / Math.max(chartData.length - 1, 1) * 400).toFixed(1)},${yPos(v)}`).join(' ')} L 400,120 L 0,120 Z`

  function liveStats(arr) {
    const h = arr.reduce((a, s) => a + s.hours, 0)
    const p = arr.reduce((a, s) => a + s.net, 0)
    const w = arr.filter(s => s.net > 0).length
    return { sessions: arr.length, hours: h, profit: p, hr: h ? p / h : 0, win: arr.length ? w / arr.length : 0 }
  }

  const live = liveStats(liveS)
  const online = liveStats(onlineS)

  return (
    <div className="space-y-10">
      {/* Summary stats */}
      <div>
        <SectionTitle>Summary</SectionTitle>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <StatBlock label="Total Sessions" value={totalSessions} />
          <StatBlock label="Total Hours" value={totalHours.toFixed(1)} />
          <StatBlock label="Total Profit" value={fmtDollar(totalProfit)} colored />
          <StatBlock label="Avg / Session" value={fmtDollar(avgPerSession)} colored />
          <StatBlock label="Avg $/hr" value={fmtDollar(avgPerHour)} colored />
          <StatBlock label="Win %" value={fmtPct(winPct)} sub={`${sessions.filter(s => s.net > 0).length} of ${totalSessions} sessions`} />
        </div>
      </div>

      {/* Cumulative chart */}
      {sorted.length > 1 && (
        <div>
          <SectionTitle>Cumulative Profit</SectionTitle>
          <div className="rounded-xl border border-rule p-4">
            <svg viewBox="0 0 400 120" className="w-full h-36" preserveAspectRatio="none">
              <defs>
                <linearGradient id="trkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5fd0bb" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#5fd0bb" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1={yPos(0)} x2="400" y2={yPos(0)} stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />
              <path d={areaPath} fill="url(#trkGrad)" />
              <polyline points={linePoints} fill="none" stroke="#5fd0bb" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="flex justify-between text-[10px] text-ink-3 mt-2">
              <span>{sorted[0]?.date}</span>
              <span className={totalProfit >= 0 ? 'text-teal font-mono' : 'text-coral font-mono'}>{fmtDollar(totalProfit)}</span>
              <span>{sorted[sorted.length - 1]?.date}</span>
            </div>
          </div>
        </div>
      )}

      {/* Live vs Online */}
      <div>
        <SectionTitle>Live vs Online</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-rule">
                {['', 'Sessions', 'Hours', 'Profit', '$/hr', 'Win %'].map(h => (
                  <th key={h} className="text-left font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 pb-2 pr-8">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[['Live', live], ['Online', online]].map(([label, d]) => (
                <tr key={label} className="border-b border-rule/60">
                  <td className="py-2.5 pr-8 text-ink-2 font-semibold">{label}</td>
                  <td className="py-2.5 pr-8 text-ink-2">{d.sessions}</td>
                  <td className="py-2.5 pr-8 text-ink-2">{d.hours.toFixed(1)}</td>
                  <td className={`py-2.5 pr-8 font-mono ${d.profit >= 0 ? 'text-teal' : 'text-coral'}`}>{fmtDollar(d.profit)}</td>
                  <td className={`py-2.5 pr-8 font-mono ${d.hr >= 0 ? 'text-ink-2' : 'text-coral'}`}>{d.sessions ? fmtDollar(d.hr) : '—'}</td>
                  <td className="py-2.5 pr-8 text-ink-2">{d.sessions ? fmtPct(d.win) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* By stakes */}
      <div>
        <SectionTitle>By Stakes</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-rule">
                {['Stakes', 'Sessions', 'Hours', 'Profit', '$/hr', 'Win %'].map(h => (
                  <th key={h} className="text-left font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 pb-2 pr-8">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(byStakes).sort(([, a], [, b]) => b.profit - a.profit).map(([stakes, d]) => (
                <tr key={stakes} className="border-b border-rule/60">
                  <td className="py-2.5 pr-8 text-ink-2 font-semibold">{stakes}</td>
                  <td className="py-2.5 pr-8 text-ink-2">{d.sessions}</td>
                  <td className="py-2.5 pr-8 text-ink-2">{d.hours.toFixed(1)}</td>
                  <td className={`py-2.5 pr-8 font-mono ${d.profit >= 0 ? 'text-teal' : 'text-coral'}`}>{fmtDollar(d.profit)}</td>
                  <td className={`py-2.5 pr-8 font-mono ${d.hours ? (d.profit / d.hours >= 0 ? 'text-ink-2' : 'text-coral') : 'text-ink-3'}`}>
                    {d.hours ? fmtDollar(d.profit / d.hours) : '—'}
                  </td>
                  <td className="py-2.5 pr-8 text-ink-2">{fmtPct(d.wins / d.sessions)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Prep correlation */}
      <div>
        <SectionTitle>Prep Correlation</SectionTitle>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.entries(prepBuckets).map(([label, arr]) => {
            const p = arr.reduce((a, s) => a + s.net, 0)
            const h = arr.reduce((a, s) => a + s.hours, 0)
            return (
              <div key={label} className="rounded-xl border border-rule p-4">
                <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-2">{label}</p>
                <p className="text-lg font-bold text-ink">{arr.length} <span className="text-xs text-ink-3 font-normal">sessions</span></p>
                {arr.length > 0 && (
                  <p className={`text-sm font-mono mt-1 ${h ? (p / h >= 0 ? 'text-teal' : 'text-coral') : 'text-ink-3'}`}>
                    avg {h ? fmtDollar(p / h) : '—'}/hr
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
