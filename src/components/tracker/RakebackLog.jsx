import { useState, useMemo } from 'react'
import { useTracker, setRakeback, CLUBS, CLUB_KEYS, getWeekEndings, weekLabel, fmtDollar } from '../../lib/tracker'

const INPUT = 'w-full bg-white/[0.04] border border-white/[0.08] text-white px-2 py-1.5 text-sm font-mono focus:outline-none focus:border-blue-600/50 placeholder-gray-700 text-right'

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
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-gray-600 mb-1">Rakeback</p>
          <p className="text-xs text-gray-600">Click a row to enter weekly rakeback per club.</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold tracking-widest uppercase text-gray-600">Total</p>
          <p className={`text-lg font-mono font-bold ${grandTotal >= 0 ? 'text-blue-400' : 'text-red-400'}`}>{fmtDollar(grandTotal)}</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-white/[0.07]">
              <th className="text-left text-[10px] font-bold tracking-widest uppercase text-gray-600 pb-2 pr-4 w-36">Week</th>
              {CLUBS.map(c => (
                <th key={c} className="text-right text-[10px] font-bold tracking-widest uppercase text-gray-600 pb-2 px-2">{c}</th>
              ))}
              <th className="text-right text-[10px] font-bold tracking-widest uppercase text-gray-600 pb-2 pl-4">Total</th>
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
                  className={`border-b border-white/[0.04] ${isEditing ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02] cursor-pointer'} transition-colors`}
                  onClick={!isEditing ? () => startEdit(w) : undefined}
                >
                  <td className="py-2 pr-4 text-gray-400 text-xs whitespace-nowrap">{weekLabel(w)}</td>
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
                        <span className={hasData ? (d?.[k] ? 'text-gray-300 font-mono' : 'text-gray-700') : 'text-gray-700'}>
                          {d?.[k] ? fmtDollar(d[k]) : '—'}
                        </span>
                      )}
                    </td>
                  ))}
                  <td className="py-2 pl-4 text-right">
                    {isEditing ? (
                      <div className="flex gap-1 justify-end" onClick={e => e.stopPropagation()}>
                        <button onClick={() => save(w)} className="text-[10px] font-bold tracking-widest uppercase bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 transition-all">Save</button>
                        <button onClick={() => setEditing(null)} className="text-[10px] font-bold tracking-widest uppercase border border-white/10 text-gray-500 hover:text-gray-300 px-3 py-1 transition-all">Cancel</button>
                      </div>
                    ) : (
                      <span className={`font-mono font-bold ${total > 0 ? 'text-blue-400' : total < 0 ? 'text-red-400' : 'text-gray-700'}`}>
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
