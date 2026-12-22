import { readFileSync, writeFileSync } from 'node:fs'

const file = 'src/data/stats.json'
const stats = JSON.parse(readFileSync(file, 'utf8'))
const updated = new Date().toISOString().slice(0, 10)

async function query(url, body, headers = {}) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) })
  if (!res.ok) throw new Error(`${url} returned ${res.status}`)
  const json = await res.json()
  if (json.errors) throw new Error(json.errors[0].message)
  return json.data
}

try {
  const data = await query('https://leetcode.com/graphql', {
    query: '{ matchedUser(username: "pratyush_00") { submitStatsGlobal { acSubmissionNum { difficulty count } } userCalendar { submissionCalendar } } }',
  })
  const user = data.matchedUser
  const counts = Object.fromEntries(user.submitStatsGlobal.acSubmissionNum.map((x) => [x.difficulty, x.count]))

  const byDate = {}
  for (const [seconds, count] of Object.entries(JSON.parse(user.userCalendar.submissionCalendar))) {
    byDate[new Date(seconds * 1000).toISOString().slice(0, 10)] = count
  }
  const day = new Date(`${updated}T00:00:00Z`)
  day.setUTCDate(day.getUTCDate() - 364)
  day.setUTCDate(day.getUTCDate() - day.getUTCDay())
  const weeks = []
  while (day.toISOString().slice(0, 10) <= updated) {
    if (day.getUTCDay() === 0) weeks.push([])
    const date = day.toISOString().slice(0, 10)
    weeks.at(-1).push({ date, count: byDate[date] ?? 0 })
    day.setUTCDate(day.getUTCDate() + 1)
  }

  stats.leetcode = { total: counts.All, easy: counts.Easy, medium: counts.Medium, hard: counts.Hard, weeks, updated }
} catch (e) {
  console.warn('LeetCode: kept old data.', e.message)
}

try {
  const token = process.env.STATS_TOKEN
  if (!token) throw new Error('STATS_TOKEN not set')
  const auth = { Authorization: `Bearer ${token}` }
  const github = 'https://api.github.com/graphql'

  const { user } = await query(github, {
    query: `{ user(login: "Pratyush8448") {
      contributionsCollection { contributionYears contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } }
      repositories(first: 5, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false, orderBy: { field: PUSHED_AT, direction: DESC }) { nodes { name url } }
    } }`,
  }, auth)

  const perYear = user.contributionsCollection.contributionYears
    .map((y) => `y${y}: contributionsCollection(from: "${y}-01-01T00:00:00Z", to: "${y}-12-31T23:59:59Z") { totalCommitContributions }`)
    .join(' ')
  const lifetime = await query(github, { query: `{ user(login: "Pratyush8448") { ${perYear} } }` }, auth)
  const commits = Object.values(lifetime.user).reduce((sum, y) => sum + y.totalCommitContributions, 0)

  const calendar = user.contributionsCollection.contributionCalendar
  stats.github = {
    commits,
    total: calendar.totalContributions,
    weeks: calendar.weeks.map((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))),
    repos: user.repositories.nodes,
    updated,
  }
} catch (e) {
  console.warn('GitHub: kept old data.', e.message)
}

writeFileSync(file, JSON.stringify(stats, null, 2))