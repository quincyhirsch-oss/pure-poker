import { useState } from 'react'
import { BarChart2, ClipboardList, DollarSign, Clock, BookOpen } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Dashboard from '../components/tracker/Dashboard'
import SessionLog from '../components/tracker/SessionLog'
import RakebackLog from '../components/tracker/RakebackLog'
import HoursTracker from '../components/tracker/HoursTracker'
import MentalJournal from '../components/tracker/MentalJournal'

const TABS = [
  { id: 'dashboard',  label: 'Dashboard',     Icon: BarChart2 },
  { id: 'sessions',   label: 'Session Log',   Icon: ClipboardList },
  { id: 'rakeback',   label: 'Rakeback',      Icon: DollarSign },
  { id: 'hours',      label: 'Hours',         Icon: Clock },
  { id: 'mental',     label: 'Mental Game',   Icon: BookOpen },
]

export default function Tracker() {
  const [tab, setTab] = useState('dashboard')

  return (
    <PageTransition>
      <div className="min-h-screen pb-24">
        {/* Header */}
        <div className="pt-28 pb-10 border-b border-white/[0.06]">
          <div className="max-w-5xl mx-auto px-6">
            <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-blue-500 mb-3">Pure Poker</p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">Results Tracker</h1>
            <p className="text-sm text-gray-500">Log sessions, track rakeback, monitor hours, and journal your mental game. All stored locally in your browser.</p>
          </div>
        </div>

        {/* Tab nav */}
        <div className="border-b border-white/[0.06] sticky top-[60px] bg-black z-30">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex gap-0 overflow-x-auto">
              {TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex items-center gap-2 px-5 py-4 text-[11px] font-bold tracking-[0.15em] uppercase whitespace-nowrap transition-all border-b-2 -mb-px ${
                    tab === id
                      ? 'text-white border-blue-500'
                      : 'text-gray-600 hover:text-gray-300 border-transparent'
                  }`}
                >
                  <Icon size={12} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-6 pt-10">
          {tab === 'dashboard' && <Dashboard />}
          {tab === 'sessions'  && <SessionLog />}
          {tab === 'rakeback'  && <RakebackLog />}
          {tab === 'hours'     && <HoursTracker />}
          {tab === 'mental'    && <MentalJournal />}
        </div>
      </div>
    </PageTransition>
  )
}
