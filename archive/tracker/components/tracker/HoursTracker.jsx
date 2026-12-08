import { useState, useMemo } from 'react'
import { CheckCircle2, Circle, TrendingUp } from 'lucide-react'
import { useTracker, setHoursLog, setStartingGoal, getWeekEndings, weekLabel } from '../../lib/tracker'

const WEEKS = 12
const CAP = 40

const INPUT = 'w-24 rounded-lg bg-paper-3 border border-rule text-ink px-2 py-1 text-sm font-mono focus:outline-none focus:border-teal/50 text-right'

export default function HoursTracker() {
  const { hoursGoal } = useTracker()
  const { start, log } = hoursGoal
  const weeks = useMemo(() => getWeekEndings(WEEKS), [])
  const [editGoal, setEditGoal] = useState(false)
  const [goalDraft, setGoalDraft] = useState(String(start))
  const [editingWeek, setEditingWeek] = useState(null)
  const [hoursDraft, setHoursDraft] = useState('')

  // Goal ladder for each week (newest first in the weeks array, so we need to reverse)
  const reversed = [...weeks].reverse() // oldest first
  const goals = reversed.map((_, i) => Math.min(start + i, CAP))
  // Map weekEnding → goal
  const goalMap = Object.fromEntries(reversed.map((w, i) => [w, goals[i]]))

  function saveGoal() {
    const v = parseInt(goalDraft)
    if (!isNaN(v) && v > 0) setStartingGoal(v)
    setEditGoal(false)
  }

  function startEditWeek(w) {
    setHoursDraft(String(log[w] ?? ''))
    setEditingWeek(w)
  }

  function saveHours(w) {
    const v = parseFloat(hoursDraft)
    setHoursLog(w, isNaN(v) ? 0 : v)
    setEditingWeek(null)
  }

  const totalHours = Object.values(log).reduce((a, v) => a + (v || 0), 0)
  const weeksHit = weeks.filter(w => (log[w] || 0) >= (goalMap[w] || 0)).length

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-6 items-start justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-1">Weekly Hours Ladder</p>
          <p className="text-xs text-ink-3">Goal increases by 1 hr each week, capped at {CAP} hrs.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="rounded-xl border border-rule px-4 py-3 text-center">
            <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3">Weeks Hit</p>
            <p className="text-xl font-bold text-ink">{weeksHit}<span className="text-xs text-ink-3 font-normal">/{WEEKS}</span></p>
          </div>
          <div className="rounded-xl border border-rule px-4 py-3 text-center">
            <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3">Total Hours</p>
            <p className="text-xl font-bold text-ink">{totalHours.toFixed(1)}</p>
          </div>
        </div>
      </div>

      {/* Starting goal editor */}
      <div className="flex items-center gap-3 rounded-xl border border-rule px-4 py-3">
        <TrendingUp size={13} className="text-teal shrink-0" />
        <p className="text-xs text-ink-2 flex-1">Starting goal (week 1):</p>
        {editGoal ? (
          <div className="flex items-center gap-2">
            <input type="number" min="1" max="40" value={goalDraft} onChange={e => setGoalDraft(e.target.value)} className={INPUT} style={{ width: 64 }} />
            <span className="text-xs text-ink-3">hrs</span>
            <button onClick={saveGoal} className="font-mono text-[11px] tracking-[0.12em] uppercase bg-ink hover:bg-white text-[#0d0e0f] rounded-full px-3 py-1 transition-all">Save</button>
            <button onClick={() => setEditGoal(false)} className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 hover:text-ink-2 px-2 py-1 transition-all">Cancel</button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-sm font-mono font-bold text-ink">{start} hrs</span>
            <button onClick={() => { setGoalDraft(String(start)); setEditGoal(true) }} className="font-mono text-[11px] tracking-[0.12em] uppercase text-teal hover:text-teal transition-colors">Edit</button>
          </div>
        )}
      </div>

      {/* Weeks table */}
      <div className="space-y-1">
        {weeks.map(w => {
          const goal = goalMap[w] ?? start
          const played = log[w] ?? null
          const hit = played !== null && played >= goal
          const isEditing = editingWeek === w
          const pct = played !== null ? Math.min((played / goal) * 100, 100) : 0

          return (
            <div key={w} className={`rounded-xl border transition-all ${isEditing ? 'border-teal/30 bg-paper-3' : 'border-rule hover:border-ink-3/40 cursor-pointer'}`}
              onClick={!isEditing ? () => startEditWeek(w) : undefined}
            >
              <div className="flex items-center gap-4 px-4 py-3">
                {hit
                  ? <CheckCircle2 size={13} className="text-teal shrink-0" />
                  : <Circle size={13} className="text-ink-3/70 shrink-0" />
                }
                <span className="text-xs text-ink-2 w-40 shrink-0">{weekLabel(w)}</span>
                <span className="text-[11px] text-ink-3 w-16 shrink-0">Goal: {goal}h</span>

                {isEditing ? (
                  <div className="flex items-center gap-2 ml-auto" onClick={e => e.stopPropagation()}>
                    <input
                      type="number" min="0" step="0.5" placeholder="0"
                      value={hoursDraft}
                      onChange={e => setHoursDraft(e.target.value)}
                      className={INPUT}
                      autoFocus
                    />
                    <span className="text-xs text-ink-3">hrs</span>
                    <button onClick={() => saveHours(w)} className="font-mono text-[11px] tracking-[0.12em] uppercase bg-ink hover:bg-white text-[#0d0e0f] rounded-full px-3 py-1 transition-all">Save</button>
                    <button onClick={() => setEditingWeek(null)} className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 hover:text-ink-2 px-2 py-1 transition-all">Cancel</button>
                  </div>
                ) : (
                  <>
                    <div className="flex-1 h-1 rounded-full overflow-hidden bg-rule hidden sm:block">
                      {played !== null && (
                        <div
                          className={`h-full transition-all ${hit ? 'bg-teal' : 'bg-teal/30'}`}
                          style={{ width: `${pct}%` }}
                        />
                      )}
                    </div>
                    <span className={`text-sm font-mono font-bold ml-4 w-12 text-right ${played !== null ? (hit ? 'text-teal' : 'text-ink-2') : 'text-ink-3/70'}`}>
                      {played !== null ? `${played}h` : '—'}
                    </span>
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
