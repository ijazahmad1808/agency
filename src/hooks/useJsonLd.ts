import { useEffect } from 'react'

/** Inject (or replace) a page-level JSON-LD block while mounted. */
export function useJsonLd(data: Record<string, unknown>) {
  const json = JSON.stringify(data)

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.page = 'true'
    script.textContent = json
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [json])
}
