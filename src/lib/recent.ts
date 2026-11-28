export interface RecentItem {
  type: 'work' | 'blog'
  slug: string
  title: string
}

const KEY = 'viralmedia:recent'
const MAX = 5

function read(): RecentItem[] {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as RecentItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function recordRecent(item: RecentItem) {
  try {
    const rest = read().filter(
      (i) => !(i.type === item.type && i.slug === item.slug),
    )
    sessionStorage.setItem(KEY, JSON.stringify([item, ...rest].slice(0, MAX)))
  } catch {
    // storage unavailable — recent history is best-effort
  }
}

export function getRecent(): RecentItem[] {
  return read()
}

export function recentHref(item: RecentItem): string {
  return item.type === 'work' ? `/work/${item.slug}` : `/blog/${item.slug}`
}
