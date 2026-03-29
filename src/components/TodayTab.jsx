import { storageSet } from '../storage'
import styles from './TodayTab.module.css'

export default function TodayTab({ priorities, setPriorities, goals }) {
  const activeGoals = goals.filter(g => g.text)

  async function toggleDone(id) {
    const next = priorities.map(p => p.id === id ? { ...p, done: !p.done } : p)
    setPriorities(next)
    await storageSet('jill-priorities-v1', next)
  }

  async function updateText(id, text) {
    const next = priorities.map(p => p.id === id ? { ...p, text } : p)
    setPriorities(next)
    await storageSet('jill-priorities-v1', next)
  }

  return (
    <div>
      <div className={styles.card}>
        <p className={styles.sectionLabel}>Top 3 priorities today</p>
        {priorities.map((p, i) => (
          <div key={p.id} className={styles.row}>
            <span className={styles.num}>{i + 1}</span>
            <button
              className={`${styles.check} ${p.done ? styles.checkDone : ''}`}
              onClick={() => toggleDone(p.id)}
              aria-label={p.done ? 'Mark undone' : 'Mark done'}
            >
              {p.done && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="#9FE1CB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
            <input
              className={`${styles.priInput} ${p.done ? styles.priDone : ''}`}
              placeholder={`Priority ${i + 1}…`}
              value={p.text}
              onChange={e => updateText(p.id, e.target.value)}
            />
          </div>
        ))}
      </div>

      {activeGoals.length > 0 && (
        <>
          <p className={styles.sectionLabel} style={{ marginBottom: 8 }}>This week</p>
          {activeGoals.slice(0, 4).map(g => (
            <div key={g.id} className={styles.goalRow}>
              <div className={styles.goalLeft}>
                <p className={styles.goalArea}>{g.area}</p>
                <p className={styles.goalText}>{g.text}</p>
              </div>
              <span className={styles.goalPct}>{g.progress}%</span>
            </div>
          ))}
        </>
      )}

      {activeGoals.length === 0 && (
        <p className={styles.empty}>Set your weekly goals in the Goals tab.</p>
      )}
    </div>
  )
}
