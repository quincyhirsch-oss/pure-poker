import { useState } from 'react'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { useTracker, addMentalEntry, deleteMentalEntry } from '../../lib/tracker'

const INPUT = 'w-full rounded-lg bg-paper-3 border border-rule text-ink px-3 py-2 text-sm font-mono focus:outline-none focus:border-teal/50 placeholder-ink-3/60'
const TEXTAREA = `${INPUT} resize-none`

const DEFAULT = {
  date: new Date().toISOString().slice(0, 10),
  trigger: '',
  emotion: '',
  intensity: '5',
  belief: '',
  reframe: '',
  dump: '',
}

const EMOTIONS = ['Tilt', 'Frustration', 'Fear', 'Anxiety', 'Overconfidence', 'Boredom', 'Desperation', 'Shame', 'Excitement', 'Anger', 'Sadness', 'Other']

function Field({ label, sub, children }) {
  return (
    <div>
      <label className="block font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-0.5">{label}</label>
      {sub && <p className="text-[10px] text-ink-3/70 mb-1">{sub}</p>}
      {children}
    </div>
  )
}

function IntensityBar({ value }) {
  return (
    <div className="flex gap-0.5 mt-1">
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className={`h-1.5 flex-1 ${i < value ? 'bg-teal' : 'bg-rule'}`} />
      ))}
    </div>
  )
}

export default function MentalJournal() {
  const { mental } = useTracker()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(DEFAULT)
  const [expanded, setExpanded] = useState(null)

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  function handleSubmit(e) {
    e.preventDefault()
    addMentalEntry({
      date: form.date,
      trigger: form.trigger,
      emotion: form.emotion,
      intensity: parseInt(form.intensity) || 5,
      belief: form.belief,
      reframe: form.reframe,
      dump: form.dump,
    })
    setForm(DEFAULT)
    setShowForm(false)
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <div>
          <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-0.5">Mental Game Journal</p>
          <p className="text-[11px] text-ink-3">Log each emotional moment. Keep asking "why" until you find the belief underneath.</p>
        </div>
        <button
          onClick={() => setShowForm(v => !v)}
          className="flex items-center gap-2 text-sm font-medium border border-rule hover:border-ink-3 text-ink rounded-full px-4 py-2 transition-all shrink-0 ml-4"
        >
          <Plus size={12} /> Add Entry
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="rounded-xl border border-rule bg-paper-2 p-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Field label="Date">
              <input type="date" value={form.date} onChange={set('date')} className={INPUT} required />
            </Field>
            <Field label="Emotion">
              <select value={form.emotion} onChange={set('emotion')} className="w-full rounded-lg bg-paper-3 border border-rule text-ink px-3 py-2 text-sm font-mono focus:outline-none focus:border-teal/50" required>
                <option value="">Select…</option>
                {EMOTIONS.map(e => <option key={e}>{e}</option>)}
              </select>
            </Field>
            <Field label={`Intensity (${form.intensity}/10)`}>
              <input type="range" min="1" max="10" value={form.intensity} onChange={set('intensity')} className="w-full mt-2 accent-teal" />
            </Field>
          </div>
          <Field label="Trigger" sub="What happened right before the feeling hit?">
            <textarea rows={2} value={form.trigger} onChange={set('trigger')} className={TEXTAREA} placeholder="e.g. Got it in good 3 times in a row and lost every one" required />
          </Field>
          <Field label="Underlying Belief" sub="Keep asking why. What does this moment mean to you?">
            <textarea rows={2} value={form.belief} onChange={set('belief')} className={TEXTAREA} placeholder="e.g. I think I'm running bad because I deserve it somehow" />
          </Field>
          <Field label="Reframe / Injected Logic" sub="What's the rational response?">
            <textarea rows={2} value={form.reframe} onChange={set('reframe')} className={TEXTAREA} placeholder="e.g. EV is EV. 3 coolers in a row is ~1 in 8 — completely normal variance." />
          </Field>
          <Field label="Pre-Session Dump" sub="Anything on your mind before the session? Stress, fatigue, personal issues?">
            <textarea rows={2} value={form.dump} onChange={set('dump')} className={TEXTAREA} placeholder="e.g. Bad sleep, argument with partner — emotional capacity already low." />
          </Field>
          <div className="flex gap-2 pt-1">
            <button type="submit" className="text-sm font-medium bg-ink hover:bg-white text-[#0d0e0f] rounded-full px-5 py-2 transition-all">Save Entry</button>
            <button type="button" onClick={() => { setShowForm(false); setForm(DEFAULT) }} className="text-sm font-medium border border-rule text-ink-3 hover:text-ink rounded-full px-5 py-2 transition-all">Cancel</button>
          </div>
        </form>
      )}

      {mental.length === 0 ? (
        <p className="text-sm text-ink-3 text-center py-14">No journal entries yet.</p>
      ) : (
        <div className="space-y-1">
          {mental.map(entry => {
            const isOpen = expanded === entry.id
            return (
              <div key={entry.id} className="rounded-xl border border-rule hover:border-ink-3/40 transition-all">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-left" onClick={() => setExpanded(isOpen ? null : entry.id)}>
                  <span className="text-[11px] text-ink-3 w-24 shrink-0">{entry.date}</span>
                  <span className={`font-mono text-[11px] tracking-[0.12em] uppercase shrink-0 px-2 py-0.5 rounded-full border ${
                    entry.intensity >= 8 ? 'border-coral/40 text-coral' :
                    entry.intensity >= 5 ? 'border-violet/40 text-violet' :
                    'border-rule text-ink-3'
                  }`}>{entry.emotion || 'Other'}</span>
                  <span className="text-sm text-ink-3 truncate flex-1">{entry.trigger}</span>
                  <div className="flex gap-0.5 shrink-0 hidden sm:flex">
                    {Array.from({ length: 10 }, (_, i) => (
                      <div key={i} className={`h-1 w-2 ${i < entry.intensity ? 'bg-teal' : 'bg-rule'}`} />
                    ))}
                  </div>
                  {isOpen ? <ChevronUp size={12} className="text-ink-3 shrink-0" /> : <ChevronDown size={12} className="text-ink-3 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t border-rule/60 pt-3 space-y-3">
                    <IntensityBar value={entry.intensity} />
                    {entry.trigger && (
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-1">Trigger</p>
                        <p className="text-sm text-ink-2">{entry.trigger}</p>
                      </div>
                    )}
                    {entry.belief && (
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-1">Underlying Belief</p>
                        <p className="text-sm text-ink-2">{entry.belief}</p>
                      </div>
                    )}
                    {entry.reframe && (
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-1">Reframe</p>
                        <p className="text-sm text-ink-2">{entry.reframe}</p>
                      </div>
                    )}
                    {entry.dump && (
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 mb-1">Pre-Session Dump</p>
                        <p className="text-sm text-ink-2">{entry.dump}</p>
                      </div>
                    )}
                    <button onClick={() => deleteMentalEntry(entry.id)} className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-coral/60 hover:text-coral transition-colors pt-1">
                      <Trash2 size={10} /> Delete Entry
                    </button>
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
