import { storageSet } from '../storage'
import styles from './GoalsTab.module.css'

export default function GoalsTab({ goals, setGoals }) {
  async function updateGoal(id, field, value) {
    const next = goals.map(g => g.id === id ? { ...g, [field]: value } : g)
    setGoals(next)
    await storageSet('jill-goals-v1', next)
  }

  return (
    <div className={styles.card}>
      <p className={styles.sectionLabel}>Weekly goals by workstream</p>
      {goals.map((g, i) => (
        <div key={g.id} className={`${styles.goalBlock} ${i < goals.length - 1 ? styles.divider : ''}`}>
          <div className={styles.goalHeader}>
            <span className={styles.area}>{g.area}</span>
            <span className={styles.pct}>{g.progress}%</span>
          </div>
          <input
            placeholder={`Goal for ${g.area} this week…`}
            value={g.text}
            onChange={e => updateGoal(g.id, 'text', e.target.value)}
            className={styles.textInput}
          />
          <div className={styles.sliderWrap}>
            <div className={styles.track}>
              <div className={styles.fill} style={{ width: `${g.progress}%` }} />
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={g.progress}
              onChange={e => updateGoal(g.id, 'progress', parseInt(e.target.value))}
              className={styles.slider}
              aria-label={`${g.area} progress`}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
