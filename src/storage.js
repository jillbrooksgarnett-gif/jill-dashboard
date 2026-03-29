// storage.js
// Uses Upstash Redis REST API when VITE_UPSTASH_URL + VITE_UPSTASH_TOKEN are set,
// falls back to localStorage for local dev.

const URL   = import.meta.env.VITE_UPSTASH_URL
const TOKEN = import.meta.env.VITE_UPSTASH_TOKEN
const USE_REDIS = !!(URL && TOKEN)

async function redisCmd(cmd) {
  const res = await fetch(`${URL}/${cmd.map(encodeURIComponent).join('/')}`, {
    headers: { Authorization: `Bearer ${TOKEN}` }
  })
  const data = await res.json()
  return data.result
}

export async function storageGet(key) {
  if (USE_REDIS) {
    const val = await redisCmd(['GET', key])
    return val ? JSON.parse(val) : null
  }
  try { return JSON.parse(localStorage.getItem(key)) } catch { return null }
}

export async function storageSet(key, value) {
  const serialized = JSON.stringify(value)
  if (USE_REDIS) {
    await redisCmd(['SET', key, serialized])
    return
  }
  localStorage.setItem(key, serialized)
}
