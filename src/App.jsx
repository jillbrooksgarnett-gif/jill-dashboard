import { useState, useEffect } from 'react'
import TodayTab    from './components/TodayTab'
import GoalsTab    from './components/GoalsTab'
import BriefTab    from './components/BriefTab'
import HubTab      from './components/HubTab'
import { storageGet } from './storage'
import styles from './App.module.css'

const TABS = [
  { id: 'today',  label: 'Today'          },
  { id: 'goals',  label: 'Goals'          },
  { id: 'brief',  label: 'Morning brief'  },
  { id: 'hub',    label: 'App hub'        },
]

function getGreeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

function getWeekNumber() {
  const d = new Date(); d.setHours(0,0,0,0)
  d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7)
  const w = new Date(d.getFullYear(), 0, 4)
  return 1 + Math.round(((d - w) / 864e5 - 3 + (w.getDay() + 6) % 7) / 7)
}

export default function App() {
  const [activeTab, setActiveTab]   = useState('today')
  const [priorities, setPriorities] = useState([
    { id: 1, text: '', done: false },
    { id: 2, text: '', done: false },
    { id: 3, text: '', done: false },
  ])
  const [goals, setGoals] = useState([
    { id: 1, area: 'Family office',  text: '', progress: 0 },
    { id: 2, area: 'Foundation',     text: '', progress: 0 },
    { id: 3, area: 'Showcase NZ',    text: '', progress: 0 },
    { id: 4, area: 'Angels on call', text: '', progress: 0 },
    { id: 5, area: 'Training',       text: '', progress: 0 },
    { id: 6, area: 'Personal',       text: '', progress: 0 },
  ])

  useEffect(() => {
    async function load() {
      const today = new Date().toDateString()
      const saved = await storageGet('jill-date-v1')
      if (saved === today) {
        const p = await storageGet('jill-priorities-v1')
        if (p) setPriorities(p)
      } else {
        // New day — reset priorities
        import('./storage').then(({ storageSet }) => storageSet('jill-date-v1', today))
      }
      const g = await storageGet('jill-goals-v1')
      if (g) setGoals(g)
    }
    load()
  }, [])

  const doneCount  = priorities.filter(p => p.done && p.text).length
  const totalCount = priorities.filter(p => p.text).length || 3
  const activeGoals = goals.filter(g => g.text && g.progress > 0)
  const avgProgress = activeGoals.length
    ? Math.round(activeGoals.reduce((s, g) => s + g.progress, 0) / activeGoals.length)
    : 0

  return (
    <div className={styles.shell}>
      <div className={styles.header}>
        <p className={styles.greeting}>{getGreeting()}</p>
        <h1 className={styles.name}>Jill Brooks-Garnett</h1>
        <p className={styles.date}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
        <div className={styles.stats}>
          {[
            { label: 'Tasks done', value: `${doneCount}/${totalCount}` },
            { label: 'Goals avg',  value: `${avgProgress}%`           },
            { label: 'Week',       value: `Wk ${getWeekNumber()}`     },
          ].map(s => (
            <div key={s.label} className={styles.statCard}>
              <p className={styles.statLabel}>{s.label}</p>
              <p className={styles.statValue}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.tabs}>
        {TABS.map(t => (
          <button
            key={t.id}
            className={`${styles.tab} ${activeTab === t.id ? styles.tabOn : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        {activeTab === 'today' && (
          <TodayTab
            priorities={priorities}
            setPriorities={setPriorities}
            goals={goals}
          />
        )}
        {activeTab === 'goals' && (
          <GoalsTab goals={goals} setGoals={setGoals} />
        )}
        {activeTab === 'brief' && (
          <BriefTab priorities={priorities} goals={goals} week={getWeekNumber()} />
        )}
        {activeTab === 'hub' && <HubTab />}
      </div>
    </div>
  )
}
