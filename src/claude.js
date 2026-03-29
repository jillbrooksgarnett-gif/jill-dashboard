// claude.js — thin wrapper around the Anthropic messages API
// API key injected from environment: VITE_ANTHROPIC_KEY
// IMPORTANT: In production, proxy through a Vercel serverless function to
// keep the key server-side. For MVP, direct client call is fine.

const KEY   = import.meta.env.VITE_ANTHROPIC_KEY
const MODEL = 'claude-sonnet-4-20250514'

export async function claudeMessage({ system, userPrompt, maxTokens = 1000, tools }) {
  const body = {
    model: MODEL,
    max_tokens: maxTokens,
    messages: [{ role: 'user', content: userPrompt }]
  }
  if (system)    body.system = system
  if (tools)     body.tools  = tools

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify(body)
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error ${res.status}`)
  }

  const data = await res.json()
  return data.content.filter(b => b.type === 'text').map(b => b.text).join('\n')
}
