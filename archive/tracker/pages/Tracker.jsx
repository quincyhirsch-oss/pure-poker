import { useState } from 'react'
import { BarChart2, ClipboardList, DollarSign, Clock, BookOpen } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import Dashboard from '../components/tracker/Dashboard'
import SessionLog from '../components/tracker/SessionLog'
import RakebackLog from '../components/tracker/RakebackLog'
import HoursTracker from '../components/tracker/HoursTracker'
import MentalJournal from '../components/tracker/MentalJournal'

const TABS = [
  { id: 'dashboard', label: 'Dashboard',   Icon: BarChart2 },
  { id: 'sessions',  label: 'Session log', Icon: ClipboardList },
  { id: 'rakeback',  label: 'Rakeback',    Icon: DollarSign },
  { id: 'hours',     label: 'Hours',       Icon: Clock },
  { id: 'mental',    label: 'Mental game', Icon: BookOpen },
]

export default function Tracker() {
  const [tab, setTab] = useState('dashboard')

  return (
    <PageTransition>
      <div className="min-h-screen pb-24">
        <PageHeader
          eyebrow="Free tool"
          title="Results tracker."
          lede="Log sessions, track rakeback, build volume and journal your mental game. No sign-up — everything is saved in this browser, on this device."
        />

        {/* Tab nav */}
        <div className="sticky top-16 z-30 bg-paper/85 backdrop-blur-xl border-y border-rule/70">
          <div className="wrap">
            <div className="flex gap-2 overflow-x-auto py-3">
              {TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors border ${
                    tab === id
                      ? 'bg-ink text-[#0d0e0f] border-ink'
                      : 'border-rule text-ink-2 hover:text-ink hover:border-ink-3'
                  }`}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="wrap pt-10">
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
