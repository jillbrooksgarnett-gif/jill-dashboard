import { useState, useEffect } from 'react'
import { claudeMessage } from '../claude'
import { storageGet, storageSet } from '../storage'
import styles from './BriefTab.module.css'

const SYSTEM = `You are a sharp executive briefing assistant for Jill Brooks-Garnett, a Los Angeles-based family office principal. She manages a 40+ company VC/PE portfolio across SaaS, marketplace, deep tech, climate, and consumer sectors in the US and NZ/AU markets. She is establishing a family foundation (US-NZ exchange, education, arts, affordable housing, inclusion), co-leading Showcase NZ at LA28 (business activation during the 2028 LA Olympics), launching Angels on Call Culver City (eviction prevention nonprofit), and managing complex family trust and estate planning. Endurance athlete training for a 70.3 half Ironman. Husband Paul is foundation co-founder. Write in direct, confident intelligence-briefing style. No filler. Short labeled sections.`

export default function BriefTab({ priorities, goals, week }) {
  const [brief, setBrief]   = useState('')
  const [time, setTime]     = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')

  useEffect(() => {
    storageGet('jill-brief-v1').then(saved => {
      if (saved) { setBrief(saved.text); setTime(saved.time) }
    })
  }, [])

  async function generate() {
    setLoading(true); setError('')
    const ap = priorities.filter(p => p.text).map(p => (p.done ? '[done] ' : '') + p.text)
    const ag = goals.filter(g => g.text).map(g => `${g.area} (${g.progress}%): ${g.text}`)
    const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

    const userPrompt = `Morning brief for ${dateStr}, week ${week}.

Today's priorities:
${ap.length ? ap.join('\n') : 'None set'}

Weekly goals:
${ag.length ? ag.join('\n') : 'None set'}

Format: (1) Two-sentence weekly frame. (2) One priority or goal deserving the most focus today and why. (3) One cross-workstream watch item. (4) One sharp question to carry through the day. Max 200 words.`

    try {
      const text = await claudeMessage({ system: SYSTEM, userPrompt })
      const t = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      setBrief(text); setTime(t)
      await storageSet('jill-brief-v1', { text, time: t })
    } catch (e) {
      setError('Could not generate brief. Check your API key and try again.')
    }
    setLoading(false)
  }

  return (
    <div>
      <button
        className={styles.generateBtn}
        onClick={generate}
        disabled={loading}
      >
        {loading ? 'Generating…' : brief ? 'Regenerate morning brief' : 'Generate morning brief'}
      </button>

      <div className={styles.card}>
        {!brief && !error && (
          <p className={styles.empty}>
            Set your priorities and goals first, then generate your brief. Claude will synthesize everything into a sharp daily briefing tailored to your workstreams.
          </p>
        )}
        {error && <p className={styles.error}>{error}</p>}
        {brief && <p className={styles.briefText}>{brief}</p>}
        {time  && <p className={styles.briefTime}>Generated at {time}</p>}
      </div>
    </div>
  )
}
