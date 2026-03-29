import styles from './HubTab.module.css'

const APPS = [
  { name: 'Portfolio intelligence', desc: '40+ companies · VC & PE',           url: import.meta.env.VITE_PORTFOLIO_URL || '', status: 'live'    },
  { name: 'Foundation builder',     desc: 'IRS milestones · Programs',          url: '',                                       status: 'next'    },
  { name: 'Trust sentinel',         desc: 'Estate · Surviving spouse',           url: '',                                       status: 'planned' },
  { name: 'Relationship radar',     desc: 'Network · Friends · Family',          url: '',                                       status: 'planned' },
  { name: 'Angels on call',         desc: 'Culver City · Eviction prevention',   url: '',                                       status: 'planned' },
]

const ROADMAP = [
  'Foundation builder',
  'Angels on call launcher',
  'Relationship radar',
  'Trust sentinel',
]

const STATUS_STYLE = {
  live:    { bg: '#E1F5EE', text: '#085041', label: 'Live'    },
  next:    { bg: '#FAEEDA', text: '#633806', label: 'Next'    },
  planned: { bg: '#F1EFE8', text: '#5F5E5A', label: 'Planned' },
}

export default function HubTab() {
  return (
    <div>
      <p className={styles.label}>Your app suite</p>
      <div className={styles.grid}>
        {APPS.map(a => {
          const s = STATUS_STYLE[a.status]
          return (
            <div
              key={a.name}
              className={`${styles.appCard} ${a.url ? styles.clickable : ''}`}
              onClick={() => a.url && window.open(a.url, '_blank')}
            >
              <p className={styles.appName}>{a.name}</p>
              <p className={styles.appDesc}>{a.desc}</p>
              <span className={styles.badge} style={{ background: s.bg, color: s.text }}>
                {s.label}
              </span>
            </div>
          )
        })}
      </div>

      <div className={styles.card}>
        <p className={styles.roadmapTitle}>Build roadmap</p>
        {ROADMAP.map((name, i) => (
          <div key={name} className={`${styles.roadmapRow} ${i < ROADMAP.length - 1 ? styles.divider : ''}`}>
            <div className={styles.roadmapNum}>{i + 3}</div>
            <p className={styles.roadmapName}>{name}</p>
            <span className={styles.roadmapNext}>Next</span>
          </div>
        ))}
      </div>
    </div>
  )
}
