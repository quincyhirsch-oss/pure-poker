import { useState } from 'react'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { useTracker, addMentalEntry, deleteMentalEntry } from '../../lib/tracker'

const INPUT = 'w-full bg-white/[0.04] border border-white/[0.1] text-white px-3 py-2 text-sm font-mono focus:outline-none focus:border-blue-600/50 placeholder-gray-700'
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
      <label className="block text-[10px] font-bold tracking-[0.15em] uppercase text-gray-600 mb-0.5">{label}</label>
      {sub && <p className="text-[10px] text-gray-700 mb-1">{sub}</p>}
      {children}
    </div>
  )
}

function IntensityBar({ value }) {
  return (
    <div className="flex gap-0.5 mt-1">
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className={`h-1.5 flex-1 ${i < value ? 'bg-blue-500' : 'bg-white/[0.06]'}`} />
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
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-gray-600 mb-0.5">Mental Game Journal</p>
          <p className="text-[11px] text-gray-600">Log each emotional moment. Keep asking "why" until you find the belief underneath.</p>
        </div>
        <button
          onClick={() => setShowForm(v => !v)}
          className="flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase border border-blue-600/40 hover:border-blue-500 text-blue-400 hover:text-blue-300 px-4 py-2 transition-all shrink-0 ml-4"
        >
          <Plus size={12} /> Add Entry
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="border border-white/[0.1] bg-white/[0.02] p-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Field label="Date">
              <input type="date" value={form.date} onChange={set('date')} className={INPUT} required />
            </Field>
            <Field label="Emotion">
              <select value={form.emotion} onChange={set('emotion')} className="w-full bg-black border border-white/[0.1] text-white px-3 py-2 text-sm font-mono focus:outline-none focus:border-blue-600/50" required>
                <option value="">Select…</option>
                {EMOTIONS.map(e => <option key={e}>{e}</option>)}
              </select>
            </Field>
            <Field label={`Intensity (${form.intensity}/10)`}>
              <input type="range" min="1" max="10" value={form.intensity} onChange={set('intensity')} className="w-full mt-2 accent-blue-500" />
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
            <button type="submit" className="text-[11px] font-bold tracking-widest uppercase bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 transition-all">Save Entry</button>
            <button type="button" onClick={() => { setShowForm(false); setForm(DEFAULT) }} className="text-[11px] font-bold tracking-widest uppercase border border-white/10 text-gray-500 hover:text-gray-300 px-5 py-2 transition-all">Cancel</button>
          </div>
        </form>
      )}

      {mental.length === 0 ? (
        <p className="text-sm text-gray-600 text-center py-14">No journal entries yet.</p>
      ) : (
        <div className="space-y-1">
          {mental.map(entry => {
            const isOpen = expanded === entry.id
            return (
              <div key={entry.id} className="border border-white/[0.07] hover:border-white/[0.12] transition-all">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-left" onClick={() => setExpanded(isOpen ? null : entry.id)}>
                  <span className="text-[11px] text-gray-600 w-24 shrink-0">{entry.date}</span>
                  <span className={`text-[10px] font-bold tracking-widest uppercase shrink-0 px-2 py-0.5 border ${
                    entry.intensity >= 8 ? 'border-red-800/50 text-red-500' :
                    entry.intensity >= 5 ? 'border-yellow-800/50 text-yellow-600' :
                    'border-white/10 text-gray-500'
                  }`}>{entry.emotion || 'Other'}</span>
                  <span className="text-sm text-gray-500 truncate flex-1">{entry.trigger}</span>
                  <div className="flex gap-0.5 shrink-0 hidden sm:flex">
                    {Array.from({ length: 10 }, (_, i) => (
                      <div key={i} className={`h-1 w-2 ${i < entry.intensity ? 'bg-blue-600' : 'bg-white/[0.05]'}`} />
                    ))}
                  </div>
                  {isOpen ? <ChevronUp size={12} className="text-gray-600 shrink-0" /> : <ChevronDown size={12} className="text-gray-600 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t border-white/[0.05] pt-3 space-y-3">
                    <IntensityBar value={entry.intensity} />
                    {entry.trigger && (
                      <div>
                        <p className="text-[10px] font-bold tracking-widest uppercase text-gray-600 mb-1">Trigger</p>
                        <p className="text-sm text-gray-300">{entry.trigger}</p>
                      </div>
                    )}
                    {entry.belief && (
                      <div>
                        <p className="text-[10px] font-bold tracking-widest uppercase text-gray-600 mb-1">Underlying Belief</p>
                        <p className="text-sm text-gray-300">{entry.belief}</p>
                      </div>
                    )}
                    {entry.reframe && (
                      <div>
                        <p className="text-[10px] font-bold tracking-widest uppercase text-gray-600 mb-1">Reframe</p>
                        <p className="text-sm text-gray-300">{entry.reframe}</p>
                      </div>
                    )}
                    {entry.dump && (
                      <div>
                        <p className="text-[10px] font-bold tracking-widest uppercase text-gray-600 mb-1">Pre-Session Dump</p>
                        <p className="text-sm text-gray-300">{entry.dump}</p>
                      </div>
                    )}
                    <button onClick={() => deleteMentalEntry(entry.id)} className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-red-900 hover:text-red-500 transition-colors pt-1">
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
