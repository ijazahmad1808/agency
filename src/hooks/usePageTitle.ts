import { useEffect } from 'react'

const SITE = 'VIRALMEDIA'
const SITE_URL = 'https://agency-ijaz15.vercel.app'

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    const [key, value] = Object.entries(attrs)[0]
    el.setAttribute(key, value)
    document.head.appendChild(el)
  }
  el.setAttribute('content', attrs.content)
}

function upsertProperty(property: string, content: string) {
  upsertMeta(`meta[property="${property}"]`, { property, content })
}

function upsertName(name: string, content: string) {
  upsertMeta(`meta[name="${name}"]`, { name, content })
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = href
}

/**
 * Keeps document title, meta description, canonical URL and social-share
 * tags in sync with the current route (client-side; static OG tags in
 * index.html cover non-JS scrapers).
 */
export function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${SITE}`
      : `${SITE} — AI-Powered Web Design Agency`
    const desc =
      description ??
      'AI-powered websites crafted for beauty, speed, and lasting performance.'
    const canonical = SITE_URL + window.location.pathname

    document.title = fullTitle

    upsertName('description', desc)
    upsertName('twitter:title', fullTitle)
    upsertName('twitter:description', desc)
    upsertProperty('og:title', fullTitle)
    upsertProperty('og:description', desc)
    upsertProperty('og:url', canonical)
    upsertCanonical(canonical)
  }, [title, description])
}
