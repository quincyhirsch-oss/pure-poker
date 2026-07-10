import { useState, useMemo } from 'react'
import { CheckCircle2, Circle, TrendingUp } from 'lucide-react'
import { useTracker, setHoursLog, setStartingGoal, getWeekEndings, weekLabel } from '../../lib/tracker'

const WEEKS = 12
const CAP = 40

const INPUT = 'w-24 bg-white/[0.04] border border-white/[0.1] text-white px-2 py-1 text-sm font-mono focus:outline-none focus:border-blue-600/50 text-right'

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
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-gray-600 mb-1">Weekly Hours Ladder</p>
          <p className="text-xs text-gray-600">Goal increases by 1 hr each week, capped at {CAP} hrs.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="border border-white/[0.07] px-4 py-3 text-center">
            <p className="text-[10px] font-bold tracking-widest uppercase text-gray-600">Weeks Hit</p>
            <p className="text-xl font-bold text-white">{weeksHit}<span className="text-xs text-gray-600 font-normal">/{WEEKS}</span></p>
          </div>
          <div className="border border-white/[0.07] px-4 py-3 text-center">
            <p className="text-[10px] font-bold tracking-widest uppercase text-gray-600">Total Hours</p>
            <p className="text-xl font-bold text-white">{totalHours.toFixed(1)}</p>
          </div>
        </div>
      </div>

      {/* Starting goal editor */}
      <div className="flex items-center gap-3 border border-white/[0.07] px-4 py-3">
        <TrendingUp size={13} className="text-blue-400 shrink-0" />
        <p className="text-xs text-gray-400 flex-1">Starting goal (week 1):</p>
        {editGoal ? (
          <div className="flex items-center gap-2">
            <input type="number" min="1" max="40" value={goalDraft} onChange={e => setGoalDraft(e.target.value)} className={INPUT} style={{ width: 64 }} />
            <span className="text-xs text-gray-500">hrs</span>
            <button onClick={saveGoal} className="text-[10px] font-bold tracking-widest uppercase bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 transition-all">Save</button>
            <button onClick={() => setEditGoal(false)} className="text-[10px] font-bold tracking-widest uppercase text-gray-600 hover:text-gray-300 px-2 py-1 transition-all">Cancel</button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-sm font-mono font-bold text-white">{start} hrs</span>
            <button onClick={() => { setGoalDraft(String(start)); setEditGoal(true) }} className="text-[10px] font-bold tracking-widest uppercase text-blue-500 hover:text-blue-400 transition-colors">Edit</button>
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
            <div key={w} className={`border transition-all ${isEditing ? 'border-blue-600/30 bg-white/[0.03]' : 'border-white/[0.07] hover:border-white/[0.12] cursor-pointer'}`}
              onClick={!isEditing ? () => startEditWeek(w) : undefined}
            >
              <div className="flex items-center gap-4 px-4 py-3">
                {hit
                  ? <CheckCircle2 size={13} className="text-blue-400 shrink-0" />
                  : <Circle size={13} className="text-gray-700 shrink-0" />
                }
                <span className="text-xs text-gray-400 w-40 shrink-0">{weekLabel(w)}</span>
                <span className="text-[11px] text-gray-600 w-16 shrink-0">Goal: {goal}h</span>

                {isEditing ? (
                  <div className="flex items-center gap-2 ml-auto" onClick={e => e.stopPropagation()}>
                    <input
                      type="number" min="0" step="0.5" placeholder="0"
                      value={hoursDraft}
                      onChange={e => setHoursDraft(e.target.value)}
                      className={INPUT}
                      autoFocus
                    />
                    <span className="text-xs text-gray-500">hrs</span>
                    <button onClick={() => saveHours(w)} className="text-[10px] font-bold tracking-widest uppercase bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 transition-all">Save</button>
                    <button onClick={() => setEditingWeek(null)} className="text-[10px] font-bold tracking-widest uppercase text-gray-600 hover:text-gray-300 px-2 py-1 transition-all">Cancel</button>
                  </div>
                ) : (
                  <>
                    <div className="flex-1 h-1 bg-white/[0.05] hidden sm:block">
                      {played !== null && (
                        <div
                          className={`h-full transition-all ${hit ? 'bg-blue-500' : 'bg-blue-900'}`}
                          style={{ width: `${pct}%` }}
                        />
                      )}
                    </div>
                    <span className={`text-sm font-mono font-bold ml-4 w-12 text-right ${played !== null ? (hit ? 'text-blue-400' : 'text-gray-400') : 'text-gray-700'}`}>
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
