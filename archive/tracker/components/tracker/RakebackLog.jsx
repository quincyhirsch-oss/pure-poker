import { useState, useMemo } from 'react'
import { useTracker, setRakeback, CLUBS, CLUB_KEYS, getWeekEndings, weekLabel, fmtDollar } from '../../lib/tracker'

const INPUT = 'w-full rounded-lg bg-paper-3 border border-rule text-ink px-2 py-1.5 text-sm font-mono focus:outline-none focus:border-teal/50 placeholder-ink-3/60 text-right'

const WEEKS_TO_SHOW = 12

export default function RakebackLog() {
  const { rakeback } = useTracker()
  const weeks = useMemo(() => getWeekEndings(WEEKS_TO_SHOW), [])
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState({})

  function startEdit(weekEnding) {
    const existing = rakeback[weekEnding] || {}
    setDraft(Object.fromEntries(CLUB_KEYS.map(k => [k, existing[k] ?? ''])))
    setEditing(weekEnding)
  }

  function save(weekEnding) {
    const clubs = Object.fromEntries(CLUB_KEYS.map(k => [k, parseFloat(draft[k]) || 0]))
    setRakeback(weekEnding, clubs)
    setEditing(null)
  }

  function rowTotal(weekEnding) {
    const d = rakeback[weekEnding]
    if (!d) return 0
    return CLUB_KEYS.reduce((a, k) => a + (d[k] || 0), 0)
  }

  const grandTotal = weeks.reduce((a, w) => a + rowTotal(w), 0)

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-end">
        <div>
          <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-1">Rakeback</p>
          <p className="text-xs text-ink-3">Click a row to enter weekly rakeback per club.</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3">Total</p>
          <p className={`text-lg font-mono font-bold ${grandTotal >= 0 ? 'text-teal' : 'text-coral'}`}>{fmtDollar(grandTotal)}</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-rule">
              <th className="text-left font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 pb-2 pr-4 w-36">Week</th>
              {CLUBS.map(c => (
                <th key={c} className="text-right font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 pb-2 px-2">{c}</th>
              ))}
              <th className="text-right font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 pb-2 pl-4">Total</th>
            </tr>
          </thead>
          <tbody>
            {weeks.map(w => {
              const isEditing = editing === w
              const total = rowTotal(w)
              const d = rakeback[w]
              const hasData = d && CLUB_KEYS.some(k => d[k])
              return (
                <tr
                  key={w}
                  className={`border-b border-rule/60 ${isEditing ? 'bg-paper-3' : 'hover:bg-paper-2 cursor-pointer'} transition-colors`}
                  onClick={!isEditing ? () => startEdit(w) : undefined}
                >
                  <td className="py-2 pr-4 text-ink-2 text-xs whitespace-nowrap">{weekLabel(w)}</td>
                  {CLUB_KEYS.map((k, i) => (
                    <td key={k} className="py-2 px-2 text-right">
                      {isEditing ? (
                        <input
                          type="number"
                          min="0"
                          step="any"
                          placeholder="0"
                          value={draft[k]}
                          onChange={e => setDraft(d => ({ ...d, [k]: e.target.value }))}
                          className={INPUT}
                          style={{ width: 68 }}
                          onClick={e => e.stopPropagation()}
                        />
                      ) : (
                        <span className={hasData ? (d?.[k] ? 'text-ink-2 font-mono' : 'text-ink-3/70') : 'text-ink-3/70'}>
                          {d?.[k] ? fmtDollar(d[k]) : '—'}
                        </span>
                      )}
                    </td>
                  ))}
                  <td className="py-2 pl-4 text-right">
                    {isEditing ? (
                      <div className="flex gap-1 justify-end" onClick={e => e.stopPropagation()}>
                        <button onClick={() => save(w)} className="font-mono text-[11px] tracking-[0.12em] uppercase bg-ink hover:bg-white text-[#0d0e0f] rounded-full px-3 py-1 transition-all">Save</button>
                        <button onClick={() => setEditing(null)} className="font-mono text-[11px] tracking-[0.12em] uppercase border border-rule text-ink-3 hover:text-ink rounded-full px-3 py-1 transition-all">Cancel</button>
                      </div>
                    ) : (
                      <span className={`font-mono font-bold ${total > 0 ? 'text-teal' : total < 0 ? 'text-coral' : 'text-ink-3/70'}`}>
                        {total ? fmtDollar(total) : '—'}
                      </span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
