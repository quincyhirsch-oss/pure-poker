import { useState, useMemo } from 'react'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { useTracker, addSession, deleteSession, computeStats, STAKES_LIST, getBBSize, fmtDollar } from '../../lib/tracker'

const INPUT = 'w-full rounded-lg bg-paper-3 border border-rule text-ink px-3 py-2 text-sm font-mono focus:outline-none focus:border-teal/50 placeholder-ink-3/60'
const SELECT = 'w-full rounded-lg bg-paper-3 border border-rule text-ink px-3 py-2 text-sm font-mono focus:outline-none focus:border-teal/50'

const DEFAULT = {
  date: new Date().toISOString().slice(0, 10),
  type: 'live',
  stakes: '2/5',
  customBB: '',
  venue: '',
  buyIn: '',
  cashOut: '',
  hours: '',
  hands: '',
  avgTables: '1',
  prepRating: '8',
  perfRating: '7',
  notes: '',
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-1">{label}</label>
      {children}
    </div>
  )
}

function MiniStat({ label, value, pos }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3">{label}</p>
      <p className={`text-sm font-mono font-bold ${pos ? 'text-teal' : 'text-coral'}`}>{value}</p>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3">{label}</p>
      <p className="text-sm text-ink-2 break-words">{value}</p>
    </div>
  )
}

export default function SessionLog() {
  const { sessions } = useTracker()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(DEFAULT)
  const [expanded, setExpanded] = useState(null)

  const sorted = useMemo(() => {
    const stats = computeStats(sessions)
    return stats ? [...stats.sorted].reverse() : []
  }, [sessions])

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const bbSize = form.stakes === 'Custom' ? parseFloat(form.customBB) || 1 : getBBSize(form.stakes)
  const net = (parseFloat(form.cashOut) || 0) - (parseFloat(form.buyIn) || 0)
  const bbsWon = bbSize ? net / bbSize : 0
  const bb100 = form.hands ? (bbsWon / parseFloat(form.hands)) * 100 : null
  const dph = form.hours ? net / parseFloat(form.hours) : null
  const showPreview = form.buyIn !== '' || form.cashOut !== ''

  function handleSubmit(e) {
    e.preventDefault()
    addSession({
      date: form.date,
      type: form.type,
      stakes: form.stakes,
      bbSize,
      venue: form.venue,
      buyIn: parseFloat(form.buyIn) || 0,
      cashOut: parseFloat(form.cashOut) || 0,
      net,
      hours: parseFloat(form.hours) || 0,
      hands: parseFloat(form.hands) || 0,
      avgTables: parseFloat(form.avgTables) || 1,
      prepRating: parseInt(form.prepRating) || 0,
      perfRating: parseInt(form.perfRating) || 0,
      notes: form.notes,
    })
    setForm(DEFAULT)
    setShowForm(false)
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3">
          {sessions.length} Session{sessions.length !== 1 ? 's' : ''}
        </p>
        <button
          onClick={() => setShowForm(v => !v)}
          className="flex items-center gap-2 text-sm font-medium border border-rule hover:border-ink-3 text-ink rounded-full px-4 py-2 transition-all"
        >
          <Plus size={12} /> Add Session
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="rounded-xl border border-rule bg-paper-2 p-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Field label="Date">
              <input type="date" value={form.date} onChange={set('date')} className={INPUT} required />
            </Field>
            <Field label="Type">
              <select value={form.type} onChange={set('type')} className={SELECT}>
                <option value="live">Live</option>
                <option value="online">Online</option>
              </select>
            </Field>
            <Field label="Stakes">
              <select value={form.stakes} onChange={set('stakes')} className={SELECT}>
                {STAKES_LIST.map(s => <option key={s}>{s}</option>)}
              </select>
            </Field>
            {form.stakes === 'Custom' && (
              <Field label="BB Size ($)">
                <input type="number" min="0" step="any" placeholder="e.g. 3" value={form.customBB} onChange={set('customBB')} className={INPUT} />
              </Field>
            )}
            <Field label="Venue / Site">
              <input type="text" placeholder="e.g. Bellagio" value={form.venue} onChange={set('venue')} className={INPUT} />
            </Field>
            <Field label="Buy-in ($)">
              <input type="number" min="0" step="any" placeholder="500" value={form.buyIn} onChange={set('buyIn')} className={INPUT} required />
            </Field>
            <Field label="Cash-out ($)">
              <input type="number" min="0" step="any" placeholder="800" value={form.cashOut} onChange={set('cashOut')} className={INPUT} required />
            </Field>
            <Field label="Hours">
              <input type="number" min="0" step="0.5" placeholder="4" value={form.hours} onChange={set('hours')} className={INPUT} required />
            </Field>
            <Field label="Hands (optional)">
              <input type="number" min="0" placeholder="400" value={form.hands} onChange={set('hands')} className={INPUT} />
            </Field>
            <Field label="Avg Tables">
              <input type="number" min="1" placeholder="1" value={form.avgTables} onChange={set('avgTables')} className={INPUT} />
            </Field>
            <Field label="Pre-Session Prep (1–10)">
              <input type="number" min="1" max="10" value={form.prepRating} onChange={set('prepRating')} className={INPUT} />
            </Field>
            <Field label="Perf. Rating (1–10)">
              <input type="number" min="1" max="10" value={form.perfRating} onChange={set('perfRating')} className={INPUT} />
            </Field>
          </div>
          <Field label="Notes">
            <textarea value={form.notes} onChange={set('notes')} rows={2} placeholder="Session notes…" className={`${INPUT} resize-none`} />
          </Field>

          {showPreview && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-rule">
              <MiniStat label="Net" value={fmtDollar(net)} pos={net >= 0} />
              <MiniStat label="BBs Won" value={bbsWon.toFixed(1)} pos={bbsWon >= 0} />
              {bb100 !== null && <MiniStat label="BB/100" value={bb100.toFixed(1)} pos={bb100 >= 0} />}
              {dph !== null && <MiniStat label="$/hr" value={fmtDollar(dph)} pos={dph >= 0} />}
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <button type="submit" className="text-sm font-medium bg-ink hover:bg-white text-[#0d0e0f] rounded-full px-5 py-2 transition-all">
              Save Session
            </button>
            <button type="button" onClick={() => { setShowForm(false); setForm(DEFAULT) }} className="text-sm font-medium border border-rule text-ink-3 hover:text-ink rounded-full px-5 py-2 transition-all">
              Cancel
            </button>
          </div>
        </form>
      )}

      {sorted.length === 0 ? (
        <p className="text-sm text-ink-3 text-center py-14">No sessions yet.</p>
      ) : (
        <div className="space-y-1">
          {sorted.map(s => {
            const isOpen = expanded === s.id
            const dph = s.hours ? s.net / s.hours : null
            const bbsWon = s.bbSize ? s.net / s.bbSize : null
            const bb100 = s.hands && s.bbSize ? (s.net / s.bbSize / s.hands) * 100 : null
            return (
              <div key={s.id} className="rounded-xl border border-rule hover:border-ink-3/40 transition-all">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-left" onClick={() => setExpanded(isOpen ? null : s.id)}>
                  <span className="text-[11px] text-ink-3 w-24 shrink-0">{s.date}</span>
                  <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 w-14 shrink-0">{s.type}</span>
                  <span className="text-sm text-ink-2 w-14 shrink-0">{s.stakes}</span>
                  <span className="text-sm text-ink-3 shrink-0">{s.hours}h</span>
                  {s.venue && <span className="text-xs text-ink-3 truncate hidden sm:block">{s.venue}</span>}
                  <span className={`text-sm font-mono font-bold ml-auto shrink-0 ${s.net >= 0 ? 'text-teal' : 'text-coral'}`}>{fmtDollar(s.net)}</span>
                  <span className="text-[10px] text-ink-3 shrink-0 hidden sm:block">{fmtDollar(s.cumulProfit)} total</span>
                  {isOpen ? <ChevronUp size={12} className="text-ink-3 shrink-0" /> : <ChevronDown size={12} className="text-ink-3 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t border-rule/60 pt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <Detail label="Venue" value={s.venue || '—'} />
                    <Detail label="Buy-in" value={fmtDollar(s.buyIn)} />
                    <Detail label="Cash-out" value={fmtDollar(s.cashOut)} />
                    <Detail label="BBs Won" value={bbsWon !== null ? bbsWon.toFixed(1) : '—'} />
                    {bb100 !== null && <Detail label="BB/100" value={bb100.toFixed(1)} />}
                    {dph !== null && <Detail label="$/hr" value={fmtDollar(dph)} />}
                    {s.hands > 0 && <Detail label="Hands" value={s.hands.toLocaleString()} />}
                    <Detail label="Avg Tables" value={s.avgTables || 1} />
                    <Detail label="Prep Rating" value={s.prepRating ? `${s.prepRating}/10` : '—'} />
                    <Detail label="Perf. Rating" value={s.perfRating ? `${s.perfRating}/10` : '—'} />
                    <Detail label="Cumul. Profit" value={fmtDollar(s.cumulProfit)} />
                    {s.notes && <div className="col-span-2 sm:col-span-4"><Detail label="Notes" value={s.notes} /></div>}
                    <div className="col-span-2 sm:col-span-4 pt-2">
                      <button onClick={() => deleteSession(s.id)} className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-coral/60 hover:text-coral transition-colors">
                        <Trash2 size={10} /> Delete Session
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
