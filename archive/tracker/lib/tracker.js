import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'pp-tracker'

const defaultState = {
  sessions: [],
  rakeback: {},     // { 'YYYY-MM-DD' (week-ending Sunday): { roundTable, aces, raffler, betflix, allIn, trapCity, club5 } }
  mental: [],       // [ { id, date, trigger, emotion, intensity, belief, reframe, dump } ]
  hoursGoal: { start: 20, log: {} }, // log: { 'YYYY-MM-DD' weekEnding: hoursPlayed }
}

function getSnapshot() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return defaultState
  }
}

const listeners = new Set()

function notify() { listeners.forEach(fn => fn()) }

function update(fn) {
  const next = fn(getSnapshot())
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  notify()
}

export function useTracker() {
  return useSyncExternalStore(
    fn => { listeners.add(fn); return () => listeners.delete(fn) },
    getSnapshot,
    () => defaultState
  )
}

// Stakes
export const STAKES_LIST = ['1/2', '1/2 PLO', '2/4', '2/5', '2.5/5', '3/6', '5/10', '10/20', '25/50', '50/100', 'Custom']
const STAKES_BB = { '1/2': 2, '1/2 PLO': 2, '2/4': 4, '2/5': 5, '2.5/5': 5, '3/6': 6, '5/10': 10, '10/20': 20, '25/50': 50, '50/100': 100 }
export function getBBSize(stakes, customBB) { return STAKES_BB[stakes] ?? customBB ?? 1 }

// Rakeback clubs
export const CLUBS = ['Round Table', 'Aces', 'Raffler', 'Betflix', 'All In', 'Trap City', 'Club 5']
export const CLUB_KEYS = ['roundTable', 'aces', 'raffler', 'betflix', 'allIn', 'trapCity', 'club5']

// Session CRUD
export function addSession(data) {
  update(s => ({ ...s, sessions: [...s.sessions, { ...data, id: Date.now() }] }))
}
export function deleteSession(id) {
  update(s => ({ ...s, sessions: s.sessions.filter(x => x.id !== id) }))
}

// Rakeback
export function setRakeback(weekEnding, clubs) {
  update(s => ({ ...s, rakeback: { ...s.rakeback, [weekEnding]: clubs } }))
}

// Mental game
export function addMentalEntry(entry) {
  update(s => ({ ...s, mental: [{ ...entry, id: Date.now() }, ...s.mental] }))
}
export function deleteMentalEntry(id) {
  update(s => ({ ...s, mental: s.mental.filter(x => x.id !== id) }))
}

// Hours
export function setHoursLog(weekEnding, hours) {
  update(s => ({
    ...s,
    hoursGoal: { ...s.hoursGoal, log: { ...s.hoursGoal.log, [weekEnding]: hours } },
  }))
}
export function setStartingGoal(goal) {
  update(s => ({ ...s, hoursGoal: { ...s.hoursGoal, start: goal } }))
}

// Derived: sessions sorted with running cumulative profit
export function withCumul(sessions) {
  let running = 0
  return [...sessions]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(s => { running += s.net; return { ...s, cumulProfit: running } })
}

// Stats object
export function computeStats(sessions) {
  if (!sessions.length) return null
  const sorted = withCumul(sessions)
  const totalSessions = sessions.length
  const totalHours = sessions.reduce((a, s) => a + (s.hours || 0), 0)
  const totalProfit = sessions.reduce((a, s) => a + s.net, 0)
  const wins = sessions.filter(s => s.net > 0).length
  const liveS = sessions.filter(s => s.type === 'live')
  const onlineS = sessions.filter(s => s.type === 'online')

  const byStakes = {}
  sessions.forEach(s => {
    if (!byStakes[s.stakes]) byStakes[s.stakes] = { sessions: 0, hours: 0, profit: 0, wins: 0 }
    byStakes[s.stakes].sessions++
    byStakes[s.stakes].hours += s.hours || 0
    byStakes[s.stakes].profit += s.net
    if (s.net > 0) byStakes[s.stakes].wins++
  })

  const prepBuckets = {
    'Poor (1–3)': sessions.filter(s => s.prepRating >= 1 && s.prepRating <= 3),
    'Average (4–6)': sessions.filter(s => s.prepRating >= 4 && s.prepRating <= 6),
    'Good (7–9)': sessions.filter(s => s.prepRating >= 7 && s.prepRating <= 9),
    'Peak (10)': sessions.filter(s => s.prepRating === 10),
  }

  return {
    totalSessions,
    totalHours,
    totalProfit,
    avgPerSession: totalSessions ? totalProfit / totalSessions : 0,
    avgPerHour: totalHours ? totalProfit / totalHours : 0,
    winPct: totalSessions ? wins / totalSessions : 0,
    sorted,
    liveS,
    onlineS,
    byStakes,
    prepBuckets,
  }
}

// Week helpers: weeks end on Sunday
export function getWeekEndings(count = 52) {
  const weeks = []
  const today = new Date()
  // find the most recent Sunday
  const sunday = new Date(today)
  sunday.setDate(today.getDate() + (7 - today.getDay()) % 7)
  for (let i = 0; i < count; i++) {
    const d = new Date(sunday)
    d.setDate(sunday.getDate() - i * 7)
    weeks.push(d.toISOString().slice(0, 10))
  }
  return weeks // newest first
}

export function weekLabel(endingStr) {
  const end = new Date(endingStr + 'T12:00:00')
  const start = new Date(end)
  start.setDate(end.getDate() - 6)
  const fmt = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return `${fmt(start)} – ${fmt(end)}`
}

// Formatters
export function fmtDollar(n) {
  const abs = Math.abs(n).toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return n < 0 ? `-$${abs}` : `$${abs}`
}
export function fmtPct(n) { return `${(n * 100).toFixed(1)}%` }
